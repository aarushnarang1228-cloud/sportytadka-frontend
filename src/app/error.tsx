"use client";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="text-5xl mb-4">⚠️</div>
      <h1 className="text-2xl font-bold font-display text-surface-200">
        Something went wrong
      </h1>
      <p className="mt-3 text-sm text-surface-400 max-w-md">
        We dropped a catch there. The backend might be waking up (free tier
        cold starts can take 30-60 seconds).
      </p>
      <button
        onClick={reset}
        className="mt-6 inline-flex items-center px-5 py-2.5 rounded-xl bg-brand-500/15 text-brand-400 font-medium text-sm border border-brand-500/30 hover:bg-brand-500/25 transition-colors"
      >
        Try again
      </button>
    </div>
  );
}
