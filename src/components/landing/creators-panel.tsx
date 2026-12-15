import Image from "next/image";
import { cn } from "@/lib/utils";
import { GLOW, PANEL, TIMING, enter, rowEnter } from "./hero-motion";

/*
 * Illustration for the hero: a slice of "creators open to work".
 * It's marketing art, not a live list, so it's hidden from assistive tech
 * and nothing in it is interactive.
 */

const FILTERS = [
  { label: "All", active: true },
  { label: "Video", active: false },
  { label: "Writing", active: false },
  { label: "Social", active: false },
];

const FEATURED = {
  name: "Ava Scott",
  role: "Scriptwriter",
  photo: "/landing/creators/ava.png",
  rate: "$60/hr",
  type: "Full-time",
  bio: "Long-form YouTube scripts for science and history channels. 3+ years, 120+ episodes.",
  samples: [
    { label: "Full episode", titleWidth: "70%" },
    { label: "Shorts", titleWidth: "55%" },
    { label: "Research", titleWidth: "80%" },
  ],
};

const TINTS = {
  ember: "bg-cs-ember/16 text-[#f7a27e]",
  sand: "bg-cs-sand/12 text-[#ede9b5]",
};

type Avatar = { kind: "photo"; src: string } | { kind: "initials"; text: string; tint: keyof typeof TINTS };
type Creator = { name: string; role: string; rate: string; type: string; avatar: Avatar };

const CREATORS: Creator[] = [
  { name: "Ethan Walker", role: "Video editor", avatar: { kind: "photo", src: "/landing/creators/ethan.png" }, rate: "$80/hr", type: "Full-time" },
  { name: "Nisha Rao", role: "Social media manager", avatar: { kind: "photo", src: "/landing/creators/nisha.png" }, rate: "$55/hr", type: "Part-time" },
  { name: "Marcus Lee", role: "Thumbnail designer", avatar: { kind: "initials", text: "ML", tint: "ember" }, rate: "$45/hr", type: "Contract" },
  { name: "Sofia Reyes", role: "Podcast producer", avatar: { kind: "initials", text: "SR", tint: "sand" }, rate: "$70/hr", type: "Part-time" },
];

function Rate({ rate, type, size }: { rate: string; type: string; size: "lg" | "md" }) {
  return (
    <div className="text-right">
      <div className={size === "lg" ? "text-[15px] leading-[22px] font-semibold tabular-nums" : "text-sm leading-5 font-semibold tabular-nums"}>
        {rate}
      </div>
      <div className="text-xs leading-[18px] text-cs-fg-subtle">{type}</div>
    </div>
  );
}

export function CreatorsPanel() {
  return (
    <div aria-hidden="true" className="relative select-none">
      {/* The hero's one glow: soft, behind the panel, no hard edges. */}
      <div
        className="cs-enter pointer-events-none absolute -inset-x-[120px] -inset-y-24 bg-[radial-gradient(closest-side,rgba(116,49,232,0.30),rgba(116,49,232,0))]"
        style={enter({ delay: TIMING.glow, duration: GLOW.duration })}
      />

      <div
        className="cs-enter relative overflow-hidden rounded-[20px] border border-white/8 bg-cs-surface shadow-[0_32px_64px_-24px_rgba(0,0,0,0.75)]"
        style={enter({ delay: TIMING.panel, duration: PANEL.duration, offsetY: PANEL.offsetY, scale: PANEL.scale })}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/6 py-3.5 pr-4 pl-5">
          <span className="text-sm leading-5 font-semibold whitespace-nowrap">Open to work</span>
          <span className="flex gap-1">
            {FILTERS.map((f) => (
              <span
                key={f.label}
                className={
                  f.active
                    ? "inline-flex h-6 items-center rounded-full bg-white/8 px-[9px] text-xs font-medium text-cs-fg"
                    : "inline-flex h-6 items-center rounded-full px-[9px] text-xs font-medium text-cs-fg-subtle"
                }
              >
                {f.label}
              </span>
            ))}
          </span>
        </div>

        {/* Featured creator, expanded */}
        <div className="cs-enter border-b border-white/6 bg-white/[0.025] px-5 pt-4 pb-[18px]" style={rowEnter(0)}>
          <div className="flex items-center gap-3">
            <Image src={FEATURED.photo} alt="" width={44} height={44} className="size-11 shrink-0 rounded-full object-cover" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-[15px] leading-[22px] font-semibold tracking-[-0.01em]">
                <span>{FEATURED.name}</span>
                <Image src="/templanding/mini_assets/verification.svg" alt="" width={14} height={14} className="size-3.5" />
              </div>
              <div className="text-[13px] leading-[18px] text-cs-fg-subtle">{FEATURED.role}</div>
            </div>
            <Rate rate={FEATURED.rate} type={FEATURED.type} size="lg" />
          </div>
          <p className="mt-3 text-[13px] leading-5 text-cs-fg-muted">{FEATURED.bio}</p>
          <div className="mt-3.5 flex gap-1.5">
            {FEATURED.samples.map((s) => (
              <div key={s.label} className="relative h-[72px] flex-1 overflow-hidden rounded-[10px] bg-cs-raised ring-1 ring-white/6 ring-inset">
                <div className="absolute inset-x-2.5 top-3 flex flex-col gap-1.5">
                  <span className="h-1 rounded-sm bg-cs-accent" style={{ width: s.titleWidth }} />
                  <span className="h-1 w-full rounded-sm bg-white/14" />
                  <span className="h-1 w-[60%] rounded-sm bg-white/14" />
                </div>
                <span className="absolute inset-x-2.5 bottom-2 truncate text-xs leading-4 font-medium text-cs-fg-subtle">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {CREATORS.map((c, i) => (
          <div key={c.name} className={cn("cs-enter flex items-center gap-3 px-5 py-3", i > 0 && "border-t border-white/6")} style={rowEnter(i + 1)}>
            {c.avatar.kind === "photo" ? (
              <Image src={c.avatar.src} alt="" width={36} height={36} className="size-9 shrink-0 rounded-full object-cover" />
            ) : (
              <span className={cn("flex size-9 shrink-0 items-center justify-center rounded-full text-[13px] font-semibold", TINTS[c.avatar.tint])}>
                {c.avatar.text}
              </span>
            )}
            <div className="min-w-0 flex-1">
              <div className="text-sm leading-5 font-semibold">{c.name}</div>
              <div className="truncate text-[13px] leading-[18px] text-cs-fg-subtle">{c.role}</div>
            </div>
            <Rate rate={c.rate} type={c.type} size="md" />
          </div>
        ))}
      </div>
    </div>
  );
}
