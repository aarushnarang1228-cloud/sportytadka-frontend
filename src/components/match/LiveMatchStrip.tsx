"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { MatchBrief } from "@/types";

const POLL_INTERVAL = parseInt(
  process.env.NEXT_PUBLIC_LIVE_POLL_INTERVAL || "30000",
  10
);
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

/**
 * Client-side polling component for live match scores.
 * Sits at the very top of the page as a scrollable strip.
 * Polls every 30 seconds for fresh data.
 */
export function LiveMatchStrip() {
  const [matches, setMatches] = useState<MatchBrief[]>([]);

  useEffect(() => {
    let active = true;

    async function fetchLive() {
      try {
        const res = await fetch(`${API_BASE}/matches/live`, {
          cache: "no-store",
        });
        if (res.ok && active) {
          const data = await res.json();
          setMatches(data);
        }
      } catch {
        // Silently fail — strip just won't show
      }
    }

    fetchLive();
    const interval = setInterval(fetchLive, POLL_INTERVAL);

    return () => {
      active = false;
      clearInterval(interval);
    };
  }, []);

  if (matches.length === 0) return null;

  return (
    <div className="w-full bg-surface-900/80 border-b border-surface-800/60 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex items-center gap-3 py-2 overflow-x-auto hide-scrollbar">
          {/* LIVE indicator */}
          <div className="flex items-center gap-1.5 shrink-0 pr-3 border-r border-surface-700/50">
            <span className="live-dot" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-live">
              Live
            </span>
          </div>

          {/* Match pills */}
          {matches.map((match) => (
            <Link
              key={match.id}
              href={`/match/${match.slug}`}
              className="flex items-center gap-3 shrink-0 px-3 py-1.5 rounded-lg bg-surface-800/60 border border-surface-700/40 hover:border-surface-600/60 transition-colors"
            >
              <div className="flex flex-col gap-0.5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium text-surface-200 whitespace-nowrap">
                    {match.team1_name}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-accent whitespace-nowrap">
                    {match.team1_score || "—"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-medium text-surface-200 whitespace-nowrap">
                    {match.team2_name}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-accent whitespace-nowrap">
                    {match.team2_score || "—"}
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
