/**
 * Server / Build-Time GitHub API Utility
 * Runs at build time (SSG) with optional GITHUB_TOKEN, timeout protection, and
 * in-memory build deduplication. Client components must import types and cache
 * helpers from `@/lib/github-cache`.
 */

import type { GitHubEventSummary, GitHubStats } from "./github-cache";

export type { GitHubEventSummary, GitHubStats } from "./github-cache";

const GITHUB_API_BASE = "https://api.github.com";
const FETCH_TIMEOUT_MS = 5000;

const FALLBACK_STATS: GitHubStats = {
    public_repos: 24,
    followers: 18,
    following: 12,
};

// Build-time in-memory cache to prevent duplicate fetches across pages
const buildCache = new Map<string, unknown>();

function assertServerOnly(): void {
    if (typeof window !== "undefined") {
        throw new Error("lib/github.ts is restricted to server/build-time execution.");
    }
}

function getHeaders(): HeadersInit {
    assertServerOnly();
    return {
        ...(process.env.GITHUB_TOKEN && {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        }),
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "azhagu-swe-portfolio-build",
    };
}

export async function getGitHubStats(username: string): Promise<GitHubStats> {
    assertServerOnly();
    const cacheKey = `stats:${username}`;
    if (buildCache.has(cacheKey)) {
        return buildCache.get(cacheKey) as GitHubStats;
    }

    try {
        const res = await fetch(`${GITHUB_API_BASE}/users/${username}`, {
            headers: getHeaders(),
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        });

        if (res.status === 403 || res.status === 429) {
            return FALLBACK_STATS;
        }

        if (!res.ok) {
            throw new Error(`GitHub API responded with ${res.status}`);
        }

        const data = await res.json();
        const stats: GitHubStats = {
            public_repos: typeof data.public_repos === "number" ? data.public_repos : FALLBACK_STATS.public_repos,
            followers: typeof data.followers === "number" ? data.followers : FALLBACK_STATS.followers,
            following: typeof data.following === "number" ? data.following : FALLBACK_STATS.following,
        };
        buildCache.set(cacheKey, stats);
        return stats;
    } catch {
        return FALLBACK_STATS;
    }
}

export async function getGitHubEvents(username: string): Promise<GitHubEventSummary[] | null> {
    assertServerOnly();
    const cacheKey = `events:${username}`;
    if (buildCache.has(cacheKey)) {
        return buildCache.get(cacheKey) as GitHubEventSummary[] | null;
    }

    try {
        const res = await fetch(`${GITHUB_API_BASE}/users/${username}/events?per_page=100`, {
            headers: getHeaders(),
            signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        });

        if (res.status === 403 || res.status === 429) {
            return null;
        }

        if (!res.ok) {
            throw new Error(`GitHub API (Events) responded with ${res.status}`);
        }

        const raw = await res.json();
        if (!Array.isArray(raw)) return null;

        // Strip payload to minimal fields needed by ActivityGraph so RSC HTML stays tiny
        const events: GitHubEventSummary[] = raw.map((ev: { created_at?: string; type?: string }) => ({
            created_at: ev.created_at ?? new Date().toISOString(),
            type: ev.type,
        }));
        buildCache.set(cacheKey, events);
        return events;
    } catch {
        return null;
    }
}
