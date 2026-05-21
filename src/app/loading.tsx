import { MatchCardSkeleton } from "@/components/ui";

export default function Loading() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-10">
      {/* Hero skeleton */}
      <div className="text-center py-8 space-y-3">
        <div className="h-12 w-64 mx-auto rounded-lg bg-surface-800/80 animate-pulse" />
        <div className="h-5 w-80 mx-auto rounded-lg bg-surface-800/60 animate-pulse" />
      </div>

      {/* Match grid skeleton */}
      <div>
        <div className="h-5 w-36 rounded bg-surface-800/80 animate-pulse mb-4" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <MatchCardSkeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
