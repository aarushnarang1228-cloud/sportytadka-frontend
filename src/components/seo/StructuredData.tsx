/**
 * JSON-LD structured data components for SEO.
 * 
 * Outputs schema.org markup that Google uses for rich results.
 * SportsEvent schema = rich cards in search results with scores.
 * BreadcrumbList = breadcrumb trail in search results.
 */

import type { MatchDetail } from "@/types";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://sportytadka.com";

// ---------------------------------------------------------------------------
// SportsEvent — for match pages
// ---------------------------------------------------------------------------

interface MatchStructuredDataProps {
  match: MatchDetail;
}

export function MatchStructuredData({ match }: MatchStructuredDataProps) {
  const eventStatus =
    match.status === "live"
      ? "https://schema.org/EventScheduled"
      : match.status === "completed"
      ? "https://schema.org/EventScheduled"
      : match.status === "abandoned"
      ? "https://schema.org/EventCancelled"
      : "https://schema.org/EventScheduled";

  const eventAttendanceMode = "https://schema.org/MixedEventAttendanceMode";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SportsEvent",
    name: match.name,
    description: match.ai_headline || `${match.team1_name} vs ${match.team2_name}`,
    url: `${SITE_URL}/match/${match.slug}`,
    eventStatus,
    eventAttendanceMode,
    startDate: match.date || undefined,
    location: match.venue
      ? {
          "@type": "Place",
          name: match.venue,
        }
      : undefined,
    competitor: [
      {
        "@type": "SportsTeam",
        name: match.team1_name,
      },
      {
        "@type": "SportsTeam",
        name: match.team2_name,
      },
    ],
    sport: "Cricket",
    ...(match.result && {
      result: {
        "@type": "Text",
        text: match.result,
      },
    }),
    organizer: {
      "@type": "Organization",
      name: "SportyTadka",
      url: SITE_URL,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ---------------------------------------------------------------------------
// BreadcrumbList — for any page with breadcrumbs
// ---------------------------------------------------------------------------

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface BreadcrumbStructuredDataProps {
  items: BreadcrumbItem[];
}

export function BreadcrumbStructuredData({ items }: BreadcrumbStructuredDataProps) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.href}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

// ---------------------------------------------------------------------------
// WebSite — for homepage (enables sitelinks searchbox)
// ---------------------------------------------------------------------------

export function WebsiteStructuredData() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "SportyTadka",
    url: SITE_URL,
    description: "AI-powered cricket match summaries, live scores, and engaging stories.",
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
