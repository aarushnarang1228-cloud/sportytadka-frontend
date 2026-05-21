/**
 * AI Commentary — our differentiator.
 * 
 * When the API doesn't provide ball-by-ball data, we use AI-generated
 * commentary that's punchy and Gen-Z friendly. This is what Cricbuzz
 * can't replicate — they're locked into their human editorial model.
 * 
 * Displays AI commentary stored in match.ai_commentary (JSON array)
 * or generates a narrative view from the match summary + key moments.
 */

interface AICommentaryProps {
  summary: string | null;
  keyMoments: string[] | null;
  matchName: string;
  status: string;
}

export function AICommentary({
  summary,
  keyMoments,
  matchName,
  status,
}: AICommentaryProps) {
  const hasContent = summary || (keyMoments && keyMoments.length > 0);

  if (!hasContent) {
    if (status === "live") {
      return (
        <div className="card p-5">
          <div className="flex items-center gap-2 mb-3">
            <span className="live-dot" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-surface-400">
              AI Commentary
            </h3>
          </div>
          <div className="space-y-3">
            <div className="h-3 bg-surface-700/30 rounded animate-pulse w-full" />
            <div className="h-3 bg-surface-700/30 rounded animate-pulse w-4/5" />
            <div className="h-3 bg-surface-700/30 rounded animate-pulse w-3/5" />
          </div>
          <p className="text-xs text-surface-500 mt-4">
            AI commentary will appear as the match progresses...
          </p>
        </div>
      );
    }

    if (status === "upcoming") {
      return (
        <div className="card p-5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-surface-400 mb-3">
            Match Preview
          </h3>
          <p className="text-sm text-surface-400">
            AI-powered preview will be generated closer to match time.
          </p>
        </div>
      );
    }

    return null;
  }

  return (
    <div className="card overflow-hidden">
      {/* Header */}
      <div className="px-5 py-3 bg-gradient-to-r from-brand-500/10 to-transparent border-b border-surface-700/30">
        <div className="flex items-center gap-2">
          <span className="text-base">🤖</span>
          <h3 className="text-xs font-bold uppercase tracking-wider text-brand-400">
            AI Commentary
          </h3>
          <span className="text-[9px] px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-400 font-medium">
            POWERED BY AI
          </span>
        </div>
      </div>

      <div className="p-5 space-y-5">
        {/* Key moments — displayed as a timeline */}
        {keyMoments && keyMoments.length > 0 && (
          <div>
            <h4 className="text-xs font-semibold text-surface-300 uppercase tracking-wider mb-3">
              Key Moments
            </h4>
            <div className="space-y-0">
              {keyMoments.map((moment, i) => (
                <div key={i} className="flex gap-3 group">
                  {/* Timeline dot + line */}
                  <div className="flex flex-col items-center">
                    <div className="w-2 h-2 rounded-full bg-brand-400/60 group-hover:bg-brand-400 transition-colors mt-1.5 flex-shrink-0" />
                    {i < keyMoments.length - 1 && (
                      <div className="w-px h-full bg-surface-700/40 min-h-[20px]" />
                    )}
                  </div>
                  {/* Moment text */}
                  <p className="text-sm text-surface-300 pb-3 leading-relaxed">
                    {moment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Full summary */}
        {summary && (
          <div>
            <h4 className="text-xs font-semibold text-surface-300 uppercase tracking-wider mb-2">
              Match Story
            </h4>
            <div className="text-sm text-surface-300 leading-relaxed space-y-2">
              {summary.split("\n").filter(Boolean).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
