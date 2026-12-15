import Link from "next/link";
import { Suspense, cache } from "react";
import { tintForIndex } from "@/lib/job-format";
import { getLatestJobs } from "@/lib/queries/jobs";
import { CtaLink } from "./cta-link";
import { JobRow } from "./job-row";

/*
 * Proof the board is live: the three newest listings, straight from the
 * database. The page revalidates on a timer and whenever a job is posted
 * (see createJob), so this is static HTML for visitors.
 *
 * The database parts sit in their own Suspense boundaries. Without them the
 * async query suspends the root layout's boundary, and the whole page ships
 * as hidden streamed HTML behind "Loading...", which also breaks /#how links.
 */

const loadLatest = cache(() =>
  getLatestJobs(3).catch((error: unknown) => {
    // A database hiccup shouldn't take the landing page down with it.
    console.error("[landing] could not load latest jobs", error);
    return null;
  }),
);

async function SeeAllLink() {
  const result = await loadLatest();
  if (!result || result.total === 0) return null;
  return (
    <CtaLink href="/jobs" variant="ghost" size="sm" arrow>
      See all {result.total} {result.total === 1 ? "role" : "roles"}
    </CtaLink>
  );
}

async function LatestRoles() {
  const result = await loadLatest();

  if (!result || result.jobs.length === 0) {
    return (
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/8 bg-cs-surface px-6 py-5">
        <p className="text-[15px] leading-6 text-cs-fg-muted">
          {result ? "No open roles yet. Be the first studio to post one." : "Open roles are taking a moment to load."}
        </p>
        <CtaLink href={result ? "/create" : "/jobs"} variant="ghost" size="sm" arrow>
          {result ? "Post a job" : "Browse open roles"}
        </CtaLink>
      </div>
    );
  }

  return (
    <ul className="mt-8 flex flex-col gap-3">
      {result.jobs.map((job, i) => (
        <li key={job.id}>
          <JobRow job={job} now={result.fetchedAt} tint={tintForIndex(i)} />
        </li>
      ))}
    </ul>
  );
}

/** Same footprint as three job rows, so nothing below shifts when they arrive. */
function RowsPlaceholder() {
  return (
    <ul aria-hidden="true" className="mt-8 flex flex-col gap-3">
      {[0, 1, 2].map((i) => (
        <li key={i} className="h-[188px] rounded-2xl border border-[rgba(169,160,250,0.12)] bg-cs-surface sm:h-[130px]" />
      ))}
    </ul>
  );
}

export function OpenRoles() {
  return (
    <section aria-labelledby="open-roles-title" className="px-6 pt-24 sm:pt-28">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[13px] leading-[18px] font-semibold text-cs-accent">Open right now</p>
            <h2 id="open-roles-title" className="mt-3 text-[clamp(32px,3.6vw,44px)] leading-[1.1] font-semibold tracking-[-0.035em] text-balance">
              Roles studios are hiring for
            </h2>
            <p className="mt-3 text-lg leading-[1.6] text-cs-fg-muted">The latest listings from channels, studios and brands.</p>
          </div>
          <Suspense fallback={null}>
            <SeeAllLink />
          </Suspense>
        </div>

        <Suspense fallback={<RowsPlaceholder />}>
          <LatestRoles />
        </Suspense>

        <p className="mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl border border-dashed border-white/10 px-5 py-4 text-sm leading-5 text-cs-fg-muted">
          <span>
            <span className="font-semibold text-cs-fg">Looking for work?</span> Create a creator profile so studios can find you.
          </span>
          <Link
            href="/create-profile"
            className="group inline-flex items-center gap-1.5 rounded-sm font-semibold text-cs-accent-soft transition-colors duration-160 hover:text-cs-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-accent"
          >
            Create a profile
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-160 ease-out-strong group-hover:translate-x-0.5">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </Link>
        </p>
      </div>
    </section>
  );
}
