"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Code2,
  Cpu,
  Film,
  Globe,
  Layers,
  Play,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

type Lang = "en" | "te";

const SELECTION_COPY: Record<
  Lang,
  {
    brand: string;
    headline: string;
    supporting: string;
    question: string;
    philosophy: string;
    dev: {
      brand: string;
      title: string;
      description: string;
      cta: string;
      tags: string[];
    };
    creative: {
      brand: string;
      title: string;
      description: string;
      cta: string;
      tags: string[];
    };
  }
> = {
  en: {
    brand: "BHARGAV SRI RAM",
    headline: "Two Passions. One Vision.",
    supporting: "Building digital experiences. Creating visual stories.",
    question: "Which portfolio would you like to explore?",
    philosophy: "Learn • Build • Innovate • Create",
    dev: {
      brand: "Bhargav Tech 4.0",
      title: "Full-Stack Developer & AI/ML Enthusiast",
      description:
        "Explore my technical skills, software projects, AI/ML work and website development services.",
      cta: "Explore Developer Portfolio",
      tags: ["Next.js & React", "AI / ML", "Full-Stack Systems"],
    },
    creative: {
      brand: "Bhargav Sri Ram — Video Editor",
      title: "Video Editor & Creative Content Creator",
      description:
        "Explore my video editing projects, motion graphics, thumbnails, visual storytelling and creative services.",
      cta: "Explore Video Editor Portfolio",
      tags: ["Video Editing", "Motion Graphics", "Thumbnails & Design"],
    },
  },
  te: {
    brand: "భార్గవ్ శ్రీ రామ్",
    headline: "రెండు అభిరుచులు. ఒకే దృక్పథం.",
    supporting: "డిజిటల్ అనుభవాలను నిర్మించడం. దృశ్య కథలను సృష్టించడం.",
    question: "మీరు ఏ పోర్ట్‌ఫోలియోను చూడాలనుకుంటున్నారు?",
    philosophy: "నేర్చుకోండి • నిర్మించండి • ఆవిష్కరించండి • సృష్టించండి",
    dev: {
      brand: "భార్గవ్ టెక్ 4.0",
      title: "ఫుల్-స్టాక్ డెవలపర్ & AI/ML ఆసక్తిపరుడు",
      description:
        "నా సాంకేతిక నైపుణ్యాలు, సాఫ్ట్‌వేర్ ప్రాజెక్టులు, AI/ML పనులు మరియు వెబ్‌సైట్ డెవలప్‌మెంట్ సేవలను చూడండి.",
      cta: "డెవలపర్ పోర్ట్‌ఫోలియో చూడండి",
      tags: ["Next.js & React", "AI / ML", "ఫుల్-స్టాక్ సిస్టమ్స్"],
    },
    creative: {
      brand: "భార్గవ్ శ్రీ రామ్ — వీడియో ఎడిటర్",
      title: "వీడియో ఎడిటర్ & క్రియేటివ్ కంటెంట్ క్రియేటర్",
      description:
        "నా వీడియో ఎడిటింగ్ ప్రాజెక్టులు, మోషన్ గ్రాఫిక్స్, థంబ్‌నెయిల్స్, విజువల్ స్టోరీటెల్లింగ్ మరియు క్రియేటివ్ సేవలను చూడండి.",
      cta: "వీడియో ఎడిటర్ పోర్ట్‌ఫోలియో చూడండి",
      tags: ["వీడియో ఎడిటింగ్", "మోషన్ గ్రాఫిక్స్", "థంబ్‌నెయిల్స్ & డిజైన్"],
    },
  },
};

const LANG_EVENT = "creative-lang-change";

function subscribeLang(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

function getLangSnapshot(): Lang {
  try {
    const saved = localStorage.getItem("creative_lang");
    return saved === "te" ? "te" : "en";
  } catch {
    return "en";
  }
}

export function PortfolioSelectionView() {
  const lang = useSyncExternalStore<Lang>(subscribeLang, getLangSnapshot, () => "en");

  const toggleLanguage = (next: Lang) => {
    try {
      localStorage.setItem("creative_lang", next);
      window.dispatchEvent(new Event(LANG_EVENT));
    } catch {
      // Ignore storage errors
    }
  };

  const t = SELECTION_COPY[lang];

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-x-hidden bg-slate-50 text-slate-900 dark:bg-[#040914] dark:text-slate-50">
      {/* Subtle split ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div className="absolute -top-32 -left-32 h-[28rem] w-[28rem] rounded-full bg-emerald-500/15 blur-[130px] dark:bg-emerald-500/20" />
        <div className="absolute -bottom-32 -right-32 h-[28rem] w-[28rem] rounded-full bg-purple-500/15 blur-[130px] dark:bg-purple-600/20" />
        <div className="absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-cyan-400/10 blur-[120px] dark:bg-cyan-400/15" />
      </div>

      {/* Top Bar */}
      <header className="relative z-10 w-full border-b border-slate-200/70 dark:border-slate-800/70 bg-white/70 dark:bg-[#050B19]/70 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.webp"
              alt="Bhargav Sri Ram Logo"
              width={36}
              height={36}
              priority
              className="rounded-xl border border-emerald-500/30 object-cover shadow-sm"
            />
            <span className="text-xs sm:text-sm font-extrabold tracking-[0.18em] uppercase text-slate-900 dark:text-slate-100">
              {t.brand}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div
              role="group"
              aria-label="Language switch"
              className="inline-flex items-center rounded-full border border-slate-200 dark:border-slate-700 bg-slate-100/80 dark:bg-slate-900/80 p-0.5 text-xs font-semibold"
            >
              <button
                type="button"
                onClick={() => toggleLanguage("en")}
                aria-pressed={lang === "en"}
                className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                  lang === "en"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => toggleLanguage("te")}
                aria-pressed={lang === "te"}
                className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer ${
                  lang === "te"
                    ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                తెలుగు
              </button>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col justify-center container mx-auto px-4 sm:px-6 py-8 md:py-10">
        {/* Hero Intro */}
        <div className="mx-auto max-w-3xl text-center space-y-2.5 mb-8 md:mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-400">
            {t.brand}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            {t.headline}
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
            {t.supporting}
          </p>
          <p className="pt-1 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
            {t.question}
          </p>
        </div>

        {/* Split-Screen Portfolio Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-6xl mx-auto w-full items-stretch">
          {/* Card 1 — Developer Portfolio */}
          <Link
            href="/portfolio"
            aria-label={`${t.dev.brand} — ${t.dev.cta}`}
            className="group relative flex flex-col justify-between rounded-3xl border border-emerald-500/25 dark:border-emerald-500/30 bg-white/90 dark:bg-[#071510]/90 p-6 sm:p-8 shadow-lg shadow-emerald-950/5 dark:shadow-emerald-950/30 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 hover:border-emerald-500/60 hover:shadow-xl hover:shadow-emerald-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#040914] overflow-hidden"
          >
            {/* Subtle Tech Grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-40 dark:opacity-25"
              style={{
                backgroundImage:
                  "linear-gradient(to right, rgba(16,185,129,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.12) 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-emerald-500/15 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-70"
            />

            <div className="relative z-10 space-y-5">
              {/* Top Pill + Icons */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  <Terminal className="w-3.5 h-3.5" />
                  {t.dev.brand}
                </span>
                <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                  <Code2 className="w-4 h-4" />
                  <Cpu className="w-4 h-4" />
                  <Globe className="w-4 h-4" />
                </div>
              </div>

              {/* Code Editor Illustration */}
              <div
                aria-hidden="true"
                className="rounded-2xl border border-emerald-500/20 bg-slate-950 text-emerald-300 p-4 font-mono text-xs shadow-inner"
              >
                <div className="flex items-center gap-1.5 mb-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                  <span className="ml-2 text-[10px] text-slate-400">bhargav-tech.ts</span>
                </div>
                <div className="space-y-1 leading-relaxed text-[11px] sm:text-xs">
                  <p>
                    <span className="text-emerald-500">const</span>{" "}
                    <span className="text-teal-200">stack</span> = [
                    <span className="text-amber-300">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-amber-300">&quot;AI/ML&quot;</span>];
                  </p>
                  <p className="text-slate-400">
                    {"//"} Scalable web apps &amp; intelligent systems
                  </p>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-300 transition-colors">
                  {t.dev.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.dev.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {t.dev.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="relative z-10 mt-6 pt-5 border-t border-emerald-500/15 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-emerald-600 group-hover:bg-emerald-500 text-white px-5 py-2.5 text-sm font-bold shadow-md shadow-emerald-600/20 transition-colors">
                {t.dev.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </div>
          </Link>

          {/* Card 2 — Video Editor Portfolio */}
          <Link
            href="/video-editor"
            aria-label={`${t.creative.brand} — ${t.creative.cta}`}
            className="group relative flex flex-col justify-between rounded-3xl border border-purple-500/25 dark:border-cyan-400/25 bg-white/90 dark:bg-[#0B1426]/95 p-6 sm:p-8 shadow-lg shadow-purple-950/5 dark:shadow-purple-950/30 transition-all duration-300 motion-reduce:transition-none hover:-translate-y-1 hover:border-purple-500/60 dark:hover:border-cyan-400/60 hover:shadow-xl hover:shadow-purple-500/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#040914] overflow-hidden"
          >
            {/* Cinematic Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-gradient-to-br from-purple-500/20 to-cyan-400/20 blur-3xl transition-opacity duration-300 group-hover:opacity-100 opacity-75"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl"
            />

            <div className="relative z-10 space-y-5">
              {/* Top Pill + Icons */}
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-500/10 border border-purple-500/30 px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-700 dark:text-purple-300">
                  <Film className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400" />
                  {t.creative.brand}
                </span>
                <div className="flex items-center gap-2 text-purple-600 dark:text-cyan-400">
                  <Play className="w-4 h-4" />
                  <Wand2 className="w-4 h-4" />
                  <Layers className="w-4 h-4" />
                </div>
              </div>

              {/* Video Editing Timeline Illustration */}
              <div
                aria-hidden="true"
                className="rounded-2xl border border-purple-500/20 dark:border-cyan-500/20 bg-[#050B19] text-slate-200 p-4 shadow-inner space-y-2.5"
              >
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-400">
                  <span className="flex items-center gap-1.5 text-cyan-400">
                    <Sparkles className="w-3 h-3" /> TIMELINE_SEQ_01.PRPROJ
                  </span>
                  <span>00:24:12</span>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5">
                    <span className="w-6 text-[9px] font-mono text-slate-400">V1</span>
                    <div className="h-3.5 w-1/3 rounded bg-purple-500/70 border border-purple-300/40" />
                    <div className="h-3.5 w-1/2 rounded bg-cyan-500/70 border border-cyan-300/40" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-6 text-[9px] font-mono text-slate-400">A1</span>
                    <div className="h-3 w-full rounded bg-gradient-to-r from-cyan-500/40 via-purple-500/50 to-cyan-500/40 border border-cyan-400/30" />
                  </div>
                </div>
              </div>

              {/* Title & Description */}
              <div className="space-y-2">
                <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white group-hover:text-purple-600 dark:group-hover:text-cyan-300 transition-colors">
                  {t.creative.title}
                </h2>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {t.creative.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {t.creative.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-purple-500/10 dark:bg-cyan-500/10 px-2.5 py-1 text-xs font-medium text-purple-700 dark:text-cyan-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* CTA */}
            <div className="relative z-10 mt-6 pt-5 border-t border-purple-500/15 dark:border-cyan-500/15 flex items-center justify-between">
              <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-purple-600 to-cyan-600 group-hover:from-purple-500 group-hover:to-cyan-500 text-white px-5 py-2.5 text-sm font-bold shadow-md shadow-purple-600/20 transition-all">
                {t.creative.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
              </span>
            </div>
          </Link>
        </div>
      </main>

      {/* Footer Philosophy */}
      <footer className="relative z-10 w-full border-t border-slate-200/70 dark:border-slate-800/70 py-4 text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-slate-600 dark:text-slate-400">
          {t.philosophy}
        </p>
      </footer>
    </div>
  );
}
