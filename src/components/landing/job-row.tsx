import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import type { LatestJob } from "@/lib/queries/jobs";
import {
  formatExperience,
  formatSalary,
  isNewListing,
  jobTypeLabel,
  orgInitials,
  postedLabel,
  type OrgTint,
} from "@/lib/job-format";

const MAX_SKILLS = 3;

const TINT_CLASSES: Record<OrgTint, string> = {
  violet: "bg-cs-accent/16 text-cs-accent-soft",
  ember: "bg-cs-ember/16 text-[#f7a27e]",
  sand: "bg-cs-sand/12 text-[#ede9b5]",
};

const chip = "inline-flex h-[26px] items-center rounded-full px-2.5 text-xs font-medium";

export function JobRow({ job, now, tint }: { job: LatestJob; now: number; tint: OrgTint }) {
  const salary = formatSalary(job.Salary, job.currency);
  const experience = formatExperience(job.experience);
  const skills = job.requiredSkills.slice(0, MAX_SKILLS);
  const moreSkills = job.requiredSkills.length - skills.length;

  return (
    <Link
      href="/jobs"
      className={cn(
        "group flex items-start gap-3 rounded-2xl border border-[rgba(169,160,250,0.12)] bg-cs-surface p-4 sm:gap-4 sm:px-6 sm:py-5",
        // The press scale is tiny because the row is large.
        "cs-pressable hover:border-cs-accent/40 hover:bg-cs-surface-hover active:scale-[0.995]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-accent",
      )}
    >
      {job.orgLogo ? (
        <Image src={job.orgLogo} alt="" width={48} height={48} className="size-10 shrink-0 rounded-[10px] object-cover sm:size-12 sm:rounded-xl" />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-[10px] text-[13px] font-bold tracking-[0.02em] sm:size-12 sm:rounded-xl sm:text-[15px]",
            TINT_CLASSES[tint],
          )}
        >
          {orgInitials(job.orgName)}
        </span>
      )}

      <span className="block min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <span className="flex flex-wrap items-center gap-2">
            <span className="text-[17px] leading-6 font-semibold tracking-[-0.01em]">{job.title}</span>
            {isNewListing(job.createdAt, now) && (
              <span className="inline-flex h-5 items-center rounded-full bg-cs-accent/16 px-2 text-[11px] font-semibold tracking-[0.04em] text-cs-accent-soft uppercase">
                New
              </span>
            )}
          </span>
          {salary && <span className="hidden text-[15px] leading-6 font-semibold tabular-nums sm:inline">{salary}</span>}
        </span>

        <span className="mt-1 block text-sm leading-5 text-cs-fg-subtle">
          {job.orgName} · {postedLabel(job.createdAt, now)}
        </span>

        <span className="mt-3.5 flex flex-wrap items-center gap-2">
          {/* On phones the title row has no room for the salary, so it leads the chips instead. */}
          {salary && <span className={cn(chip, "border border-white/8 bg-white/4 font-semibold text-cs-fg tabular-nums sm:hidden")}>{salary}</span>}
          <span className={cn(chip, "border border-white/8 bg-white/4 text-cs-fg-chip")}>{jobTypeLabel(job.type)}</span>
          {experience && <span className={cn(chip, "border border-white/8 bg-white/4 text-cs-fg-chip")}>{experience}</span>}
          {skills.length > 0 && <span aria-hidden="true" className="mx-0.5 hidden h-4 w-px bg-white/12 sm:block" />}
          {skills.map((skill) => (
            <span key={skill} className={cn(chip, "bg-cs-accent/12 text-cs-accent-soft")}>
              {skill}
            </span>
          ))}
          {moreSkills > 0 && <span className="px-1 text-xs font-medium text-cs-fg-subtle">+{moreSkills} more</span>}
        </span>
      </span>

      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="hidden shrink-0 self-center text-cs-fg-subtle sm:block transition-[transform,color] duration-160 ease-out-strong group-hover:translate-x-0.5 group-hover:text-cs-fg"
      >
        <path d="M9 6l6 6-6 6" />
      </svg>
    </Link>
  );
}
