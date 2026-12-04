/**
 * GitHub API Utility
 * Runs at build time (SSG) with optional GITHUB_TOKEN, timeout protection, and
 * in-memory build deduplication. Provides safe client-side localStorage + TTL
 * caching helpers so visitors never trigger uncached GitHub API calls or hit
 * GitHub's 60 req/hr unauthenticated rate limit.
 */

const GITHUB_API_BASE = "https://api.github.com";
const FETCH_TIMEOUT_MS = 5000;
const CLIENT_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour

export interface GitHubStats {
    public_repos: number;
    followers: number;
    following: number;
}

export interface GitHubEventSummary {
    created_at: string;
    type?: string;
}

const FALLBACK_STATS: GitHubStats = {
    public_repos: 24,
    followers: 18,
    following: 12,
};

// Build-time in-memory cache to prevent duplicate fetches across pages
const buildCache = new Map<string, unknown>();

function getHeaders(): HeadersInit {
    return {
        ...(process.env.GITHUB_TOKEN && {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
        }),
        Accept: "application/vnd.github.v3+json",
        "User-Agent": "azhagu-swe-portfolio-build",
    };
}

export async function getGitHubStats(username: string): Promise<GitHubStats> {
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
            console.warn(`GitHub API Rate Limited for ${username}; using static fallback.`);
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
    } catch (error) {
        console.warn("GitHub stats fetch unavailable at build time, using fallback:", error);
        return FALLBACK_STATS;
    }
}

export async function getGitHubEvents(username: string): Promise<GitHubEventSummary[] | null> {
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
            console.warn(`GitHub API Rate Limited (Events) for ${username}`);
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
    } catch (error) {
        console.warn("GitHub events fetch unavailable at build time:", error);
        return null;
    }
}

interface CachedEntry<T> {
    data: T;
    expiresAt: number;
}

/**
 * Reads a cached value from localStorage if present and within TTL.
 */
export function readClientCache<T>(key: string): T | null {
    if (typeof window === "undefined") return null;
    try {
        const raw = window.localStorage.getItem(key);
        if (!raw) return null;
        const parsed = JSON.parse(raw) as CachedEntry<T>;
        if (!parsed || typeof parsed.expiresAt !== "number" || Date.now() > parsed.expiresAt) {
            window.localStorage.removeItem(key);
            return null;
        }
        return parsed.data;
    } catch {
        return null;
    }
}

/**
 * Writes a value to localStorage with a bounded TTL (default 1 hour).
 */
export function writeClientCache<T>(key: string, data: T, ttlMs: number = CLIENT_CACHE_TTL_MS): void {
    if (typeof window === "undefined") return;
    try {
        const entry: CachedEntry<T> = {
            data,
            expiresAt: Date.now() + ttlMs,
        };
        window.localStorage.setItem(key, JSON.stringify(entry));
    } catch {
        // Ignore storage quota or private-mode errors
    }
}
