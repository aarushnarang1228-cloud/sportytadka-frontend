import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPlayerDetail } from "@/lib/api";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const player = await getPlayerDetail(slug);
  if (!player) return { title: "Player Not Found" };
  return {
    title: player.name,
    description: `${player.name} — ${player.role || "cricket player"} profile on SportyTadka.`,
  };
}

export const revalidate = 3600;

export default async function PlayerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const player = await getPlayerDetail(slug);

  if (!player) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-6 space-y-6 animate-fade-in">
      {/* Player header */}
      <div className="card p-6 flex items-center gap-4">
        {player.image_url ? (
          <img
            src={player.image_url}
            alt={player.name}
            className="w-20 h-20 rounded-full object-cover bg-surface-700"
          />
        ) : (
          <div className="w-20 h-20 rounded-full bg-surface-700 flex items-center justify-center text-3xl">
            🏏
          </div>
        )}
        <div>
          <h1 className="text-title font-bold font-display">{player.name}</h1>
          {player.role && (
            <span className="format-badge mt-1">{player.role}</span>
          )}
          {player.country && (
            <p className="text-sm text-surface-400 mt-1">{player.country}</p>
          )}
        </div>
      </div>

      {/* Player info */}
      <div className="card p-5 space-y-3">
        <h2 className="text-xs font-bold uppercase tracking-wider text-surface-400">
          Profile
        </h2>
        <div className="grid grid-cols-2 gap-3 text-sm">
          {player.batting_style && (
            <InfoRow label="Batting" value={player.batting_style} />
          )}
          {player.bowling_style && (
            <InfoRow label="Bowling" value={player.bowling_style} />
          )}
          {player.date_of_birth && (
            <InfoRow label="Born" value={player.date_of_birth} />
          )}
          {player.team && (
            <InfoRow label="Team" value={player.team.name} />
          )}
        </div>
      </div>

      {/* Career stats (if available) */}
      {player.career_stats && (
        <div className="card p-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-surface-400 mb-3">
            Career Stats
          </h2>
          <pre className="text-xs text-surface-400 overflow-x-auto">
            {JSON.stringify(player.career_stats, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-[11px] text-surface-500 uppercase tracking-wider">
        {label}
      </span>
      <p className="text-surface-200 font-medium mt-0.5">{value}</p>
    </div>
  );
}
