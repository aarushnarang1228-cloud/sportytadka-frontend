"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { SPORTS } from "@/types";

const SPORT_ACTIVE_STYLES: Record<string, string> = {
  cricket: "bg-sport-cricket/15 text-sport-cricket border-sport-cricket/30",
  football: "bg-sport-football/15 text-sport-football border-sport-football/30",
  tennis: "bg-sport-tennis/15 text-sport-tennis border-sport-tennis/30",
  f1: "bg-sport-f1/15 text-sport-f1 border-sport-f1/30",
  nba: "bg-sport-nba/15 text-sport-nba border-sport-nba/30",
};

export function SportSelector() {
  const pathname = usePathname();
  const activeSport = SPORTS.find((s) => pathname.startsWith(`/sport/${s.key}`))?.key || null;

  return (
    <div className="glass-header sticky top-14 z-40">
      <div className="mx-auto max-w-7xl px-4">
        <nav className="flex items-center gap-1.5 overflow-x-auto scrollbar-hide py-2">
          {/* All Sports */}
          <Link
            href="/"
            className={clsx(
              "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all duration-300",
              !activeSport
                ? "bg-white/[0.08] text-surface-100 border-white/[0.1]"
                : "text-surface-400 border-transparent hover:text-surface-200 hover:bg-white/[0.04]"
            )}
          >
            <span className="text-[11px]">🏟️</span>
            <span>All</span>
          </Link>

          {SPORTS.map((sport) => (
            <Link
              key={sport.key}
              href={`/sport/${sport.key}`}
              className={clsx(
                "flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap border transition-all duration-300",
                activeSport === sport.key
                  ? SPORT_ACTIVE_STYLES[sport.key]
                  : "text-surface-400 border-transparent hover:text-surface-200 hover:bg-white/[0.04]"
              )}
            >
              <span className="text-[11px]">{sport.emoji}</span>
              <span>{sport.label}</span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
