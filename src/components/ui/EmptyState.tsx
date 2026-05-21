interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: "cricket" | "search" | "error";
}

export function EmptyState({
  title,
  description,
  icon = "cricket",
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className="text-4xl mb-4 opacity-40">
        {icon === "cricket" && "🏏"}
        {icon === "search" && "🔍"}
        {icon === "error" && "⚠️"}
      </div>
      <h3 className="text-lg font-semibold text-surface-300">{title}</h3>
      {description && (
        <p className="mt-2 text-sm text-surface-500 max-w-sm">{description}</p>
      )}
    </div>
  );
}
