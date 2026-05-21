import { notFound } from "next/navigation";
import Link from "next/link";
import { getSeriesDetail, getSeriesMatches } from "@/lib/api";
import { MatchCard, PointsTable } from "@/components/match";
import { EmptyState } from "@/components/ui";

export const revalidate = 120;

interface SeriesDetailPageProps {
  params: Promise<{ slug: string }>;
}

export default async function SeriesDetailPage({ params }: SeriesDetailPageProps) {
  const { slug } = await params;
  const [series, matches] = await Promise.all([
    getSeriesDetail(slug),
    getSeriesMatches(slug),
  ]);

  if (!series) {
    notFound();
  }

  const liveMatches = matches.filter((m) => m.status === "live");
  const upcomingMatches = matches.filter((m) => m.status === "upcoming");
  const completedMatches = matches.filter((m) => m.status === "completed");

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-surface-500 mb-4">
        <Link href="/" className="hover:text-brand-400 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/series" className="hover:text-brand-400 transition-colors">
          Series
        </Link>
        <span>/</span>
        <span className="text-surface-300 truncate">{series.name}</span>
      </nav>

      {/* Series header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-surface-100 font-display">
          {series.name}
        </h1>
        <div className="flex items-center gap-3 mt-2">
          {series.season && (
            <span className="text-sm text-surface-400">
              Season {series.season}
            </span>
          )}
          {series.country && (
            <span className="text-sm text-surface-500">
              📍 {series.country}
            </span>
          )}
          <span className="text-xs text-surface-600">
            {matches.length} match{matches.length !== 1 ? "es" : ""}
          </span>
        </div>

        {/* Internal links — SEO-targeted sub-pages */}
        <div className="flex gap-4 mt-4">
          <Link
            href={`/series/${slug}/schedule`}
            className="text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors"
          >
            📅 Full Schedule
          </Link>
          <Link
            href={`/series/${slug}/points-table`}
            className="text-sm text-brand-400 hover:text-brand-300 font-medium transition-colors"
          >
            📊 Points Table
          </Link>
        </div>
      </div>

      {/* Two-column: matches + points table */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-8">
        {/* LEFT — Matches */}
        <div className="space-y-8">
          {/* Live */}
          {liveMatches.length > 0 && (
            <section>
              <h2 className="section-heading mb-4 flex items-center gap-2">
                <span className="live-dot" /> Live Now
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {liveMatches.map((match) => (
                  <MatchCard key={match.id} match={match} featured />
                ))}
              </div>
            </section>
          )}

          {/* Upcoming */}
          {upcomingMatches.length > 0 && (
            <section>
              <h2 className="section-heading mb-4">Upcoming</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {upcomingMatches.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </section>
          )}

          {/* Completed */}
          {completedMatches.length > 0 && (
            <section>
              <h2 className="section-heading mb-4">Results</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {completedMatches.map((match) => (
                  <MatchCard key={match.id} match={match} />
                ))}
              </div>
            </section>
          )}

          {matches.length === 0 && (
            <EmptyState
              title="No matches yet"
              description="Matches for this series will appear as they are scheduled."
            />
          )}
        </div>

        {/* RIGHT — Points table sidebar */}
        <aside className="space-y-4">
          <PointsTable
            pointsTable={series.points_table}
            seriesName={series.short_name || series.name}
          />

          {/* Series info */}
          <div className="card p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-surface-400">
              Series Info
            </h3>
            {series.series_type && (
              <InfoRow label="Type" value={series.series_type} />
            )}
            {series.start_date && (
              <InfoRow label="Start" value={new Date(series.start_date).toLocaleDateString()} />
            )}
            {series.end_date && (
              <InfoRow label="End" value={new Date(series.end_date).toLocaleDateString()} />
            )}
            <InfoRow label="Matches" value={`${matches.length}`} />
            <InfoRow label="Completed" value={`${completedMatches.length}`} />
            <InfoRow label="Remaining" value={`${upcomingMatches.length}`} />
          </div>
        </aside>
      </div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2">
      <span className="text-xs text-surface-500">{label}</span>
      <span className="text-xs text-surface-300">{value}</span>
    </div>
  );
}
