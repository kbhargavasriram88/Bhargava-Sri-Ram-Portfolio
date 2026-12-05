"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeftRight, Film, Menu, Sparkles, X } from "lucide-react";
import { useCreativeLanguage } from "./CreativeLanguageProvider";
import { CreativeThemeToggle } from "./CreativeThemeToggle";
import { CreativeLanguageToggle } from "./CreativeLanguageToggle";
import { CreativeContainer } from "./CreativeUI";

export function CreativeNavbar() {
  const { t } = useCreativeLanguage();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: t.nav.home, href: "/video-editor", matchExact: true },
    { label: t.nav.about, href: "/video-editor#about", matchExact: false },
    { label: t.nav.work, href: "/video-editor/work", matchPrefix: "/video-editor/work" },
    { label: t.nav.skills, href: "/video-editor#skills", matchExact: false },
    { label: t.nav.services, href: "/video-editor/services", matchPrefix: "/video-editor/services" },
    { label: t.nav.pricing, href: "/video-editor/pricing", matchPrefix: "/video-editor/pricing" },
    { label: t.nav.contact, href: "/video-editor#contact", matchExact: false },
  ];

  const isActive = (item: (typeof navItems)[number]) => {
    if (item.matchExact) return pathname === item.href;
    if (item.matchPrefix) return pathname.startsWith(item.matchPrefix);
    return false;
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--cm-border)] bg-[var(--cm-surface-glass)] backdrop-blur-xl">
      <CreativeContainer>
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand */}
          <Link
            href="/video-editor"
            className="flex items-center gap-2.5 min-w-0 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)]"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#22D3EE]/20 to-[#A855F7]/25 border border-[var(--cm-border)] text-[var(--cm-accent-cyan)]">
              <Film className="h-4 w-4" aria-hidden="true" />
            </span>
            <span className="truncate text-sm sm:text-base font-bold tracking-tight text-[var(--cm-text)]">
              {t.brand.name}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            aria-label="Creative portfolio navigation"
            className="hidden xl:flex items-center gap-1"
          >
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)] ${
                    active
                      ? "text-[var(--cm-accent-cyan)] bg-[var(--cm-hover-bg)] font-semibold"
                      : "text-[var(--cm-text-secondary)] hover:text-[var(--cm-text)] hover:bg-[var(--cm-hover-bg)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Controls */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <CreativeLanguageToggle />
            <CreativeThemeToggle />
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cm-border)] bg-[var(--cm-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--cm-text)] hover:border-[var(--cm-accent-cyan)] hover:bg-[var(--cm-hover-bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)]"
            >
              <ArrowLeftRight className="h-3.5 w-3.5 text-[var(--cm-accent-cyan)]" aria-hidden="true" />
              <span>{t.nav.allPortfolios}</span>
            </Link>
            <Link
              href="/video-editor/client-portal/login"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[var(--cm-border)] bg-[var(--cm-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--cm-text)] hover:border-[var(--cm-accent-cyan)] hover:bg-[var(--cm-hover-bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)]"
            >
              <span>{t.nav.clientLogin}</span>
            </Link>
            <Link
              href="/video-editor/request-editing"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0E7490] to-[#7C3AED] dark:from-[#22D3EE] dark:to-[#A855F7] px-3.5 py-1.5 text-xs font-bold text-white dark:text-[#050B19] hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)]"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.nav.requestEditing}</span>
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-1.5 shrink-0">
            <CreativeLanguageToggle />
            <CreativeThemeToggle />
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenuLabel : t.nav.menuLabel}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--cm-border)] bg-[var(--cm-surface)] text-[var(--cm-text)] hover:border-[var(--cm-accent-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)] cursor-pointer"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </CreativeContainer>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--cm-border)] bg-[var(--cm-surface)] px-4 py-4 space-y-3">
          <nav aria-label="Mobile creative navigation" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = isActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-xl px-3 py-2 text-sm font-medium ${
                    active
                      ? "text-[var(--cm-accent-cyan)] bg-[var(--cm-hover-bg)] font-semibold"
                      : "text-[var(--cm-text-secondary)] hover:text-[var(--cm-text)]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/video-editor/thumbnails"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--cm-text-secondary)] hover:text-[var(--cm-text)]"
            >
              {t.nav.thumbnails}
            </Link>
            <Link
              href="/video-editor/graphics"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--cm-text-secondary)] hover:text-[var(--cm-text)]"
            >
              {t.nav.graphics}
            </Link>
          </nav>

          <div className="pt-2 border-t border-[var(--cm-border)] flex flex-col gap-2">
            <Link
              href="/video-editor/client-portal/login"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-[var(--cm-border)] bg-[var(--cm-surface)] px-3 py-1.5 text-xs font-semibold text-[var(--cm-text)] hover:border-[var(--cm-accent-cyan)] hover:bg-[var(--cm-hover-bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)]"
            >
              <span>{t.nav.clientLogin}</span>
            </Link>
            <Link
              href="/video-editor/request-editing"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#0E7490] to-[#7C3AED] dark:from-[#22D3EE] dark:to-[#A855F7] px-4 py-2 text-sm font-bold text-white dark:text-[#050B19]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              {t.nav.requestEditing}
            </Link>
            <Link
              href="/video-editor/client-portal/login"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--cm-border)] bg-[var(--cm-surface)] px-4 py-2 text-sm font-semibold text-[var(--cm-text)]"
            >
              {t.nav.clientLogin}
            </Link>
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--cm-border)] bg-[var(--cm-bg-secondary)] px-4 py-2 text-sm font-semibold text-[var(--cm-text)]"
            >
              <ArrowLeftRight className="h-4 w-4 text-[var(--cm-accent-cyan)]" aria-hidden="true" />
              {t.nav.allPortfolios}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
