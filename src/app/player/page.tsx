import type { Metadata } from "next";
import { EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Players",
  description: "Search cricket players on SportyTadka.",
};

export default function PlayersPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
      <h1 className="text-title font-bold font-display">Players</h1>
      <p className="text-sm text-surface-400">
        Player profiles populate as match data is ingested. Search will be available once the backend is connected.
      </p>
      <EmptyState
        title="Player search coming soon"
        description="Connect the backend and ingest some matches to see player profiles here."
        icon="search"
      />
    </div>
  );
}
