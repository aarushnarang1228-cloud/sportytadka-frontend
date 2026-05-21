/**
 * API client — Multi-Sport Platform.
 * All match/series endpoints accept optional sport filter.
 */

import type {
  MatchBrief, MatchDetail, TeamBrief, TeamDetail,
  PlayerBrief, PlayerDetail, ArticleBrief, ArticleDetail,
  SeriesBrief, SeriesDetail, Sport,
} from "@/types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000/api/v1";

interface FetchOptions {
  revalidate?: number;
  noCache?: boolean;
}

async function apiFetch<T>(endpoint: string, options: FetchOptions = {}): Promise<T | null> {
  const url = `${API_BASE}${endpoint}`;
  try {
    const fetchOptions: RequestInit & { next?: { revalidate: number } } = {};
    if (options.noCache) {
      fetchOptions.cache = "no-store";
    } else if (options.revalidate !== undefined) {
      fetchOptions.next = { revalidate: options.revalidate };
    }
    const response = await fetch(url, fetchOptions);
    if (!response.ok) {
      console.error(`API ${response.status}: ${url}`);
      return null;
    }
    return response.json();
  } catch (error) {
    console.error(`API error: ${url}`, error);
    return null;
  }
}

function sportParam(sport?: Sport | string): string {
  return sport ? `&sport=${sport}` : "";
}

// ---------------------------------------------------------------------------
// Match endpoints — all accept ?sport= filter
// ---------------------------------------------------------------------------

export async function getLiveMatches(sport?: Sport): Promise<MatchBrief[]> {
  return (await apiFetch<MatchBrief[]>(`/matches/live?_=1${sportParam(sport)}`, { revalidate: 15 })) || [];
}

export async function getUpcomingMatches(limit = 10, sport?: Sport): Promise<MatchBrief[]> {
  return (await apiFetch<MatchBrief[]>(`/matches/upcoming?limit=${limit}${sportParam(sport)}`, { revalidate: 120 })) || [];
}

export async function getRecentMatches(limit = 10, sport?: Sport): Promise<MatchBrief[]> {
  return (await apiFetch<MatchBrief[]>(`/matches/recent?limit=${limit}${sportParam(sport)}`, { revalidate: 300 })) || [];
}

export async function getFeaturedMatches(sport?: Sport): Promise<MatchBrief[]> {
  return (await apiFetch<MatchBrief[]>(`/matches/featured?_=1${sportParam(sport)}`, { revalidate: 30 })) || [];
}

export async function getMatches(status?: string, sport?: Sport, limit = 20): Promise<MatchBrief[]> {
  let ep = `/matches?limit=${limit}`;
  if (status) ep += `&status=${status}`;
  if (sport) ep += `&sport=${sport}`;
  return (await apiFetch<MatchBrief[]>(ep, { revalidate: 60 })) || [];
}

export async function getMatchDetail(slug: string): Promise<MatchDetail | null> {
  return apiFetch<MatchDetail>(`/matches/${slug}`, { revalidate: 20 });
}

// ---------------------------------------------------------------------------
// Team endpoints
// ---------------------------------------------------------------------------

export async function getTeams(): Promise<TeamBrief[]> {
  return (await apiFetch<TeamBrief[]>("/teams", { revalidate: 600 })) || [];
}

export async function getTeamDetail(slug: string): Promise<TeamDetail | null> {
  return apiFetch<TeamDetail>(`/teams/${slug}`, { revalidate: 600 });
}

export async function getTeamFixtures(slug: string): Promise<MatchBrief[]> {
  return (await apiFetch<MatchBrief[]>(`/teams/${slug}/fixtures`, { revalidate: 300 })) || [];
}

// ---------------------------------------------------------------------------
// Player endpoints
// ---------------------------------------------------------------------------

export async function getPlayers(): Promise<PlayerBrief[]> {
  return (await apiFetch<PlayerBrief[]>("/players", { revalidate: 600 })) || [];
}

export async function getPlayerDetail(slug: string): Promise<PlayerDetail | null> {
  return apiFetch<PlayerDetail>(`/players/${slug}`, { revalidate: 600 });
}

// ---------------------------------------------------------------------------
// Series endpoints — accept ?sport= filter
// ---------------------------------------------------------------------------

export async function getSeries(limit = 20, sport?: Sport): Promise<SeriesBrief[]> {
  return (await apiFetch<SeriesBrief[]>(`/series?limit=${limit}${sportParam(sport)}`, { revalidate: 300 })) || [];
}

export async function getSeriesDetail(slug: string): Promise<SeriesDetail | null> {
  return apiFetch<SeriesDetail>(`/series/${slug}`, { revalidate: 300 });
}

export async function getSeriesMatches(slug: string, status?: string): Promise<MatchBrief[]> {
  let ep = `/series/${slug}/matches`;
  if (status) ep += `?status=${status}`;
  return (await apiFetch<MatchBrief[]>(ep, { revalidate: 120 })) || [];
}

// ---------------------------------------------------------------------------
// Content endpoints
// ---------------------------------------------------------------------------

export async function getArticles(category?: string): Promise<ArticleBrief[]> {
  let ep = "/content/articles";
  if (category) ep += `?category=${category}`;
  return (await apiFetch<ArticleBrief[]>(ep, { revalidate: 300 })) || [];
}

export async function getLatestArticles(limit = 10): Promise<ArticleBrief[]> {
  return (await apiFetch<ArticleBrief[]>(`/content/articles/latest?limit=${limit}`, { revalidate: 300 })) || [];
}

export async function getMatchArticles(matchId: number): Promise<ArticleBrief[]> {
  return (await apiFetch<ArticleBrief[]>(`/content/articles/match/${matchId}`, { revalidate: 300 })) || [];
}

export async function getLatestDigest(): Promise<ArticleDetail | null> {
  return apiFetch<ArticleDetail>("/content/digest/latest", { revalidate: 1800 });
}

export async function getArticleDetail(slug: string): Promise<ArticleDetail | null> {
  return apiFetch<ArticleDetail>(`/content/articles/${slug}`, { revalidate: 600 });
}

// ---------------------------------------------------------------------------
// Search
// ---------------------------------------------------------------------------

export interface SearchResult {
  type: "match" | "team" | "series" | "article";
  id: number;
  name: string;
  slug: string;
  subtitle: string | null;
  priority: number;
}

export interface SearchResponse {
  query: string;
  results: SearchResult[];
  total: number;
}

export async function globalSearch(query: string, limit = 15): Promise<SearchResponse | null> {
  return apiFetch<SearchResponse>(`/search?q=${encodeURIComponent(query)}&limit=${limit}`, { revalidate: 0 });
}
