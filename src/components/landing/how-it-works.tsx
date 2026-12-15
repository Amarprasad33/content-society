import type { ComponentType } from "react";
import { Reveal } from "./reveal";
import { ApplicationsArt, BrowseProfilesArt, PostRoleArt } from "./step-art";

/*
 * How it works: three steps from listing to hire, then a quiet row of what
 * the board covers. Replaces the old "Why us" bento and "Find and hire"
 * sections, which told the same story twice.
 */

const STEPS: { title: string; body: string; Art: ComponentType<{ card: number }> }[] = [
  {
    title: "Post a role",
    body: "Add the title, pay, experience and the skills you need. Your logo and a short brand bio appear on the listing.",
    Art: PostRoleArt,
  },
  {
    title: "Get applications",
    body: "Creators apply straight from your listing, each with a cover letter written for the role.",
    Art: ApplicationsArt,
  },
  {
    title: "Or browse profiles",
    body: "Prefer to reach out first? Browse creator profiles with their skills, experience and portfolio links.",
    Art: BrowseProfilesArt,
  },
];

const icon = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className: "mt-px shrink-0 text-cs-accent",
};

const FEATURES = [
  {
    title: "Search by skill",
    body: "Find roles or people by tool, craft or job type.",
    icon: (
      <svg {...icon}>
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
    ),
  },
  {
    title: "Social media, covered",
    body: "Managers and strategists for every platform you post on.",
    icon: (
      <svg {...icon}>
        <path d="M5 9h14M5 15h14M10 4L8 20M16 4l-2 16" />
      </svg>
    ),
  },
  {
    title: "The whole pipeline",
    body: "Writers, editors, designers, audio producers and the people who distribute the work.",
    icon: (
      <svg {...icon}>
        <path d="M12 3l9 5-9 5-9-5 9-5z" />
        <path d="M3 13l9 5 9-5" />
      </svg>
    ),
  },
];

export function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-24 px-6 pt-24 sm:pt-28">
      <div className="mx-auto max-w-[1120px]">
        <div className="max-w-[640px]">
          <p className="text-[13px] leading-[18px] font-semibold text-cs-accent">How it works</p>
          <h2 id="how-title" className="mt-3 text-[clamp(32px,3.6vw,44px)] leading-[1.1] font-semibold tracking-[-0.035em] text-balance">
            From listing to hire
          </h2>
          <p className="mt-3 text-lg leading-[1.6] text-pretty text-cs-fg-muted">
            Post what you need and let creators come to you, or go and find them yourself.
          </p>
        </div>

        <ol className="mt-10 grid gap-4 lg:grid-cols-3">
          {STEPS.map(({ title, body, Art }, i) => (
            <li key={title}>
              <Reveal className="flex h-full flex-col overflow-hidden rounded-[20px] border border-white/7 bg-cs-surface">
                <div aria-hidden="true" className="relative h-[220px] overflow-hidden border-b border-white/6 bg-[#0d0921]">
                  <Art card={i} />
                </div>
                <div className="px-6 pt-5 pb-6">
                  <p className="text-[13px] leading-[18px] font-semibold text-cs-accent tabular-nums">{String(i + 1).padStart(2, "0")}</p>
                  <h3 className="mt-2 text-xl leading-[1.3] font-semibold tracking-[-0.015em]">{title}</h3>
                  <p className="mt-2 text-[15px] leading-[1.6] text-cs-fg-muted">{body}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>

        <ul className="mt-10 grid gap-8 border-t border-white/6 pt-8 md:grid-cols-3">
          {FEATURES.map((f) => (
            <li key={f.title} className="flex gap-3.5">
              {f.icon}
              <div>
                <h3 className="text-[15px] leading-[22px] font-semibold">{f.title}</h3>
                <p className="mt-1 text-[15px] leading-[1.55] text-cs-fg-muted">{f.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
