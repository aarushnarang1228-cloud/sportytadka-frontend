"use client";

import { useState, useEffect } from "react";
import { clsx } from "clsx";
import { getSportConfig } from "@/types";
import type { Sport } from "@/types";

interface CommentaryEntry {
  time: string;
  timestamp: string;
  text: string;
  type: string;
  score: string;
}

interface LiveCommentaryFeedProps {
  matchSlug: string;
  sport: Sport;
  status: string;
  initialCommentary: CommentaryEntry[] | null;
}

const EVENT_STYLES: Record<string, { icon: string; accent: string }> = {
  boundary: { icon: "🏏", accent: "border-l-brand-saffron" },
  wicket: { icon: "🔴", accent: "border-l-red-500" },
  runs: { icon: "🏃", accent: "border-l-surface-600" },
  innings: { icon: "🔄", accent: "border-l-accent" },
  goal: { icon: "⚽", accent: "border-l-green-500" },
  score: { icon: "🏀", accent: "border-l-orange-400" },
  score_run: { icon: "🔥", accent: "border-l-orange-500" },
  lead_change: { icon: "🔄", accent: "border-l-yellow-500" },
  update: { icon: "📢", accent: "border-l-surface-500" },
};

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

export function LiveCommentaryFeed({
  matchSlug,
  sport,
  status,
  initialCommentary,
}: LiveCommentaryFeedProps) {
  const [commentary, setCommentary] = useState<CommentaryEntry[]>(
    initialCommentary || []
  );
  const [isLive, setIsLive] = useState(status === "live");
  const sportConfig = getSportConfig(sport);

  // Auto-refresh every 15 seconds for live matches
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(async () => {
      try {
        const resp = await fetch(`${API_BASE}/matches/${matchSlug}`, {
          cache: "no-store",
        });
        if (resp.ok) {
          const data = await resp.json();
          if (data.commentary) {
            setCommentary(data.commentary);
          }
          if (data.status !== "live") {
            setIsLive(false);
          }
        }
      } catch {
        // Silent fail — will retry next interval
      }
    }, 15000);

    return () => clearInterval(interval);
  }, [isLive, matchSlug]);

  // Reverse so newest is first
  const reversed = [...commentary].reverse();

  if (status === "upcoming") {
    return (
      <div className="card p-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-surface-400 mb-3">
          {sportConfig.emoji} Live Commentary
        </h3>
        <p className="text-sm text-surface-500">
          AI commentary will start when the match goes live.
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 bg-gradient-to-r from-brand-500/10 to-transparent border-b border-surface-700/30">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-base">{sportConfig.emoji}</span>
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-400">
              Live Commentary
            </h3>
            <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-400 font-medium">
              AI
            </span>
          </div>
          {isLive && (
            <div className="flex items-center gap-1.5">
              <span className="live-dot" />
              <span className="text-[10px] text-live font-medium">LIVE</span>
            </div>
          )}
        </div>
      </div>

      {/* Commentary entries */}
      <div className="max-h-[500px] overflow-y-auto">
        {reversed.length > 0 ? (
          <div className="divide-y divide-surface-700/20">
            {reversed.map((entry, i) => {
              const style = EVENT_STYLES[entry.type] || EVENT_STYLES.update;
              return (
                <div
                  key={`${entry.timestamp}-${i}`}
                  className={clsx(
                    "px-5 py-3 border-l-2 transition-colors hover:bg-surface-800/20",
                    style.accent,
                    i === 0 && isLive && "bg-surface-800/30 animate-pulse-once"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-sm mt-0.5 flex-shrink-0">{style.icon}</span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-surface-200 leading-relaxed">
                        {entry.text}
                      </p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-[10px] text-surface-500">
                          {entry.time}
                        </span>
                        {entry.score && (
                          <span className="text-[10px] text-surface-500 font-mono">
                            {entry.score}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-5">
            {isLive ? (
              <div className="space-y-3">
                <div className="h-3 bg-surface-700/30 rounded animate-pulse w-full" />
                <div className="h-3 bg-surface-700/30 rounded animate-pulse w-4/5" />
                <div className="h-3 bg-surface-700/30 rounded animate-pulse w-3/5" />
                <p className="text-xs text-surface-500 mt-4">
                  Waiting for the first score update...
                </p>
              </div>
            ) : (
              <p className="text-sm text-surface-500">
                No commentary available for this match.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
