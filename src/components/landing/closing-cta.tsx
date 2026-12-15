import { CtaLink } from "./cta-link";

/*
 * Closing call to action. Left-aligned like every other section heading,
 * buttons to the right on wide screens. The arc along the bottom is the
 * page's second (and last) glow; the hero's is the first.
 */
export function ClosingCta() {
  return (
    <section aria-labelledby="cta-title" className="px-6 pt-24 sm:pt-28">
      <div className="relative mx-auto flex max-w-[1120px] flex-wrap items-end justify-between gap-8 overflow-hidden rounded-3xl border border-white/7 bg-cs-surface px-6 pt-12 pb-14 sm:px-14 sm:pt-14 sm:pb-16">
        {/*
          An ellipse whose top edge peeks 40px above the card's bottom.
          Half size on phones, or the curve flattens into a straight line.
        */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[310px] left-1/2 -ml-[350px] h-[350px] w-[700px] rounded-[50%] border-t border-[rgba(201,191,255,0.35)] shadow-[0_-12px_40px_-8px_rgba(116,49,232,0.4)] sm:-bottom-[660px] sm:-ml-[700px] sm:h-[700px] sm:w-[1400px]"
        />
        <div className="relative min-w-0">
          <h2 id="cta-title" className="text-[clamp(30px,3.6vw,44px)] leading-[1.1] font-semibold tracking-[-0.035em] text-balance">
            Hiring for your channel?
          </h2>
          <p className="mt-3.5 max-w-[460px] text-lg leading-[1.6] text-pretty text-cs-fg-muted">
            Posting a role is free. Pro and Enterprise plans are coming soon.
          </p>
        </div>
        <div className="relative flex flex-wrap gap-3">
          <CtaLink href="/create">Post a job</CtaLink>
          <CtaLink href="/pricing" variant="ghost" className="px-[22px]">
            See pricing
          </CtaLink>
        </div>
      </div>
    </section>
  );
}
