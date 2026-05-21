"use client";

import { useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "sportytadka_followed_teams";

/**
 * Hook for following/unfollowing teams.
 * Stores team slugs in localStorage — no auth required.
 * 
 * Usage:
 *   const { followed, isFollowing, toggle } = useFollowTeams();
 *   <button onClick={() => toggle("india")}>
 *     {isFollowing("india") ? "Unfollow" : "Follow"}
 *   </button>
 */
export function useFollowTeams() {
  const [followed, setFollowed] = useState<string[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setFollowed(JSON.parse(stored));
      }
    } catch {
      // localStorage unavailable (SSR, incognito, etc.)
    }
    setLoaded(true);
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    if (!loaded) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(followed));
    } catch {
      // Silently fail
    }
  }, [followed, loaded]);

  const isFollowing = useCallback(
    (slug: string) => followed.includes(slug),
    [followed]
  );

  const toggle = useCallback((slug: string) => {
    setFollowed((prev) =>
      prev.includes(slug)
        ? prev.filter((s) => s !== slug)
        : [...prev, slug]
    );
  }, []);

  const follow = useCallback((slug: string) => {
    setFollowed((prev) =>
      prev.includes(slug) ? prev : [...prev, slug]
    );
  }, []);

  const unfollow = useCallback((slug: string) => {
    setFollowed((prev) => prev.filter((s) => s !== slug));
  }, []);

  return { followed, isFollowing, toggle, follow, unfollow, loaded };
}
