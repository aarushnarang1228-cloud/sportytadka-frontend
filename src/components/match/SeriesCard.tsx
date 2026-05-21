import Link from "next/link";
import { clsx } from "clsx";
import type { SeriesBrief } from "@/types";

interface SeriesCardProps {
  series: SeriesBrief;
}

/**
 * Priority-based accent colors:
 * 100 = IPL (saffron/gold)
 * 90  = ICC events (cyan)
 * 80  = India intl (saffron)
 * 70  = Major leagues (teal)
 * Default = neutral
 */
function getPriorityAccent(priority: number) {
  if (priority >= 100) return "border-l-brand-saffron bg-brand-saffron/5";
  if (priority >= 90) return "border-l-accent bg-accent/5";
  if (priority >= 80) return "border-l-brand-saffron/70 bg-brand-saffron/3";
  if (priority >= 70) return "border-l-teal-400 bg-teal-400/3";
  return "border-l-surface-600";
}

function getPriorityLabel(priority: number): string | null {
  if (priority >= 100) return "🏏 IPL";
  if (priority >= 90) return "🌍 ICC";
  if (priority >= 80) return "🇮🇳 India";
  if (priority >= 70) return "⭐ Major";
  return null;
}

export function SeriesCard({ series }: SeriesCardProps) {
  const accent = getPriorityAccent(series.priority);
  const label = getPriorityLabel(series.priority);

  return (
    <Link
      href={`/series/${series.slug}`}
      className={clsx(
        "block border-l-2 rounded-lg px-4 py-3 transition-all duration-200",
        "hover:translate-x-1 hover:shadow-md",
        "bg-surface-800/50 backdrop-blur-sm",
        accent
      )}
    >
      <div className="flex items-center justify-between">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-surface-100 truncate">
            {series.name}
          </h3>
          {series.season && (
            <p className="text-[11px] text-surface-500 mt-0.5">
              {series.season}
            </p>
          )}
        </div>
        {label && (
          <span className="text-[10px] font-medium text-surface-400 whitespace-nowrap ml-3">
            {label}
          </span>
        )}
      </div>
    </Link>
  );
}
