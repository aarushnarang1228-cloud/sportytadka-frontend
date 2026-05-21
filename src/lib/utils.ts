/**
 * Utility functions for SportyTadka.
 * Date formatting, status helpers, and display utilities.
 */

import type { MatchStatus, MatchFormat } from "@/types";

// ---------------------------------------------------------------------------
// Date / Time
// ---------------------------------------------------------------------------

export function formatMatchDate(dateStr: string | null): string {
  if (!dateStr) return "TBD";
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function formatMatchTime(dateStr: string | null): string {
  if (!dateStr) return "";
  try {
    const date = new Date(dateStr);
    return date.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    });
  } catch {
    return "";
  }
}

export function timeAgo(dateStr: string | null): string {
  if (!dateStr) return "";
  try {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return "just now";
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return formatMatchDate(dateStr);
  } catch {
    return "";
  }
}

// ---------------------------------------------------------------------------
// Status & Format
// ---------------------------------------------------------------------------

export function statusLabel(status: MatchStatus): string {
  const labels: Record<MatchStatus, string> = {
    live: "LIVE",
    upcoming: "Upcoming",
    completed: "Completed",
    abandoned: "Abandoned",
  };
  return labels[status] || status;
}

export function formatLabel(format: MatchFormat): string {
  const labels: Record<MatchFormat, string> = {
    t20: "T20",
    odi: "ODI",
    test: "TEST",
    t20i: "T20I",
    league: "League",
    cup: "Cup",
    friendly: "Friendly",
    grand_slam: "Grand Slam",
    atp_1000: "ATP 1000",
    atp_500: "ATP 500",
    wta: "WTA",
    race: "Race",
    qualifying: "Qualifying",
    sprint: "Sprint",
    regular_season: "Regular",
    playoffs: "Playoffs",
    other: "Match",
  };
  return labels[format] || format.toUpperCase();
}

export function statusColor(status: MatchStatus): string {
  switch (status) {
    case "live":
      return "text-live";
    case "upcoming":
      return "text-accent";
    case "completed":
      return "text-win";
    case "abandoned":
      return "text-surface-400";
    default:
      return "text-surface-300";
  }
}

// ---------------------------------------------------------------------------
// SEO
// ---------------------------------------------------------------------------

export function matchMetaTitle(name: string, status: MatchStatus): string {
  const prefix = status === "live" ? "LIVE: " : "";
  return `${prefix}${name} | SportyTadka`;
}

export function matchMetaDescription(
  name: string,
  result: string | null,
  aiHeadline: string | null
): string {
  if (aiHeadline) return aiHeadline;
  if (result) return `${name} — ${result}`;
  return `Follow ${name} live on SportyTadka with AI-powered summaries and insights.`;
}
