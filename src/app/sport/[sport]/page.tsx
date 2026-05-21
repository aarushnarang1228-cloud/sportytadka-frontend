import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getFeaturedMatches,
  getUpcomingMatches,
  getRecentMatches,
  getSeries,
} from "@/lib/api";
import { MatchCard, SeriesCard } from "@/components/match";
import { EmptyState } from "@/components/ui";
import { SPORTS, getSportConfig } from "@/types";
import type { Sport } from "@/types";

interface PageProps {
  params: Promise<{ sport: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { sport } = await params;
  const config = getSportConfig(sport as Sport);
  return {
    title: `${config.label} — Live Scores, News & Highlights`,
    description: `Live ${config.label} scores, match results, standings, and AI-powered summaries on SportyTadka.`,
  };
}

export function generateStaticParams() {
  return SPORTS.map((s) => ({ sport: s.key }));
}

export const revalidate = 30;

export default async function SportHubPage({ params }: PageProps) {
  const { sport } = await params;

  // Validate sport
  const config = SPORTS.find((s) => s.key === sport);
  if (!config) notFound();

  const sportKey = sport as Sport;

  const [featured, upcoming, recent, series] = await Promise.all([
    getFeaturedMatches(sportKey),
    getUpcomingMatches(10, sportKey),
    getRecentMatches(10, sportKey),
    getSeries(10, sportKey),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 space-y-10">
      {/* Sport header */}
      <section className="flex items-center gap-3">
        <span className="text-4xl">{config.emoji}</span>
        <div>
          <h1 className="text-2xl font-bold font-display text-surface-100">
            {config.label}
          </h1>
          <p className="text-sm text-surface-400">
            Live scores, results, and AI-powered stories
          </p>
        </div>
      </section>

      {/* Main content */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-8">
        {/* LEFT — Match feed */}
        <div className="space-y-10">
          {/* Featured / Live */}
          {featured.length > 0 && (
            <section>
              <h2 className="section-heading mb-4">Featured</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-children">
                {featured.map((match) => (
                  <MatchCard key={match.id} match={match} featured />
                ))}
              </div>
            </section>
          )}

          {/* Upcoming */}
          <section>
            <h2 className="section-heading mb-4">Upcoming</h2>
            {upcoming.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-children">
                {upcoming.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            ) : (
              <EmptyState
                title={`No upcoming ${config.label.toLowerCase()} matches`}
                description="Check back soon for scheduled fixtures."
              />
            )}
          </section>

          {/* Recent Results */}
          <section>
            <h2 className="section-heading mb-4">Recent Results</h2>
            {recent.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-children">
                {recent.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            ) : (
              <EmptyState
                title="No recent results"
                description="Results will appear here once matches conclude."
              />
            )}
          </section>
        </div>

        {/* RIGHT — Series sidebar */}
        <aside className="space-y-6">
          <div>
            <h2 className="text-sm font-semibold text-surface-200 uppercase tracking-wider mb-4">
              {config.label} Leagues & Tournaments
            </h2>
            {series.length > 0 ? (
              <div className="space-y-2">
                {series.map((s) => (
                  <SeriesCard key={s.id} series={s} />
                ))}
              </div>
            ) : (
              <p className="text-xs text-surface-500">
                Leagues will appear here once data is ingested.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}
