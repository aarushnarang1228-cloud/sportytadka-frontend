import { Suspense } from "react";
import Link from "next/link";
import {
  getFeaturedMatches, getUpcomingMatches, getRecentMatches, getSeries,
} from "@/lib/api";
import { MatchCard, SeriesCard, LiveMatchStrip } from "@/components/match";
import { EmptyState } from "@/components/ui";
import { WebsiteStructuredData } from "@/components/seo";
import { SPORTS } from "@/types";

export const revalidate = 30;

export default async function HomePage() {
  const [featured, upcoming, recent, series] = await Promise.all([
    getFeaturedMatches(),
    getUpcomingMatches(12),
    getRecentMatches(12),
    getSeries(15),
  ]);

  const seriesBySport: Record<string, typeof series> = {};
  for (const s of series) {
    const sport = s.sport || "cricket";
    if (!seriesBySport[sport]) seriesBySport[sport] = [];
    seriesBySport[sport].push(s);
  }

  return (
    <>
      <WebsiteStructuredData />

      <Suspense fallback={null}>
        <LiveMatchStrip />
      </Suspense>

      <div className="mx-auto max-w-7xl px-4 py-8 space-y-14">
        {/* Hero — Apple-style with ambient glow */}
        <section className="relative text-center py-12 glow-brand overflow-hidden">
          {/* Floating ambient circles */}
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-brand-500/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: "3s" }} />

          <div className="relative z-10">
            <h1 className="text-hero font-bold font-display animate-fade-in-up">
              <span className="text-gradient">Every Score.</span>
              <br />
              <span className="text-surface-100">Every Story.</span>
              <br />
              <span className="text-gradient-cool">Every Sport.</span>
            </h1>
            <p className="mt-5 text-surface-400 text-base max-w-md mx-auto animate-fade-in-up leading-relaxed" style={{ animationDelay: "200ms" }}>
              AI-powered live scores, summaries, and stories across Cricket,
              Football, Tennis, F1, and NBA.
            </p>

            {/* Sport pills */}
            <div className="flex items-center justify-center gap-2 mt-7 animate-fade-in-up" style={{ animationDelay: "400ms" }}>
              {SPORTS.map((sport) => (
                <Link
                  key={sport.key}
                  href={`/sport/${sport.key}`}
                  className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border transition-all duration-300 hover:scale-105 ${sport.bgColor} ${sport.color} border-transparent hover:border-current/20`}
                >
                  <span>{sport.emoji}</span>
                  <span>{sport.label}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">
          {/* LEFT — Match feed */}
          <div className="space-y-12">
            {/* Featured */}
            {featured.length > 0 && (
              <section>
                <div className="flex items-center justify-between mb-5">
                  <h2 className="section-heading">Featured</h2>
                  <Link
                    href="/match"
                    className="text-xs text-surface-400 hover:text-brand-400 font-medium transition-colors duration-200"
                  >
                    View all →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-children">
                  {featured.map((match) => (
                    <MatchCard key={match.id} match={match} featured />
                  ))}
                </div>
              </section>
            )}

            {/* Upcoming */}
            <section>
              <div className="flex items-center justify-between mb-5">
                <h2 className="section-heading">Upcoming</h2>
              </div>
              {upcoming.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-children">
                  {upcoming.map((match) => (
                    <MatchCard key={match.id} match={match} />
                  ))}
                </div>
              ) : (
                <EmptyState title="No upcoming matches" description="Check back soon." />
              )}
            </section>

            {/* Recent */}
            <section>
              <div className="flex items-center justify-between mb-5">
                <h2 className="section-heading">Recent Results</h2>
              </div>
              {recent.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 stagger-children">
                  {recent.map((match) => (
                    <MatchCard key={match.id} match={match} />
                  ))}
                </div>
              ) : (
                <EmptyState title="No recent results" description="Results appear after matches end." />
              )}
            </section>
          </div>

          {/* RIGHT — Sidebar */}
          <aside className="space-y-8">
            {/* Series grouped by sport */}
            {SPORTS.map((sport) => {
              const sportSeries = seriesBySport[sport.key] || [];
              if (sportSeries.length === 0) return null;
              return (
                <div key={sport.key} className="animate-fade-in">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5">
                      <span>{sport.emoji}</span>
                      <span className={sport.color}>{sport.label}</span>
                    </h3>
                    <Link
                      href={`/sport/${sport.key}`}
                      className="text-[10px] text-surface-500 hover:text-surface-300 transition-colors"
                    >
                      More →
                    </Link>
                  </div>
                  <div className="space-y-2">
                    {sportSeries.slice(0, 4).map((s) => (
                      <SeriesCard key={s.id} series={s} />
                    ))}
                  </div>
                </div>
              );
            })}

            {/* Quick links */}
            <div className="card p-4">
              <h3 className="text-xs font-semibold text-surface-400 uppercase tracking-wider mb-3">
                Quick Links
              </h3>
              <nav className="space-y-2">
                <Link
                  href="/match?status=live"
                  className="flex items-center gap-2.5 text-sm text-surface-400 hover:text-surface-100 transition-colors py-1"
                >
                  <span className="live-dot" /> Live Matches
                </Link>
                <Link
                  href="/search"
                  className="flex items-center gap-2.5 text-sm text-surface-400 hover:text-surface-100 transition-colors py-1"
                >
                  🔍 Search
                </Link>
                <Link
                  href="/team"
                  className="flex items-center gap-2.5 text-sm text-surface-400 hover:text-surface-100 transition-colors py-1"
                >
                  👥 Teams
                </Link>
              </nav>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
