import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getMatchDetail } from "@/lib/api";
import { MatchScoreHeader, Scorecard, AICommentary, LiveCommentaryFeed } from "@/components/match";
import { StatusBadge, FormatBadge } from "@/components/ui";
import { MatchStructuredData, BreadcrumbStructuredData } from "@/components/seo";
import { matchMetaTitle, matchMetaDescription, formatMatchDate } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sportytadka.com";

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const match = await getMatchDetail(slug);
  if (!match) return { title: "Match Not Found" };

  const ogParams = new URLSearchParams({
    team1: match.team1_name,
    team2: match.team2_name,
    score1: match.team1_score || "",
    score2: match.team2_score || "",
    result: match.result || "",
    status: match.status,
    format: match.format.toUpperCase(),
    series: match.series_name || "",
  });

  return {
    title: matchMetaTitle(match.name, match.status),
    description: matchMetaDescription(match.name, match.result, match.ai_headline),
    openGraph: {
      title: matchMetaTitle(match.name, match.status),
      description: matchMetaDescription(match.name, match.result, match.ai_headline),
      images: [`${SITE_URL}/api/og?${ogParams.toString()}`],
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: matchMetaTitle(match.name, match.status),
      description: matchMetaDescription(match.name, match.result, match.ai_headline),
      images: [`${SITE_URL}/api/og?${ogParams.toString()}`],
    },
  };
}

export const revalidate = 20;

export default async function MatchDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const match = await getMatchDetail(slug);

  if (!match) notFound();

  return (
    <>
      {/* SEO structured data */}
      <MatchStructuredData match={match} />
      <BreadcrumbStructuredData
        items={[
          { name: "Home", href: "/" },
          { name: "Matches", href: "/match" },
          ...(match.series_name
            ? [{ name: match.series_name, href: `/series/${match.slug.split("-")[0]}` }]
            : []),
          { name: match.name, href: `/match/${match.slug}` },
        ]}
      />

      <div className="mx-auto max-w-4xl px-4 py-6 space-y-6 animate-fade-in">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-xs text-surface-500">
        <Link href="/" className="hover:text-brand-400 transition-colors">
          Home
        </Link>
        <span>/</span>
        <Link href="/match" className="hover:text-brand-400 transition-colors">
          Matches
        </Link>
        {match.series_name && (
          <>
            <span>/</span>
            <span className="text-brand-400/70 truncate max-w-[150px]">
              {match.series_name}
            </span>
          </>
        )}
      </nav>

      {/* Match headline */}
      <div>
        <h1 className="text-title font-bold font-display text-surface-100">
          {match.ai_headline || match.name}
        </h1>
        <div className="flex items-center gap-3 mt-2">
          <StatusBadge status={match.status} />
          <FormatBadge format={match.format} />
          {match.venue && (
            <span className="text-xs text-surface-500">📍 {match.venue}</span>
          )}
          {match.date && (
            <span className="text-xs text-surface-500">
              {formatMatchDate(match.date)}
            </span>
          )}
        </div>
      </div>

      {/* Score header */}
      <MatchScoreHeader match={match} />

      {/* Two-column layout for larger screens */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6">
        {/* LEFT — Main content */}
        <div className="space-y-6">
          {/* Live Commentary Feed (auto-refreshing for live matches) */}
          <LiveCommentaryFeed
            matchSlug={match.slug}
            sport={match.sport}
            status={match.status}
            initialCommentary={match.commentary}
          />

          {/* AI Commentary (summary + key moments for completed) */}
          <AICommentary
            summary={match.ai_summary}
            keyMoments={match.ai_key_moments}
            matchName={match.name}
            status={match.status}
          />

          {/* Full Scorecard */}
          {match.scorecard && (
            <section>
              <h2 className="text-xs font-bold uppercase tracking-wider text-surface-400 mb-3">
                Scorecard
              </h2>
              <Scorecard
                scorecard={match.scorecard}
                team1Name={match.team1_name}
                team2Name={match.team2_name}
              />
            </section>
          )}
        </div>

        {/* RIGHT — Sidebar */}
        <aside className="space-y-4">
          {/* Match info card */}
          <div className="card p-4 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-surface-400">
              Match Info
            </h3>
            <InfoRow label="Match" value={match.name} />
            <InfoRow label="Format" value={match.format.toUpperCase()} />
            {match.match_type && (
              <InfoRow label="Type" value={match.match_type} />
            )}
            {match.venue && <InfoRow label="Venue" value={match.venue} />}
            {match.series_name && (
              <InfoRow label="Series" value={match.series_name} />
            )}
            {match.date && (
              <InfoRow label="Date" value={formatMatchDate(match.date)} />
            )}
          </div>

          {/* Result card */}
          {match.result && match.status === "completed" && (
            <div className="card p-4 border-l-2 border-l-green-500/50">
              <h3 className="text-xs font-bold uppercase tracking-wider text-surface-400 mb-2">
                Result
              </h3>
              <p className="text-sm text-surface-200 font-medium">
                {match.result}
              </p>
            </div>
          )}

          {/* AI generated timestamp */}
          {match.ai_generated_at && (
            <div className="text-[10px] text-surface-600 text-center">
              AI content generated {formatMatchDate(match.ai_generated_at)}
            </div>
          )}
        </aside>
      </div>
    </div>
    </>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-2">
      <span className="text-xs text-surface-500 flex-shrink-0">{label}</span>
      <span className="text-xs text-surface-300 text-right truncate">{value}</span>
    </div>
  );
}
