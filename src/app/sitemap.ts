import type { MetadataRoute } from "next";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sportytadka.com";
const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

interface SitemapEntry {
  loc: string;
  lastmod: string | null;
  priority: number;
  changefreq: string;
}

interface SitemapData {
  matches: SitemapEntry[];
  series: SitemapEntry[];
  teams: SitemapEntry[];
  articles: SitemapEntry[];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries: MetadataRoute.Sitemap = [];

  // Static pages
  entries.push(
    { url: SITE_URL, lastModified: new Date(), changeFrequency: "hourly", priority: 1.0 },
    { url: `${SITE_URL}/match`, lastModified: new Date(), changeFrequency: "hourly", priority: 0.9 },
    { url: `${SITE_URL}/series`, lastModified: new Date(), changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/team`, lastModified: new Date(), changeFrequency: "daily", priority: 0.7 },
    { url: `${SITE_URL}/player`, lastModified: new Date(), changeFrequency: "daily", priority: 0.6 },
  );

  // Dynamic pages from backend
  try {
    const response = await fetch(`${API_BASE}/seo/sitemap-data`, {
      next: { revalidate: 3600 },
    });

    if (response.ok) {
      const data: SitemapData = await response.json();

      for (const match of data.matches) {
        entries.push({
          url: `${SITE_URL}${match.loc}`,
          lastModified: match.lastmod ? new Date(match.lastmod) : undefined,
          changeFrequency: match.changefreq as any,
          priority: match.priority,
        });
      }

      for (const series of data.series) {
        entries.push({
          url: `${SITE_URL}${series.loc}`,
          lastModified: series.lastmod ? new Date(series.lastmod) : undefined,
          changeFrequency: "daily",
          priority: series.priority,
        });
      }

      for (const team of data.teams) {
        entries.push({
          url: `${SITE_URL}${team.loc}`,
          lastModified: team.lastmod ? new Date(team.lastmod) : undefined,
          changeFrequency: "weekly",
          priority: 0.6,
        });
      }

      for (const article of data.articles) {
        entries.push({
          url: `${SITE_URL}${article.loc}`,
          lastModified: article.lastmod ? new Date(article.lastmod) : undefined,
          changeFrequency: "weekly",
          priority: 0.6,
        });
      }
    }
  } catch (error) {
    // If backend is unavailable, return static pages only
    console.error("Failed to fetch sitemap data:", error);
  }

  return entries;
}
