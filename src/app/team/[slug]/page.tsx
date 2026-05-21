import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTeamDetail, getTeamFixtures } from "@/lib/api";
import { MatchCard } from "@/components/match";
import { EmptyState, TeamLogo, FollowButton } from "@/components/ui";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const team = await getTeamDetail(slug);
  if (!team) return { title: "Team Not Found" };
  return {
    title: team.name,
    description: `${team.name} cricket team — fixtures, results, and squad on SportyTadka.`,
  };
}

export const revalidate = 300;

export default async function TeamDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const [team, fixtures] = await Promise.all([
    getTeamDetail(slug),
    getTeamFixtures(slug),
  ]);

  if (!team) notFound();

  return (
    <div className="mx-auto max-w-4xl px-4 py-6 space-y-6 animate-fade-in">
      {/* Team header */}
      <div className="card p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <TeamLogo name={team.name} size="lg" />
          <div>
            <h1 className="text-title font-bold font-display">{team.name}</h1>
            {team.country && (
              <p className="text-sm text-surface-400 mt-0.5">{team.country}</p>
            )}
          </div>
        </div>
        <FollowButton teamSlug={slug} teamName={team.name} size="md" />
      </div>

      {/* Fixtures */}
      <section>
        <h2 className="section-heading mb-4">Fixtures & Results</h2>
        {fixtures.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {fixtures.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No fixtures"
            description="Fixtures will appear here as matches are ingested."
          />
        )}
      </section>
    </div>
  );
}
