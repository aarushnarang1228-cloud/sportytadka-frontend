import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getSeriesDetail } from "@/lib/api";
import { PointsTable } from "@/components/match";
import { BreadcrumbStructuredData } from "@/components/seo";

export const revalidate = 300;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const series = await getSeriesDetail(slug);
  if (!series) return { title: "Points Table Not Found" };

  return {
    title: `${series.name} Points Table ${series.season || ""} — Standings & Rankings`,
    description: `Live ${series.name} ${series.season || ""} points table with team standings, wins, losses, points, and net run rate.`,
    openGraph: {
      title: `${series.name} Points Table`,
      description: `Live standings for ${series.name}`,
    },
  };
}

export default async function SeriesPointsTablePage({ params }: PageProps) {
  const { slug } = await params;
  const series = await getSeriesDetail(slug);

  if (!series) notFound();

  return (
    <>
      <BreadcrumbStructuredData
        items={[
          { name: "Home", href: "/" },
          { name: "Series", href: "/series" },
          { name: series.name, href: `/series/${slug}` },
          { name: "Points Table", href: `/series/${slug}/points-table` },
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
          <span className="text-surface-300">Points Table</span>
        </nav>

        <h1 className="text-2xl font-bold text-surface-100 font-display mb-2">
          {series.name} — Points Table
        </h1>
        <p className="text-sm text-surface-400 mb-8">
          Updated standings {series.season ? `for ${series.season}` : ""}
        </p>

        <PointsTable
          pointsTable={series.points_table}
          seriesName={series.short_name || series.name}
        />

        {/* Internal links */}
        <div className="mt-8 flex gap-4">
          <Link
            href={`/series/${slug}`}
            className="text-sm text-brand-400 hover:text-brand-300 transition-colors"
          >
            ← All Matches
          </Link>
          <Link
            href={`/series/${slug}/schedule`}
            className="text-sm text-brand-400 hover:text-brand-300 transition-colors"
          >
            Full Schedule →
          </Link>
        </div>
      </div>
    </>
  );
}
