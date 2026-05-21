import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="text-6xl mb-4">🏏</div>
      <h1 className="text-hero font-bold font-display text-surface-200">
        Bowled!
      </h1>
      <p className="mt-3 text-surface-400 max-w-md">
        That page went for a duck. Looks like it doesn&apos;t exist or was
        retired from the squad.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center px-5 py-2.5 rounded-xl bg-brand-500/15 text-brand-400 font-medium text-sm border border-brand-500/30 hover:bg-brand-500/25 transition-colors"
      >
        ← Back to Home
      </Link>
    </div>
  );
}
