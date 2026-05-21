/**
 * Scorecard component — renders batting and bowling tables
 * from CricAPI score data.
 * 
 * CricAPI returns scorecard as an array of innings objects:
 * [{ inning: "India Inning 1", r: 187, w: 5, o: 20, ... }]
 * 
 * When we have detailed scorecard data (from match_scorecard endpoint),
 * it includes batting[] and bowling[] arrays per innings.
 */

interface ScorecardProps {
  scorecard: any;
  team1Name: string;
  team2Name: string;
}

interface BatsmanData {
  batsman?: string;
  name?: string;
  r?: number;
  runs?: number;
  b?: number;
  balls?: number;
  "4s"?: number;
  fours?: number;
  "6s"?: number;
  sixes?: number;
  sr?: number | string;
  dismissal?: string;
  "dismissal-text"?: string;
}

interface BowlerData {
  bowler?: string;
  name?: string;
  o?: number | string;
  overs?: number | string;
  m?: number;
  maidens?: number;
  r?: number;
  runs?: number;
  w?: number;
  wickets?: number;
  eco?: number | string;
  economy?: number | string;
}

export function Scorecard({ scorecard, team1Name, team2Name }: ScorecardProps) {
  // Handle array format (most common from CricAPI)
  if (Array.isArray(scorecard)) {
    return (
      <div className="space-y-6">
        {scorecard.map((innings: any, i: number) => (
          <InningsCard key={i} innings={innings} index={i} />
        ))}
      </div>
    );
  }

  // Handle object format with innings key
  if (scorecard?.innings && Array.isArray(scorecard.innings)) {
    return (
      <div className="space-y-6">
        {scorecard.innings.map((innings: any, i: number) => (
          <InningsCard key={i} innings={innings} index={i} />
        ))}
      </div>
    );
  }

  // Fallback: display whatever we have nicely
  return (
    <div className="text-sm text-surface-400">
      <p>Detailed scorecard not available yet.</p>
    </div>
  );
}

function InningsCard({ innings, index }: { innings: any; index: number }) {
  const title = innings.inning || innings.team || `Innings ${index + 1}`;
  const runs = innings.r ?? innings.runs ?? innings.score ?? "–";
  const wickets = innings.w ?? innings.wickets ?? "–";
  const overs = innings.o ?? innings.overs ?? "–";
  const hasBatting = innings.batting && Array.isArray(innings.batting) && innings.batting.length > 0;
  const hasBowling = innings.bowling && Array.isArray(innings.bowling) && innings.bowling.length > 0;

  return (
    <div className="card overflow-hidden">
      {/* Innings header */}
      <div className="px-4 py-3 bg-surface-800/60 border-b border-surface-700/30 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-surface-100 truncate">
          {title}
        </h3>
        <span className="score-text text-sm text-surface-100 font-bold whitespace-nowrap ml-3">
          {runs}/{wickets} ({overs} ov)
        </span>
      </div>

      {/* Batting table */}
      {hasBatting ? (
        <BattingTable batsmen={innings.batting} />
      ) : (
        <div className="px-4 py-3 text-xs text-surface-500">
          Detailed batting card not available
        </div>
      )}

      {/* Extras */}
      {innings.extras !== undefined && (
        <div className="px-4 py-2 border-t border-surface-700/20 text-xs text-surface-400">
          <span className="font-medium text-surface-300">Extras: </span>
          {typeof innings.extras === "object"
            ? `${innings.extras.t || 0} (b ${innings.extras.b || 0}, lb ${innings.extras.lb || 0}, w ${innings.extras.w || 0}, nb ${innings.extras.nb || 0}, p ${innings.extras.p || 0})`
            : innings.extras}
        </div>
      )}

      {/* Bowling table */}
      {hasBowling && (
        <>
          <div className="px-4 py-2 border-t border-surface-700/30">
            <span className="text-[10px] font-bold uppercase tracking-wider text-surface-500">
              Bowling
            </span>
          </div>
          <BowlingTable bowlers={innings.bowling} />
        </>
      )}

      {/* Fall of wickets */}
      {innings.fow && Array.isArray(innings.fow) && innings.fow.length > 0 && (
        <div className="px-4 py-2 border-t border-surface-700/20">
          <span className="text-[10px] font-bold uppercase tracking-wider text-surface-500 block mb-1">
            Fall of Wickets
          </span>
          <p className="text-xs text-surface-400">
            {innings.fow.map((f: any, i: number) => (
              <span key={i}>
                {f.score || f.r || "?"}/{f.wkt || i + 1}
                {f.over ? ` (${f.over} ov)` : ""}
                {i < innings.fow.length - 1 ? ", " : ""}
              </span>
            ))}
          </p>
        </div>
      )}
    </div>
  );
}

function BattingTable({ batsmen }: { batsmen: BatsmanData[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="text-surface-500 border-b border-surface-700/20">
            <th className="text-left px-4 py-2 font-medium">Batter</th>
            <th className="text-right px-2 py-2 font-medium">R</th>
            <th className="text-right px-2 py-2 font-medium">B</th>
            <th className="text-right px-2 py-2 font-medium">4s</th>
            <th className="text-right px-2 py-2 font-medium">6s</th>
            <th className="text-right px-4 py-2 font-medium">SR</th>
          </tr>
        </thead>
        <tbody>
          {batsmen.map((b, i) => {
            const name = b.batsman || b.name || `Batter ${i + 1}`;
            const runs = b.r ?? b.runs ?? 0;
            const balls = b.b ?? b.balls ?? 0;
            const fours = b["4s"] ?? b.fours ?? 0;
            const sixes = b["6s"] ?? b.sixes ?? 0;
            const sr = b.sr || (balls > 0 ? ((runs / balls) * 100).toFixed(1) : "0.0");
            const dismissal = b.dismissal || b["dismissal-text"] || "";
            const isHighScore = Number(runs) >= 50;

            return (
              <tr
                key={i}
                className="border-b border-surface-700/10 hover:bg-surface-800/30 transition-colors"
              >
                <td className="px-4 py-2">
                  <span className={`text-surface-200 ${isHighScore ? "font-semibold" : ""}`}>
                    {name}
                    {isHighScore && Number(runs) >= 100 && " 💯"}
                    {isHighScore && Number(runs) < 100 && " ⭐"}
                  </span>
                  {dismissal && (
                    <span className="block text-[10px] text-surface-500 truncate max-w-[200px]">
                      {dismissal}
                    </span>
                  )}
                </td>
                <td className={`text-right px-2 py-2 ${isHighScore ? "text-brand-400 font-bold" : "text-surface-200"}`}>
                  {runs}
                </td>
                <td className="text-right px-2 py-2 text-surface-400">{balls}</td>
                <td className="text-right px-2 py-2 text-surface-400">{fours}</td>
                <td className="text-right px-2 py-2 text-surface-400">{sixes}</td>
                <td className="text-right px-4 py-2 text-surface-400">{sr}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function BowlingTable({ bowlers }: { bowlers: BowlerData[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr className="text-surface-500 border-b border-surface-700/20">
            <th className="text-left px-4 py-2 font-medium">Bowler</th>
            <th className="text-right px-2 py-2 font-medium">O</th>
            <th className="text-right px-2 py-2 font-medium">M</th>
            <th className="text-right px-2 py-2 font-medium">R</th>
            <th className="text-right px-2 py-2 font-medium">W</th>
            <th className="text-right px-4 py-2 font-medium">Eco</th>
          </tr>
        </thead>
        <tbody>
          {bowlers.map((b, i) => {
            const name = b.bowler || b.name || `Bowler ${i + 1}`;
            const overs = b.o ?? b.overs ?? 0;
            const maidens = b.m ?? b.maidens ?? 0;
            const runs = b.r ?? b.runs ?? 0;
            const wickets = b.w ?? b.wickets ?? 0;
            const eco = b.eco || b.economy || (Number(overs) > 0 ? (Number(runs) / Number(overs)).toFixed(1) : "0.0");
            const isGoodSpell = Number(wickets) >= 3;

            return (
              <tr
                key={i}
                className="border-b border-surface-700/10 hover:bg-surface-800/30 transition-colors"
              >
                <td className="px-4 py-2">
                  <span className={`text-surface-200 ${isGoodSpell ? "font-semibold" : ""}`}>
                    {name}
                    {Number(wickets) >= 5 && " 🔥"}
                    {Number(wickets) >= 3 && Number(wickets) < 5 && " ⭐"}
                  </span>
                </td>
                <td className="text-right px-2 py-2 text-surface-400">{overs}</td>
                <td className="text-right px-2 py-2 text-surface-400">{maidens}</td>
                <td className="text-right px-2 py-2 text-surface-400">{runs}</td>
                <td className={`text-right px-2 py-2 ${isGoodSpell ? "text-accent font-bold" : "text-surface-200"}`}>
                  {wickets}
                </td>
                <td className="text-right px-4 py-2 text-surface-400">{eco}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
