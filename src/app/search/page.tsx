import Link from "next/link";
import type { Metadata } from "next";
import { globalSearch } from "@/lib/api";
import { EmptyState } from "@/components/ui";

export const revalidate = 0; // Always fresh search results

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const params = await searchParams;
  const q = params.q || "";
  return {
    title: q ? `Search: ${q}` : "Search",
    robots: { index: false, follow: true }, // Don't index search pages
  };
}

const TYPE_ICONS: Record<string, string> = {
  match: "🏏",
  team: "👥",
  series: "🏆",
  article: "📰",
};

const TYPE_PATHS: Record<string, string> = {
  match: "/match",
  team: "/team",
  series: "/series",
  article: "/article",
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = params.q || "";
  const searchResult = query.length >= 2 ? await globalSearch(query) : null;

  return (
    <div className="mx-auto max-w-3xl px-4 py-8">
      {/* Search form */}
      <form action="/search" method="GET" className="mb-8">
        <div className="relative">
          <input
            type="text"
            name="q"
            defaultValue={query}
            placeholder="Search matches, teams, series..."
            autoFocus
            className="w-full px-4 py-3 pl-10 rounded-lg bg-surface-800/60 border border-surface-700/40 
                       text-surface-100 placeholder:text-surface-500 text-sm
                       focus:outline-none focus:border-brand-400/50 focus:ring-1 focus:ring-brand-400/20
                       transition-all"
          />
          <svg
            className="absolute left-3 top-3.5 w-4 h-4 text-surface-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
      </form>

      {/* Results */}
      {query && searchResult && searchResult.results.length > 0 ? (
        <div>
          <p className="text-xs text-surface-500 mb-4">
            {searchResult.total} result{searchResult.total !== 1 ? "s" : ""} for &ldquo;{query}&rdquo;
          </p>
          <div className="space-y-2">
            {searchResult.results.map((result) => (
              <Link
                key={`${result.type}-${result.id}`}
                href={`${TYPE_PATHS[result.type]}/${result.slug}`}
                className="block card-hover p-4 group"
              >
                <div className="flex items-start gap-3">
                  <span className="text-lg flex-shrink-0 mt-0.5">
                    {TYPE_ICONS[result.type] || "📄"}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-sm font-medium text-surface-100 group-hover:text-brand-400 transition-colors truncate">
                      {result.name}
                    </h3>
                    {result.subtitle && (
                      <p className="text-xs text-surface-500 mt-0.5 truncate">
                        {result.subtitle}
                      </p>
                    )}
                    <span className="text-[10px] text-surface-600 uppercase tracking-wider mt-1 inline-block">
                      {result.type}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : query && query.length >= 2 ? (
        <EmptyState
          title="No results found"
          description={`Nothing matched "${query}". Try a different search term.`}
        />
      ) : query && query.length < 2 ? (
        <p className="text-sm text-surface-500 text-center">
          Type at least 2 characters to search.
        </p>
      ) : (
        <div className="text-center space-y-4">
          <p className="text-sm text-surface-400">
            Search for matches, teams, series, or articles.
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {["IPL", "India", "World Cup", "CSK", "Virat Kohli"].map((term) => (
              <Link
                key={term}
                href={`/search?q=${encodeURIComponent(term)}`}
                className="text-xs px-3 py-1.5 rounded-full bg-surface-800/50 text-surface-400 
                           hover:bg-brand-500/10 hover:text-brand-400 transition-all border border-surface-700/30"
              >
                {term}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
