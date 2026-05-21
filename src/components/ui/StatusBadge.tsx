import { clsx } from "clsx";
import type { MatchStatus, MatchFormat } from "@/types";
import { formatLabel } from "@/lib/utils";

interface StatusBadgeProps {
  status: MatchStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider",
        status === "live" && "bg-live/15 text-live",
        status === "upcoming" && "bg-accent/10 text-accent",
        status === "completed" && "bg-win/10 text-win",
        status === "abandoned" && "bg-surface-700/50 text-surface-400"
      )}
    >
      {status === "live" && <span className="live-dot" />}
      {status === "live" ? "LIVE" : status === "completed" ? "Result" : status}
    </span>
  );
}

interface FormatBadgeProps {
  format: MatchFormat;
}

export function FormatBadge({ format }: FormatBadgeProps) {
  return <span className="format-badge">{formatLabel(format)}</span>;
}
