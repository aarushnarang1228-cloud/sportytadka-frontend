import Link from "next/link";
import { clsx } from "clsx";
import type { MatchBrief } from "@/types";
import { getSportConfig } from "@/types";
import { StatusBadge, FormatBadge, TeamLogo } from "@/components/ui";
import { formatMatchDate, formatMatchTime } from "@/lib/utils";

interface MatchCardProps {
  match: MatchBrief;
  featured?: boolean;
}

const SPORT_GRADIENTS: Record<string, string> = {
  cricket: "from-sport-cricket/5 to-transparent",
  football: "from-sport-football/5 to-transparent",
  tennis: "from-sport-tennis/5 to-transparent",
  f1: "from-sport-f1/5 to-transparent",
  nba: "from-sport-nba/5 to-transparent",
};

export function MatchCard({ match, featured = false }: MatchCardProps) {
  const isLive = match.status === "live";
  const isCompleted = match.status === "completed";
  const sportConfig = getSportConfig(match.sport);
  const gradient = SPORT_GRADIENTS[match.sport] || "";

  return (
    <Link
      href={`/match/${match.slug}`}
      className={clsx(
        "group block relative overflow-hidden transition-all duration-300 ease-spring",
        featured ? "card-hover p-5" : "card-hover p-4",
        isLive && "live-border"
      )}
    >
      {/* Ambient sport gradient */}
      <div className={clsx(
        "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500",
        gradient
      )} />

      {/* Content */}
      <div className="relative z-10">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xs opacity-70 group-hover:opacity-100 transition-opacity" title={sportConfig.label}>
              {sportConfig.emoji}
            </span>
            <StatusBadge status={match.status} />
            <FormatBadge format={match.format} />
            {match.series_name && (
              <span className="text-[10px] text-surface-400 font-medium truncate max-w-[120px] opacity-60 group-hover:opacity-100 transition-opacity">
                {match.series_name}
              </span>
            )}
          </div>
          <span className="text-[11px] text-surface-500 whitespace-nowrap ml-2 tabular-nums">
            {match.status === "upcoming"
              ? formatMatchTime(match.date)
              : formatMatchDate(match.date)}
          </span>
        </div>

        {/* Teams & Scores */}
        <div className="space-y-2.5">
          <TeamRow
            name={match.team1_name}
            score={match.team1_score}
            isLive={isLive}
            isWinner={isCompleted && match.result?.toLowerCase().includes(match.team1_name.toLowerCase().split(" ")[0])}
          />
          <TeamRow
            name={match.team2_name}
            score={match.team2_score}
            isLive={isLive}
            isWinner={isCompleted && match.result?.toLowerCase().includes(match.team2_name.toLowerCase().split(" ")[0])}
          />
        </div>

        {/* Result / Venue — bottom section */}
        {(match.result || match.venue) && (
          <div className="mt-3 pt-3 border-t border-white/[0.04]">
            {match.result && isCompleted ? (
              <p className="text-xs text-surface-300 line-clamp-1 group-hover:text-surface-200 transition-colors">
                {match.ai_headline || match.result}
              </p>
            ) : match.venue ? (
              <p className="text-[11px] text-surface-500 line-clamp-1 flex items-center gap-1">
                <span className="opacity-50">📍</span>
                {match.venue}
              </p>
            ) : null}
          </div>
        )}
      </div>
    </Link>
  );
}

function TeamRow({
  name,
  score,
  isLive,
  isWinner,
}: {
  name: string;
  score: string | null;
  isLive: boolean;
  isWinner?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex items-center gap-2.5 min-w-0">
        <TeamLogo name={name} size="sm" />
        <span className={clsx(
          "text-sm truncate transition-colors",
          isWinner ? "text-win font-semibold" : "text-surface-100 font-medium"
        )}>
          {name}
        </span>
      </div>
      {score ? (
        <span className={clsx(
          "score-text text-sm whitespace-nowrap tabular-nums",
          isLive ? "text-accent" : isWinner ? "text-win" : "text-surface-200"
        )}>
          {score}
        </span>
      ) : (
        <span className="text-xs text-surface-600">—</span>
      )}
    </div>
  );
}
