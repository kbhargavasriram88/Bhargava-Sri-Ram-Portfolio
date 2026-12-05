"use client";

import React from "react";
import Link from "next/link";
import { ArrowDown, ArrowRight, Film, Play, Sparkles } from "lucide-react";
import type { CreativeContactConfig, CreativeShowreelConfig, CreativeToolItem } from "@/lib/creative/types";
import { pickLocalized } from "@/lib/i18n/creative";
import { useCreativeLanguage } from "./CreativeLanguageProvider";
import { CreativeContainer, CreativeTimeline, CreativeWaveform } from "./CreativeUI";

export function CreativeHero({
  showreel,
  tools,
  contact,
}: {
  showreel: CreativeShowreelConfig | null;
  tools: CreativeToolItem[];
  contact: CreativeContactConfig;
}) {
  const { lang, t } = useCreativeLanguage();
  const hasShowreel = Boolean(showreel?.enabled && showreel.videoUrl);
  const confirmedTools = tools.filter((tool) => tool.confirmed);

  return (
    <section
      id="hero"
      className="relative py-14 sm:py-20 lg:py-24 overflow-x-clip"
    >
      <CreativeContainer>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--cm-border)] bg-[var(--cm-surface)] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-[var(--cm-accent-cyan)] shadow-sm">
                <Film className="h-3.5 w-3.5 text-[var(--cm-accent-purple)]" aria-hidden="true" />
                <span>{t.hero.badge}</span>
              </span>

              {contact.availabilityConfirmed && contact.availabilityLabel && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                  {pickLocalized(contact.availabilityLabel, lang)}
                </span>
              )}
            </div>

            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] text-[var(--cm-accent-purple)]">
                {t.brand.name}
              </p>
              <h1 className="cm-heading text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-[var(--cm-text)] leading-[1.08]">
                {t.hero.headline}
              </h1>
              <p className="text-lg sm:text-xl font-bold text-[var(--cm-accent-cyan)]">
                {t.hero.supportingHeadline}
              </p>
              <p className="text-sm sm:text-base text-[var(--cm-text-secondary)] max-w-2xl leading-relaxed">
                {t.hero.description}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/video-editor/work"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#0E7490] to-[#7C3AED] dark:from-[#22D3EE] dark:to-[#A855F7] px-5 py-2.5 text-sm font-bold text-white dark:text-[#050B19] shadow-[var(--cm-shadow-glow)] hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)]"
              >
                <span>{t.hero.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/video-editor/request-editing"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--cm-border)] bg-[var(--cm-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--cm-text)] hover:border-[var(--cm-accent-cyan)] hover:bg-[var(--cm-hover-bg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)]"
              >
                <Sparkles className="h-4 w-4 text-[var(--cm-accent-purple)]" aria-hidden="true" />
                <span>{t.hero.secondaryCta}</span>
              </Link>

              {hasShowreel && (
                <Link
                  href="/video-editor#showreel"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--cm-border)] bg-[var(--cm-bg-secondary)] px-4 py-2.5 text-sm font-semibold text-[var(--cm-accent-cyan)] hover:border-[var(--cm-accent-cyan)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)]"
                >
                  <Play className="h-4 w-4 fill-current" aria-hidden="true" />
                  <span>{t.hero.showreelCta}</span>
                </Link>
              )}
            </div>

            {/* Verified Software Badges & Socials (only when confirmed) */}
            {(confirmedTools.length > 0 || contact.socialLinks.length > 0) && (
              <div className="pt-2 flex flex-wrap items-center gap-2">
                {confirmedTools.map((tool) => (
                  <span
                    key={tool.id}
                    className="rounded-full border border-[var(--cm-border)] bg-[var(--cm-surface)] px-3 py-1 text-xs font-medium text-[var(--cm-text-secondary)]"
                  >
                    {tool.name}
                  </span>
                ))}
                {contact.socialLinks.map((social) => (
                  <Link
                    key={social.href}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full border border-[var(--cm-border)] bg-[var(--cm-bg-secondary)] px-3 py-1 text-xs font-semibold text-[var(--cm-accent-cyan)] hover:underline"
                  >
                    {social.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Right Visual Composition */}
          <div className="lg:col-span-5 space-y-4">
            <CreativeTimeline
              title={t.hero.timelineTitle}
              status={t.hero.timelineStatus}
            />
            <div className="rounded-2xl border border-[var(--cm-border)] bg-[var(--cm-surface-glass)] backdrop-blur-md p-4 flex items-center justify-between gap-4 shadow-[var(--cm-shadow-card)]">
              <div className="min-w-0">
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--cm-accent-cyan)]">
                  {t.brand.shortName}
                </p>
                <p className="text-xs text-[var(--cm-text-secondary)] mt-0.5 truncate">
                  {t.brand.philosophy}
                </p>
              </div>
              <CreativeWaveform className="shrink-0" bars={10} />
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/video-editor#showreel"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--cm-text-secondary)] hover:text-[var(--cm-accent-cyan)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--cm-focus-ring)] rounded-full px-3 py-1"
          >
            <span>{t.hero.scrollHint}</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </CreativeContainer>
    </section>
  );
}
