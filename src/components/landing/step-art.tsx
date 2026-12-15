import Image from "next/image";
import type { ReactNode } from "react";
import { APPLY, BROWSE, POST, cursorPath, pressAt, rise, typing } from "./how-it-works-motion";

/*
 * Faux-UI scenes for the How it works cards. Decorative only (the card copy
 * carries the meaning), so the band that holds them is aria-hidden.
 * Every scene is drawn on a 360px stage so it keeps its proportions when the
 * cards stack full-width on tablets.
 */

const panel = "rounded-xl border border-white/8 bg-[#151030] shadow-[0_12px_24px_-12px_rgba(0,0,0,0.6)]";
const field = "flex h-[34px] items-center rounded-lg border bg-[#0c0720] px-2.5";
const skillChip = "inline-flex h-6 items-center gap-[5px] rounded-full bg-cs-accent/12 px-[9px] text-xs font-medium text-cs-accent-soft";

function Stage({ children }: { children: ReactNode }) {
  return <div className="relative mx-auto h-full max-w-[360px]">{children}</div>;
}

function Chevron() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#8a84a8" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function Cross() {
  return (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

function ArrowUpRight({ size = 10 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={size > 12 ? 1.75 : 2.5} strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

/* 01 · Post a role: the listing form, a cursor heading for Publish. */
export function PostRoleArt({ card }: { card: number }) {
  return (
    <Stage>
      <div className={`cs-reveal absolute inset-x-5 top-[25px] p-3 ${panel}`} style={rise(card, POST.form)}>
        <div className="flex h-[26px] items-center justify-between">
          <span className="inline-flex items-center gap-[7px] text-[13px] font-semibold">
            <span className="size-1.5 rounded-full bg-cs-ember" />
            New listing
          </span>
          <span className="cs-press inline-flex h-[26px] items-center rounded-full bg-cs-fg px-3 text-xs font-semibold text-cs-canvas" style={pressAt(card)}>
            Publish
          </span>
        </div>
        <div className={`${field} mt-2.5 gap-2 border-cs-accent/50 shadow-[0_0_0_3px_rgba(143,124,252,0.14)]`}>
          <span className="text-xs text-cs-fg-subtle">Title</span>
          <span className="text-[13px] font-medium">YouTube Video Editor</span>
          <span className="-ml-1.5 h-[15px] w-[1.5px] bg-cs-accent" />
        </div>
        <div className="mt-2 flex gap-2">
          <div className={`${field} min-w-0 flex-1 justify-between border-white/8`}>
            <span className="text-[13px] text-cs-fg-chip">Full-time</span>
            <Chevron />
          </div>
          <div className={`${field} min-w-0 flex-1 justify-between border-white/8 pr-1.5`}>
            <span className="text-[13px] text-cs-fg-chip tabular-nums">$65,000</span>
            <span className="rounded-[5px] bg-white/6 px-1.5 py-[3px] text-[11px] font-semibold text-cs-fg-muted">USD</span>
          </div>
        </div>
        <div className="mt-2 flex gap-1.5">
          <span className={skillChip}>
            Premiere Pro
            <Cross />
          </span>
          <span className={skillChip}>
            After Effects
            <Cross />
          </span>
        </div>
      </div>
      {/* Pointer: its tip lands on Publish. */}
      <svg className="cs-cursor absolute top-[50px] right-[30px] z-[2]" style={cursorPath(card)} width="18" height="18" viewBox="0 0 24 24">
        <path d="M5 3l14 8-6 1.6L10 19z" fill="#f5f3ff" stroke="#0b051d" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    </Stage>
  );
}

const APPLICANTS = [
  { initials: "RS", className: "bg-[#2a2150] text-cs-accent-soft" },
  { initials: "MD", className: "bg-[#3a1e2a] text-[#f7a27e]" },
  { initials: "+4", className: "bg-[#1e1a36] text-cs-fg-muted" },
];

/* 02 · Get applications: a new application lands on top of the pile. */
export function ApplicationsArt({ card }: { card: number }) {
  return (
    <Stage>
      <div className="cs-reveal absolute inset-x-5 top-3.5 flex items-center justify-between" style={rise(card, APPLY.pill)}>
        <span className="inline-flex h-7 items-center gap-[7px] rounded-full border border-white/8 px-[11px] text-xs font-medium text-cs-fg-chip">
          <span className="size-1.5 rounded-full bg-cs-accent" />
          YouTube Video Editor
        </span>
        {/* Light overlap: enough to read as a stack without clipping the initials. */}
        <span className="flex items-center">
          {APPLICANTS.map((a, i) => (
            <span
              key={a.initials}
              className={`flex size-6 items-center justify-center rounded-full border-2 border-[#0d0921] text-[9px] font-bold ${a.className} ${i > 0 ? "-ml-1" : ""}`}
            >
              {a.initials}
            </span>
          ))}
        </span>
      </div>

      <div className="cs-reveal absolute inset-x-8 top-16 h-[150px] rounded-xl border border-white/6 bg-[#120e2a]" style={rise(card, APPLY.backCard)} />

      <div className={`cs-reveal absolute inset-x-5 top-[54px] p-3.5 ${panel}`} style={rise(card, APPLY.frontCard)}>
        <div className="flex items-center gap-2.5">
          <Image src="/landing/creators/ethan.png" alt="" width={36} height={36} className="size-9 shrink-0 rounded-full object-cover" />
          <span className="min-w-0 flex-1">
            <span className="block text-sm leading-5 font-semibold">Ethan Walker</span>
            <span className="block text-xs leading-4 text-cs-fg-subtle">Video editor · 5+ yrs</span>
          </span>
          <span className="text-xs text-cs-fg-subtle">2m ago</span>
        </div>
        <p className="mt-2.5 line-clamp-2 text-[13px] leading-[1.45] text-cs-fg-chip">
          “I&apos;ve cut 40+ long-form episodes for travel and science channels, and I&apos;m happy to do a paid test edit first.”
        </p>
        <div className="mt-2.5 flex gap-1.5">
          <span className="inline-flex h-6 items-center gap-[5px] rounded-full bg-white/5 px-[9px] text-xs font-medium text-cs-fg-chip">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#9c8cff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="5" y="3" width="14" height="18" rx="2" />
              <path d="M9 8h6M9 12h6" />
            </svg>
            Cover letter
          </span>
          <span className={`${skillChip} gap-1`}>
            Portfolio
            <ArrowUpRight />
          </span>
        </div>
      </div>
    </Stage>
  );
}

const QUERY = "social media manager";

/* 03 · Or browse profiles: a query types itself, a matching profile appears. */
export function BrowseProfilesArt({ card }: { card: number }) {
  return (
    <Stage>
      <div className="cs-reveal absolute inset-x-5 top-4 flex h-[34px] items-center gap-2 rounded-[10px] border border-white/10 bg-[#0c0720] px-3" style={rise(card, BROWSE.search)}>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8a84a8" strokeWidth="1.75" strokeLinecap="round">
          <circle cx="11" cy="11" r="7" />
          <path d="M20 20l-3.5-3.5" />
        </svg>
        <span className="min-w-0 flex-1">
          <span className="cs-type inline-block text-[13px] whitespace-nowrap" style={typing(card, QUERY)}>
            {QUERY}
          </span>
        </span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#8a84a8" strokeWidth="1.75" strokeLinecap="round">
          <path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12" />
          <circle cx="16" cy="6" r="2" />
          <circle cx="10" cy="12" r="2" />
          <circle cx="18" cy="18" r="2" />
        </svg>
      </div>

      <div className={`cs-reveal absolute inset-x-5 top-[62px] p-3 ${panel}`} style={rise(card, BROWSE.profile)}>
        <div className="flex items-center gap-2.5">
          <Image src="/landing/creators/nisha.png" alt="" width={36} height={36} className="size-9 shrink-0 rounded-full object-cover" />
          <span className="min-w-0 flex-1">
            <span className="flex items-center gap-[5px] text-sm leading-5 font-semibold">
              Nisha Rao
              <Image src="/templanding/mini_assets/verification.svg" alt="" width={13} height={13} className="size-[13px]" />
            </span>
            <span className="block text-xs leading-4 text-cs-fg-subtle">Social media manager · 4+ yrs</span>
          </span>
        </div>
        <div className="mt-2.5 flex gap-1.5">
          {["Instagram", "TikTok", "Analytics"].map((s) => (
            <span key={s} className={skillChip}>
              {s}
            </span>
          ))}
        </div>
        {/* Post thumbnails: one neutral surface, violet only on the glyph (same system as the hero panel). */}
        <div className="mt-2.5 flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="flex h-10 flex-1 items-center justify-center rounded-lg bg-cs-raised ring-1 ring-white/6 ring-inset">
              <svg width="12" height="12" viewBox="0 0 24 24">
                <path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="#9c8cff" />
              </svg>
            </span>
          ))}
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-cs-accent-soft">
            <ArrowUpRight size={14} />
          </span>
        </div>
      </div>
    </Stage>
  );
}
