import Link from "next/link";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-surface-800/60 bg-surface-950/60">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Brand */}
          <div className="text-center sm:text-left">
            <p className="text-sm font-semibold">
              <span className="text-brand-400">Sporty</span>
              <span className="text-surface-300">Tadka</span>
            </p>
            <p className="mt-1 text-xs text-surface-500">
              AI-powered cricket stories & live scores
            </p>
          </div>

          {/* Links */}
          <div className="flex items-center gap-4 text-xs text-surface-500">
            <Link href="/" className="hover:text-surface-300 transition-colors">
              Home
            </Link>
            <Link href="/match" className="hover:text-surface-300 transition-colors">
              Matches
            </Link>
            <Link href="/team" className="hover:text-surface-300 transition-colors">
              Teams
            </Link>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-surface-800/40 text-center">
          <p className="text-[11px] text-surface-600">
            © {new Date().getFullYear()} SportyTadka. Powered by AI. Cricket data via CricAPI.
          </p>
        </div>
      </div>
    </footer>
  );
}
