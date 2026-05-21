import Link from "next/link";
import { getSeries } from "@/lib/api";
import { SeriesCard } from "@/components/match";
import { EmptyState } from "@/components/ui";

export const revalidate = 300;

export default async function SeriesPage() {
  const series = await getSeries(50);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-surface-100 font-display">
          Series & Tournaments
        </h1>
        <p className="text-sm text-surface-400 mt-1">
          All active and recent cricket series, sorted by importance.
        </p>
      </div>

      {series.length > 0 ? (
        <div className="space-y-3">
          {series.map((s) => (
            <SeriesCard key={s.id} series={s} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="No series yet"
          description="Series will appear here once matches are ingested from the cricket API."
        />
      )}
    </div>
  );
}
