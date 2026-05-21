import type { Metadata } from "next";
import { getMatches } from "@/lib/api";
import { MatchCard } from "@/components/match";
import { EmptyState } from "@/components/ui";
import Link from "next/link";
import { clsx } from "clsx";

export const metadata: Metadata = {
  title: "Matches",
  description: "Browse all cricket matches — live, upcoming, and recent results with AI summaries.",
};

export const revalidate = 60;

const TABS = [
  { key: null, label: "All" },
  { key: "live", label: "Live" },
  { key: "upcoming", label: "Upcoming" },
  { key: "completed", label: "Results" },
] as const;

interface PageProps {
  searchParams: Promise<{ status?: string }>;
}

export default async function MatchesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const activeStatus = params.status || null;
  const matches = await getMatches(activeStatus || undefined, undefined, 30);

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
      <h1 className="text-title font-bold font-display">Matches</h1>

      {/* Filter tabs */}
      <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar pb-1">
        {TABS.map((tab) => (
          <Link
            key={tab.label}
            href={tab.key ? `/match?status=${tab.key}` : "/match"}
            className={clsx(
              "px-4 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap",
              activeStatus === tab.key
                ? "bg-brand-500/15 text-brand-400 border border-brand-500/30"
                : "text-surface-400 hover:text-surface-200 hover:bg-surface-800/50"
            )}
          >
            {tab.key === "live" && <span className="live-dot mr-1.5" />}
            {tab.label}
          </Link>
        ))}
      </div>

      {/* Match grid */}
      {matches.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 stagger-children">
          {matches.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No matches found"
          description={
            activeStatus
              ? `No ${activeStatus} matches right now. Try a different filter.`
              : "No matches available. Data will appear once the backend starts polling."
          }
        />
      )}
    </div>
  );
}
