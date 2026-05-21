/**
 * Team branding — logos, colors, and short codes for major cricket teams.
 * 
 * Uses emoji flags for national teams and colored initials for franchises.
 * This avoids copyright issues with official logos while still looking polished.
 * Replace with actual logo URLs when you have proper licensing.
 */

export interface TeamBrand {
  emoji: string;
  color: string;     // Tailwind bg color
  textColor: string;  // Tailwind text color
  shortCode: string;
}

const TEAM_BRANDS: Record<string, TeamBrand> = {
  // --- IPL Franchises ---
  "chennai super kings": { emoji: "🦁", color: "bg-yellow-500", textColor: "text-yellow-500", shortCode: "CSK" },
  "mumbai indians": { emoji: "🔵", color: "bg-blue-600", textColor: "text-blue-500", shortCode: "MI" },
  "royal challengers bengaluru": { emoji: "🔴", color: "bg-red-600", textColor: "text-red-500", shortCode: "RCB" },
  "royal challengers bangalore": { emoji: "🔴", color: "bg-red-600", textColor: "text-red-500", shortCode: "RCB" },
  "kolkata knight riders": { emoji: "🟣", color: "bg-purple-700", textColor: "text-purple-400", shortCode: "KKR" },
  "delhi capitals": { emoji: "🔷", color: "bg-blue-500", textColor: "text-blue-400", shortCode: "DC" },
  "sunrisers hyderabad": { emoji: "🟠", color: "bg-orange-500", textColor: "text-orange-400", shortCode: "SRH" },
  "rajasthan royals": { emoji: "🩷", color: "bg-pink-500", textColor: "text-pink-400", shortCode: "RR" },
  "punjab kings": { emoji: "🔴", color: "bg-red-500", textColor: "text-red-400", shortCode: "PBKS" },
  "lucknow super giants": { emoji: "🩵", color: "bg-cyan-500", textColor: "text-cyan-400", shortCode: "LSG" },
  "gujarat titans": { emoji: "🔷", color: "bg-indigo-500", textColor: "text-indigo-400", shortCode: "GT" },

  // --- National Teams ---
  "india": { emoji: "🇮🇳", color: "bg-blue-700", textColor: "text-blue-400", shortCode: "IND" },
  "australia": { emoji: "🇦🇺", color: "bg-yellow-600", textColor: "text-yellow-400", shortCode: "AUS" },
  "england": { emoji: "🏴󠁧󠁢󠁥󠁮󠁧󠁿", color: "bg-blue-800", textColor: "text-blue-300", shortCode: "ENG" },
  "south africa": { emoji: "🇿🇦", color: "bg-green-600", textColor: "text-green-400", shortCode: "SA" },
  "new zealand": { emoji: "🇳🇿", color: "bg-gray-800", textColor: "text-gray-300", shortCode: "NZ" },
  "pakistan": { emoji: "🇵🇰", color: "bg-green-700", textColor: "text-green-400", shortCode: "PAK" },
  "sri lanka": { emoji: "🇱🇰", color: "bg-blue-900", textColor: "text-blue-300", shortCode: "SL" },
  "bangladesh": { emoji: "🇧🇩", color: "bg-green-500", textColor: "text-green-400", shortCode: "BAN" },
  "west indies": { emoji: "🏏", color: "bg-red-800", textColor: "text-red-400", shortCode: "WI" },
  "afghanistan": { emoji: "🇦🇫", color: "bg-blue-600", textColor: "text-blue-400", shortCode: "AFG" },
  "zimbabwe": { emoji: "🇿🇼", color: "bg-red-700", textColor: "text-red-400", shortCode: "ZIM" },
  "ireland": { emoji: "🇮🇪", color: "bg-green-600", textColor: "text-green-400", shortCode: "IRE" },
  "netherlands": { emoji: "🇳🇱", color: "bg-orange-600", textColor: "text-orange-400", shortCode: "NED" },
  "scotland": { emoji: "🏴󠁧󠁢󠁳󠁣󠁴󠁿", color: "bg-blue-700", textColor: "text-blue-400", shortCode: "SCO" },

  // --- Other T20 Leagues ---
  "sydney sixers": { emoji: "🟣", color: "bg-fuchsia-600", textColor: "text-fuchsia-400", shortCode: "SIX" },
  "melbourne stars": { emoji: "🌟", color: "bg-green-500", textColor: "text-green-400", shortCode: "STA" },
  "perth scorchers": { emoji: "🔥", color: "bg-orange-600", textColor: "text-orange-400", shortCode: "SCO" },
};

/**
 * Get team branding by name. Case-insensitive fuzzy match.
 */
export function getTeamBrand(teamName: string): TeamBrand {
  const lower = teamName.toLowerCase().trim();

  // Exact match
  if (TEAM_BRANDS[lower]) return TEAM_BRANDS[lower];

  // Partial match — check if team name contains a known key
  for (const [key, brand] of Object.entries(TEAM_BRANDS)) {
    if (lower.includes(key) || key.includes(lower)) return brand;
  }

  // Fallback — generate from initials
  const initials = teamName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 3);

  return {
    emoji: "🏏",
    color: "bg-surface-600",
    textColor: "text-surface-300",
    shortCode: initials || "???",
  };
}
