import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSeriesDetail, getSeriesMatches } from "@/lib/api";
import { MatchCard } from "@/components/match";
import { BreadcrumbStructuredData } from "@/components/seo";
import { EmptyState } from "@/components/ui";

export const revalidate = 300;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const series = await getSeriesDetail(slug);
  if (!series) return { title: "Schedule Not Found" };

  return {
    title: `${series.name} Schedule ${series.season || ""} — Full Fixtures & Dates`,
    description: `Complete schedule and fixtures for ${series.name} ${series.season || ""}. Match dates, times, venues, and results.`,
    openGraph: {
      title: `${series.name} Schedule`,
      description: `Full schedule for ${series.name}`,
    },
  };
}

export default async function SeriesSchedulePage({ params }: PageProps) {
  const { slug } = await params;
  const [series, matches] = await Promise.all([
    getSeriesDetail(slug),
    getSeriesMatches(slug),
  ]);

  if (!series) notFound();

  // Group matches by date
  const matchesByDate: Record<string, typeof matches> = {};
  for (const match of matches) {
    const dateKey = match.date
      ? new Date(match.date).toLocaleDateString("en-IN", {
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Date TBD";
    if (!matchesByDate[dateKey]) matchesByDate[dateKey] = [];
    matchesByDate[dateKey].push(match);
  }

  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: "Home", href: "/" },
          { name: "Series", href: "/series" },
          { name: series.name, href: `/series/${slug}` },
          { name: "Schedule", href: `/series/${slug}/schedule` },
        ]}
      />

      <div className="mx-auto max-w-4xl px-4 py-8">
        <nav className="flex items-center gap-2 text-xs text-surface-500 mb-4">
          <Link href="/" className="hover:text-brand-400 transition-colors">Home</Link>
          <span>/</span>
          <Link href="/series" className="hover:text-brand-400 transition-colors">Series</Link>
          <span>/</span>
          <Link href={`/series/${slug}`} className="hover:text-brand-400 transition-colors">{series.name}</Link>
          <span>/</span>
          <span className="text-surface-300">Schedule</span>
        </nav>

        <h1 className="text-2xl font-bold text-surface-100 font-display mb-2">
          {series.name} — Full Schedule
        </h1>
        <p className="text-sm text-surface-400 mb-8">
          {matches.length} matches {series.season ? `in ${series.season} season` : ""}
        </p>

        {Object.keys(matchesByDate).length > 0 ? (
          <div className="space-y-8">
            {Object.entries(matchesByDate).map(([date, dayMatches]) => (
              <section key={date}>
                <h2 className="text-sm font-semibold text-surface-300 mb-3 border-b border-surface-700/30 pb-2">
                  {date}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {dayMatches.map((match) => (
                    <MatchCard key={match.id} match={match} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <EmptyState
            title="No matches scheduled"
            description="The schedule will be updated once fixtures are announced."
          />
        )}
      </div>
    </>
  );
}
