/**
 * TypeScript types for SportyTadka — Multi-Sport Platform.
 * Every entity now has a `sport` field.
 */

export type Sport = "cricket" | "football" | "tennis" | "f1" | "nba";
export type MatchStatus = "upcoming" | "live" | "completed" | "abandoned";
export type MatchFormat = "t20" | "odi" | "test" | "t20i" | "league" | "cup" | "friendly" |
  "grand_slam" | "atp_1000" | "atp_500" | "wta" | "race" | "qualifying" | "sprint" |
  "regular_season" | "playoffs" | "other";

// ---------------------------------------------------------------------------
// Sports config
// ---------------------------------------------------------------------------

export interface SportConfig {
  key: Sport;
  label: string;
  emoji: string;
  color: string;
  bgColor: string;
}

export const SPORTS: SportConfig[] = [
  { key: "cricket", label: "Cricket", emoji: "🏏", color: "text-brand-saffron", bgColor: "bg-brand-saffron/10" },
  { key: "football", label: "Football", emoji: "⚽", color: "text-green-400", bgColor: "bg-green-400/10" },
  { key: "tennis", label: "Tennis", emoji: "🎾", color: "text-yellow-400", bgColor: "bg-yellow-400/10" },
  { key: "f1", label: "F1", emoji: "🏎️", color: "text-red-400", bgColor: "bg-red-400/10" },
  { key: "nba", label: "NBA", emoji: "🏀", color: "text-orange-400", bgColor: "bg-orange-400/10" },
];

export function getSportConfig(sport: Sport): SportConfig {
  return SPORTS.find(s => s.key === sport) || SPORTS[0];
}

// ---------------------------------------------------------------------------
// Series
// ---------------------------------------------------------------------------

export interface SeriesBrief {
  id: number;
  sport: Sport;
  name: string;
  short_name: string | null;
  slug: string;
  season: string | null;
  series_type: string | null;
  logo_url: string | null;
  priority: number;
}

export interface SeriesDetail extends SeriesBrief {
  start_date: string | null;
  end_date: string | null;
  country: string | null;
  points_table: Record<string, unknown> | null;
}

// ---------------------------------------------------------------------------
// Team
// ---------------------------------------------------------------------------

export interface TeamBrief {
  id: number;
  sport: Sport;
  name: string;
  short_name: string | null;
  slug: string;
  logo_url: string | null;
}

export interface TeamDetail extends TeamBrief {
  country: string | null;
  squad: Record<string, unknown> | null;
}

// ---------------------------------------------------------------------------
// Player
// ---------------------------------------------------------------------------

export interface PlayerBrief {
  id: number;
  sport: Sport;
  name: string;
  slug: string;
  role: string | null;
  image_url: string | null;
  country: string | null;
  position: string | null;
  jersey_number: number | null;
  constructor: string | null;
}

export interface PlayerDetail extends PlayerBrief {
  batting_style: string | null;
  bowling_style: string | null;
  date_of_birth: string | null;
  nationality: string | null;
  career_stats: Record<string, unknown> | null;
  team: TeamBrief | null;
}

// ---------------------------------------------------------------------------
// Match
// ---------------------------------------------------------------------------

export interface MatchBrief {
  id: number;
  external_id: string;
  sport: Sport;
  slug: string;
  name: string;
  status: MatchStatus;
  format: MatchFormat;
  venue: string | null;
  date: string | null;
  date_str: string | null;
  team1_name: string;
  team2_name: string;
  team1_score: string | null;
  team2_score: string | null;
  result: string | null;
  ai_headline: string | null;
  is_featured: boolean;
  priority: number;
  series_name: string | null;
  sport_data: Record<string, unknown> | null;
}

export interface MatchDetail extends MatchBrief {
  match_type: string | null;
  scorecard: Record<string, unknown> | null;
  ai_summary: string | null;
  ai_key_moments: string[] | null;
  ai_generated_at: string | null;
  series_id: number | null;
  commentary: CommentaryEntry[] | null;
}

export interface CommentaryEntry {
  time: string;
  timestamp: string;
  text: string;
  type: string;
  score: string;
}

// ---------------------------------------------------------------------------
// Article
// ---------------------------------------------------------------------------

export interface ArticleBrief {
  id: number;
  sport: Sport;
  slug: string;
  title: string;
  excerpt: string | null;
  category: string;
  published_at: string | null;
}

export interface ArticleDetail extends ArticleBrief {
  content: string;
  tags: string[] | null;
  match_id: number | null;
  series_id: number | null;
}
