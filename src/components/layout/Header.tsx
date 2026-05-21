"use client";

import Link from "next/link";
import { useState } from "react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/match", label: "Scores" },
  { href: "/series", label: "Leagues" },
  { href: "/team", label: "Teams" },
] as const;

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-header">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 group"
        >
          <span className="text-lg font-bold tracking-tight">
            <span className="text-gradient">Sporty</span>
            <span className="text-surface-100">Tadka</span>
          </span>
          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-brand-500/15 text-brand-400 border border-brand-500/20 group-hover:bg-brand-500/25 transition-colors">
            BETA
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-0.5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-3.5 py-2 text-sm font-medium text-surface-400 rounded-lg transition-all duration-200 hover:text-surface-100 hover:bg-white/[0.04]"
            >
              {link.label}
            </Link>
          ))}

          {/* Search */}
          <Link
            href="/search"
            className="ml-2 p-2.5 text-surface-400 hover:text-surface-100 rounded-lg hover:bg-white/[0.04] transition-all duration-200"
            aria-label="Search"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
          </Link>
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2 text-surface-300 hover:text-surface-100 transition-colors"
          aria-label="Toggle menu"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {mobileOpen ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu — glass panel */}
      {mobileOpen && (
        <nav className="md:hidden glass-header border-t border-white/[0.04] animate-slide-down">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-5 py-3.5 text-sm font-medium text-surface-300 border-b border-white/[0.03] hover:text-surface-100 hover:bg-white/[0.03] transition-all"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/search"
            onClick={() => setMobileOpen(false)}
            className="block px-5 py-3.5 text-sm font-medium text-surface-300 hover:text-surface-100 hover:bg-white/[0.03] transition-all"
          >
            🔍 Search
          </Link>
        </nav>
      )}
    </header>
  );
}
