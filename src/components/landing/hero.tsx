import { CreatorsPanel } from "./creators-panel";
import { CtaLink } from "./cta-link";
import { TIMING, headlineEnter, textEnter } from "./hero-motion";

/*
 * Left-aligned hero. The text column shares its left edge with every
 * section heading below it (the 1120px container), and the creators panel
 * sits to the right. Under 1024px the panel stacks below the text.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-x-clip px-6 pt-16 sm:pt-24">
      <div className="mx-auto grid max-w-[1120px] items-center gap-14 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
        <div className="min-w-0">
          <p
            className="cs-enter inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] py-1.5 pr-3.5 pl-2.5 text-[13px] leading-[18px] font-medium text-cs-fg-chip"
            style={textEnter(TIMING.eyebrow)}
          >
            <span aria-hidden="true" className="size-1.5 rounded-full bg-cs-ember" />
            The job board for content people
          </p>

          <h1 id="hero-title" className="mt-6 text-[clamp(40px,4.5vw,64px)] leading-[1.04] font-semibold tracking-[-0.04em] text-balance">
            <span className="cs-enter block" style={headlineEnter(TIMING.headline1)}>
              Hire top talent for your{" "}
            </span>
            {/* fit-content so the gradient spans the words and reaches full violet */}
            <span
              className="cs-enter block w-fit bg-[linear-gradient(90deg,#f0eebd_0%,#f17945_42%,#9461ff_100%)] bg-clip-text pb-[0.06em] text-transparent"
              style={headlineEnter(TIMING.headline2)}
            >
              content creation
            </span>
          </h1>

          <p className="cs-enter mt-5 max-w-[500px] text-lg leading-[1.6] text-pretty text-cs-fg-muted" style={textEnter(TIMING.subhead)}>
            Post a role once and reach video editors, scriptwriters and social media managers looking for their next project.
          </p>

          <div className="cs-enter mt-8 flex flex-wrap gap-3" style={textEnter(TIMING.ctas)}>
            <CtaLink href="/create">Post a job</CtaLink>
            <CtaLink href="/jobs" variant="ghost" arrow className="px-[22px]">
              Browse open roles
            </CtaLink>
          </div>

          <p className="cs-enter mt-4 text-[13px] leading-[18px] text-cs-fg-subtle" style={textEnter(TIMING.note)}>
            Free to post. Paid plans are coming soon.
          </p>
        </div>

        <CreatorsPanel />
      </div>
    </section>
  );
}
