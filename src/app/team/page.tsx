import type { Metadata } from "next";
import Link from "next/link";
import { getTeams } from "@/lib/api";
import { EmptyState } from "@/components/ui";

export const metadata: Metadata = {
  title: "Teams",
  description: "Browse cricket teams on SportyTadka.",
};

export const revalidate = 3600;

export default async function TeamsPage() {
  const teams = await getTeams();

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 space-y-6">
      <h1 className="text-title font-bold font-display">Teams</h1>

      {teams.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 stagger-children">
          {teams.map((team) => (
            <Link
              key={team.id}
              href={`/team/${team.slug}`}
              className="card-hover p-4 text-center"
            >
              {team.logo_url ? (
                <img
                  src={team.logo_url}
                  alt={team.name}
                  className="w-12 h-12 mx-auto mb-3 rounded-full object-cover bg-surface-700"
                  loading="lazy"
                />
              ) : (
                <div className="w-12 h-12 mx-auto mb-3 rounded-full bg-surface-700 flex items-center justify-center text-lg">
                  🏏
                </div>
              )}
              <p className="text-sm font-semibold text-surface-100 truncate">
                {team.name}
              </p>
              {team.short_name && (
                <p className="text-[11px] text-surface-500 mt-0.5">
                  {team.short_name}
                </p>
              )}
            </Link>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No teams yet"
          description="Team data will populate as matches are ingested."
        />
      )}
    </div>
  );
}
