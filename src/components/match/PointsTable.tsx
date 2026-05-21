/**
 * Points Table component — displays league standings.
 * 
 * Data comes from Series.points_table JSON field which stores:
 * { teams: [{ name, played, won, lost, tied, nr, points, nrr }] }
 */

interface PointsTableProps {
  pointsTable: Record<string, unknown> | null;
  seriesName: string;
}

interface TeamStanding {
  name?: string;
  team?: string;
  played?: number;
  p?: number;
  won?: number;
  w?: number;
  lost?: number;
  l?: number;
  tied?: number;
  t?: number;
  nr?: number;
  no_result?: number;
  points?: number;
  pts?: number;
  nrr?: number | string;
  net_run_rate?: number | string;
  position?: number;
}

export function PointsTable({ pointsTable, seriesName }: PointsTableProps) {
  if (!pointsTable) {
    return (
      <div className="card p-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-surface-400 mb-3">
          Points Table
        </h3>
        <p className="text-sm text-surface-500">
          Points table will be updated as matches complete.
        </p>
      </div>
    );
  }

  // Extract teams array from various possible formats
  let teams: TeamStanding[] = [];
  if (Array.isArray(pointsTable)) {
    teams = pointsTable;
  } else if (pointsTable.teams && Array.isArray(pointsTable.teams)) {
    teams = pointsTable.teams as TeamStanding[];
  } else if (pointsTable.standings && Array.isArray(pointsTable.standings)) {
    teams = pointsTable.standings as TeamStanding[];
  }

  if (teams.length === 0) {
    return (
      <div className="card p-5">
        <h3 className="text-xs font-bold uppercase tracking-wider text-surface-400 mb-3">
          Points Table
        </h3>
        <p className="text-sm text-surface-500">
          No standings data available yet.
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      <div className="px-4 py-3 bg-surface-800/60 border-b border-surface-700/30">
        <h3 className="text-sm font-semibold text-surface-100">
          {seriesName} — Points Table
        </h3>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-surface-500 border-b border-surface-700/30 bg-surface-800/30">
              <th className="text-left px-4 py-2.5 font-medium w-8">#</th>
              <th className="text-left px-2 py-2.5 font-medium">Team</th>
              <th className="text-center px-2 py-2.5 font-medium">P</th>
              <th className="text-center px-2 py-2.5 font-medium">W</th>
              <th className="text-center px-2 py-2.5 font-medium">L</th>
              <th className="text-center px-2 py-2.5 font-medium">T</th>
              <th className="text-center px-2 py-2.5 font-medium">NR</th>
              <th className="text-center px-2 py-2.5 font-medium text-brand-400">Pts</th>
              <th className="text-right px-4 py-2.5 font-medium">NRR</th>
            </tr>
          </thead>
          <tbody>
            {teams.map((team, i) => {
              const name = team.name || team.team || `Team ${i + 1}`;
              const played = team.played ?? team.p ?? 0;
              const won = team.won ?? team.w ?? 0;
              const lost = team.lost ?? team.l ?? 0;
              const tied = team.tied ?? team.t ?? 0;
              const nr = team.nr ?? team.no_result ?? 0;
              const points = team.points ?? team.pts ?? 0;
              const nrr = team.nrr ?? team.net_run_rate ?? "0.000";
              const pos = team.position ?? i + 1;

              // Top 4 qualify (standard for most leagues)
              const isQualified = pos <= 4;
              const nrrStr = typeof nrr === "number" ? nrr.toFixed(3) : String(nrr);
              const isPositiveNRR = parseFloat(String(nrr)) > 0;

              return (
                <tr
                  key={i}
                  className={`border-b border-surface-700/10 hover:bg-surface-800/30 transition-colors ${
                    isQualified ? "bg-brand-500/3" : ""
                  }`}
                >
                  <td className="px-4 py-2.5 text-surface-500 font-medium">
                    {pos}
                  </td>
                  <td className="px-2 py-2.5 text-surface-200 font-medium">
                    {name}
                  </td>
                  <td className="text-center px-2 py-2.5 text-surface-400">
                    {played}
                  </td>
                  <td className="text-center px-2 py-2.5 text-green-400 font-medium">
                    {won}
                  </td>
                  <td className="text-center px-2 py-2.5 text-red-400/70">
                    {lost}
                  </td>
                  <td className="text-center px-2 py-2.5 text-surface-500">
                    {tied}
                  </td>
                  <td className="text-center px-2 py-2.5 text-surface-500">
                    {nr}
                  </td>
                  <td className="text-center px-2 py-2.5 text-brand-400 font-bold">
                    {points}
                  </td>
                  <td className={`text-right px-4 py-2.5 font-mono text-[11px] ${
                    isPositiveNRR ? "text-green-400" : "text-red-400/70"
                  }`}>
                    {isPositiveNRR ? "+" : ""}{nrrStr}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Qualification line indicator */}
      <div className="px-4 py-2 text-[10px] text-surface-500 border-t border-surface-700/20">
        <span className="inline-block w-2 h-2 bg-brand-500/20 rounded mr-1" />
        Top 4 qualify for playoffs
      </div>
    </div>
  );
}
