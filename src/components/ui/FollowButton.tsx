"use client";

import { useFollowTeams } from "@/hooks";
import { clsx } from "clsx";

interface FollowButtonProps {
  teamSlug: string;
  teamName: string;
  size?: "sm" | "md";
}

export function FollowButton({ teamSlug, teamName, size = "sm" }: FollowButtonProps) {
  const { isFollowing, toggle, loaded } = useFollowTeams();

  if (!loaded) return null; // Avoid hydration mismatch

  const following = isFollowing(teamSlug);

  return (
    <button
      onClick={(e) => {
        e.preventDefault(); // Don't navigate if inside a link
        e.stopPropagation();
        toggle(teamSlug);
      }}
      className={clsx(
        "rounded-md font-medium transition-all",
        size === "sm" ? "px-3 py-1 text-xs" : "px-4 py-1.5 text-sm",
        following
          ? "bg-brand-500/20 text-brand-400 border border-brand-500/30 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30"
          : "bg-surface-700/40 text-surface-300 border border-surface-600/30 hover:bg-brand-500/10 hover:text-brand-400 hover:border-brand-500/30"
      )}
      title={following ? `Unfollow ${teamName}` : `Follow ${teamName}`}
    >
      {following ? "Following ✓" : "+ Follow"}
    </button>
  );
}
