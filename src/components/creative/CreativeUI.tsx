import React from "react";
import { cn } from "@/lib/utils";
import { Play, Sparkles } from "lucide-react";

export function CreativeContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("container mx-auto px-4 sm:px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

export function CreativeCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-[var(--cm-border)] bg-[var(--cm-surface-glass)] backdrop-blur-md p-6 shadow-[var(--cm-shadow-card)] transition-colors",
        className
      )}
    >
      {children}
    </div>
  );
}

export function CreativeSectionHeading({
  badge,
  title,
  subtitle,
  className,
}: {
  badge?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn("space-y-3", className)}>
      {badge && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--cm-border)] bg-[var(--cm-bg-secondary)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--cm-accent-cyan)]">
          <Sparkles className="h-3.5 w-3.5 text-[var(--cm-accent-purple)]" aria-hidden="true" />
          {badge}
        </span>
      )}
      <h2 className="cm-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[var(--cm-text)]">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-2xl text-sm sm:text-base text-[var(--cm-text-secondary)] leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}

export function CreativeBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Subtle studio grid */}
      <div
        className="absolute inset-0 opacity-35 dark:opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(34, 211, 238, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(168, 85, 247, 0.08) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />
      {/* Soft cinematic cyan & purple glows */}
      <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#22D3EE]/12 dark:bg-[#22D3EE]/14 blur-[130px]" />
      <div className="absolute top-1/3 -right-24 h-[26rem] w-[26rem] rounded-full bg-[#A855F7]/12 dark:bg-[#A855F7]/16 blur-[140px]" />
      <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-[#22D3EE]/10 dark:bg-[#22D3EE]/12 blur-[120px]" />
    </div>
  );
}

const WAVE_HEIGHTS = [35, 65, 90, 50, 80, 100, 60, 85, 45, 75, 55, 40];

export function CreativeWaveform({
  className,
  bars = 12,
}: {
  className?: string;
  bars?: number;
}) {
  const slice = WAVE_HEIGHTS.slice(0, Math.min(bars, WAVE_HEIGHTS.length));

  return (
    <div
      aria-hidden="true"
      className={cn("flex items-end gap-1 h-7", className)}
    >
      {slice.map((height, idx) => (
        <span
          key={idx}
          className="cm-wave-bar w-1 rounded-full bg-gradient-to-t from-[var(--cm-accent-purple)] to-[var(--cm-accent-cyan)]"
          style={{
            height: `${height}%`,
            animationDelay: `${idx * 0.09}s`,
          }}
        />
      ))}
    </div>
  );
}

export function CreativeTimeline({
  title,
  status,
  className,
}: {
  title: string;
  status: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "rounded-2xl border border-[var(--cm-border)] bg-[#050B19] text-[#F8FAFC] p-4 shadow-xl space-y-3",
        className
      )}
    >
      <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
        <span className="inline-flex items-center gap-1.5 text-[#22D3EE] truncate">
          <Play className="h-3 w-3 shrink-0 fill-current" />
          <span className="truncate">{title}</span>
        </span>
        <span className="shrink-0 rounded-full border border-[#22D3EE]/40 bg-[#22D3EE]/10 px-2 py-0.5 text-[10px] font-bold text-[#22D3EE]">
          {status}
        </span>
      </div>

      {/* Ruler ticks */}
      <div className="flex items-center justify-between text-[9px] font-mono text-[#94A3B8] border-b border-[#24344D] pb-1">
        <span>00:00</span>
        <span>00:10</span>
        <span>00:20</span>
        <span>00:30</span>
        <span>00:40</span>
      </div>

      {/* Video & Audio Tracks */}
      <div className="space-y-2 relative">
        <div className="flex items-center gap-2">
          <span className="w-6 text-[10px] font-mono text-[#94A3B8]">V2</span>
          <div className="h-4 w-1/4 rounded bg-[#A855F7]/25 border border-[#A855F7]/50" />
          <div className="h-4 w-2/5 rounded bg-[#C4B5FD]/25 border border-[#C4B5FD]/50" />
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 text-[10px] font-mono text-[#94A3B8]">V1</span>
          <div className="h-5 w-1/3 rounded bg-[#22D3EE]/30 border border-[#22D3EE]/60" />
          <div className="h-5 w-1/2 rounded bg-[#A855F7]/35 border border-[#A855F7]/60" />
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 text-[10px] font-mono text-[#94A3B8]">A1</span>
          <div className="h-4 flex-1 rounded bg-gradient-to-r from-[#22D3EE]/25 via-[#A855F7]/30 to-[#22D3EE]/25 border border-[#22D3EE]/40 flex items-center px-2">
            <CreativeWaveform className="h-2.5 w-full justify-between" bars={12} />
          </div>
        </div>
      </div>
    </div>
  );
}
