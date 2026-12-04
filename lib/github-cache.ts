/**
 * Client-safe GitHub localStorage + TTL cache helpers and shared types.
 * Keeps browser components decoupled from server/build-time GITHUB_TOKEN usage.
 */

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
