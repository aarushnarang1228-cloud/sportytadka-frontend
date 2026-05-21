import { ImageResponse } from "next/og";
import { NextRequest } from "next/server";

export const runtime = "edge";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);

  const team1 = searchParams.get("team1") || "Team 1";
  const team2 = searchParams.get("team2") || "Team 2";
  const score1 = searchParams.get("score1") || "";
  const score2 = searchParams.get("score2") || "";
  const result = searchParams.get("result") || "";
  const status = searchParams.get("status") || "upcoming";
  const format = searchParams.get("format") || "T20";
  const series = searchParams.get("series") || "";

  return new ImageResponse(
    (
      <div
        style={{
          width: "1200px",
          height: "630px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #0a0a0f 0%, #141420 50%, #0f0f1a 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Background grain effect */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.03,
            background: "repeating-linear-gradient(45deg, #fff 0px, transparent 2px, transparent 4px)",
          }}
        />

        {/* Top bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "1080px",
            marginBottom: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <span style={{ fontSize: "28px", fontWeight: 800, color: "#f59e0b" }}>
              Sporty
            </span>
            <span style={{ fontSize: "28px", fontWeight: 800, color: "#e5e5e5" }}>
              Tadka
            </span>
          </div>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            {status === "live" && (
              <span
                style={{
                  background: "#ef4444",
                  color: "white",
                  padding: "4px 12px",
                  borderRadius: "4px",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "1px",
                }}
              >
                LIVE
              </span>
            )}
            <span
              style={{
                background: "rgba(6, 182, 212, 0.15)",
                color: "#06b6d4",
                padding: "4px 12px",
                borderRadius: "4px",
                fontSize: "14px",
                fontWeight: 600,
              }}
            >
              {format}
            </span>
          </div>
        </div>

        {/* Series name */}
        {series && (
          <div
            style={{
              color: "#f59e0b",
              fontSize: "18px",
              fontWeight: 600,
              marginBottom: "16px",
              opacity: 0.8,
            }}
          >
            {series}
          </div>
        )}

        {/* Teams & Scores */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "60px",
            marginBottom: "24px",
          }}
        >
          {/* Team 1 */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "36px", fontWeight: 700, color: "#f5f5f5" }}>
              {team1}
            </span>
            {score1 && (
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 600,
                  color: status === "live" ? "#06b6d4" : "#d4d4d8",
                  fontFamily: "monospace",
                }}
              >
                {score1}
              </span>
            )}
          </div>

          {/* VS divider */}
          <span
            style={{
              fontSize: "24px",
              fontWeight: 800,
              color: "#525252",
              letterSpacing: "2px",
            }}
          >
            VS
          </span>

          {/* Team 2 */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "8px" }}>
            <span style={{ fontSize: "36px", fontWeight: 700, color: "#f5f5f5" }}>
              {team2}
            </span>
            {score2 && (
              <span
                style={{
                  fontSize: "28px",
                  fontWeight: 600,
                  color: status === "live" ? "#06b6d4" : "#d4d4d8",
                  fontFamily: "monospace",
                }}
              >
                {score2}
              </span>
            )}
          </div>
        </div>

        {/* Result */}
        {result && (
          <div
            style={{
              fontSize: "20px",
              color: "#a3a3a3",
              textAlign: "center",
              maxWidth: "800px",
              lineHeight: 1.4,
            }}
          >
            {result}
          </div>
        )}

        {/* Bottom branding */}
        <div
          style={{
            position: "absolute",
            bottom: "24px",
            fontSize: "14px",
            color: "#525252",
          }}
        >
          sportytadka.com — AI-Powered Cricket Stories
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
