import { getTeamBrand } from "@/lib/teams";
import { clsx } from "clsx";

interface TeamLogoProps {
  name: string;
  size?: "sm" | "md" | "lg";
  showName?: boolean;
}

const SIZES = {
  sm: "w-6 h-6 text-xs",
  md: "w-8 h-8 text-sm",
  lg: "w-10 h-10 text-base",
};

export function TeamLogo({ name, size = "md", showName = false }: TeamLogoProps) {
  const brand = getTeamBrand(name);

  return (
    <div className="flex items-center gap-2">
      <div
        className={clsx(
          "rounded-full flex items-center justify-center flex-shrink-0",
          SIZES[size],
          brand.color,
          "bg-opacity-20"
        )}
        title={name}
      >
        <span className={SIZES[size].split(" ")[2]}>
          {brand.emoji}
        </span>
      </div>
      {showName && (
        <span className={clsx("font-medium truncate", brand.textColor, {
          "text-xs": size === "sm",
          "text-sm": size === "md",
          "text-base": size === "lg",
        })}>
          {brand.shortCode}
        </span>
      )}
    </div>
  );
}
