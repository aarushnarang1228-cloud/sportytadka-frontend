import { clsx } from "clsx";
import type { MatchDetail } from "@/types";
import { StatusBadge, FormatBadge } from "@/components/ui";
import { formatMatchDate } from "@/lib/utils";

interface MatchScoreHeaderProps {
  match: MatchDetail;
}

export function MatchScoreHeader({ match }: MatchScoreHeaderProps) {
  const isLive = match.status === "live";

  return (
    <div
      className={clsx(
        "card p-6 grain-overlay",
        isLive && "border-live/20"
      )}
    >
      {/* Top info bar */}
      <div className="flex items-center justify-between mb-5">
        <div className="flex items-center gap-2">
          <StatusBadge status={match.status} />
          <FormatBadge format={match.format} />
        </div>
        <span className="text-xs text-surface-500">
          {formatMatchDate(match.date)}
        </span>
      </div>

      {/* Score display */}
      <div className="space-y-4">
        <ScoreRow
          team={match.team1_name}
          score={match.team1_score}
          isLive={isLive}
        />
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-surface-700/50" />
          <span className="text-[10px] font-bold text-surface-500 uppercase tracking-widest">
            vs
          </span>
          <div className="flex-1 h-px bg-surface-700/50" />
        </div>
        <ScoreRow
          team={match.team2_name}
          score={match.team2_score}
          isLive={isLive}
        />
      </div>

      {/* Result */}
      {match.result && (
        <div className="mt-5 pt-4 border-t border-surface-700/30">
          <p className="text-sm font-medium text-surface-200 text-center">
            {match.result}
          </p>
        </div>
      )}

      {/* Venue */}
      {match.venue && (
        <p className="mt-3 text-xs text-surface-500 text-center">
          📍 {match.venue}
        </p>
      )}
    </div>
  );
}

function ScoreRow({
  team,
  score,
  isLive,
}: {
  team: string;
  score: string | null;
  isLive: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-4">
      <h2 className="text-lg font-bold text-surface-100 truncate">{team}</h2>
      {score ? (
        <span
          className={clsx(
            "score-text text-score whitespace-nowrap",
            isLive ? "text-accent animate-score-pop" : "text-surface-100"
          )}
        >
          {score}
        </span>
      ) : (
        <span className="text-surface-600 text-lg">—</span>
      )}
    </div>
  );
}
