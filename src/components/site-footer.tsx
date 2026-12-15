import { Host_Grotesk } from "next/font/google";
import Link from "next/link";
import { Logo } from "@/components/brand/logo";

// Only the oversized wordmark uses Host Grotesk, so it loads with the footer.
const hostGrotesk = Host_Grotesk({ subsets: ["latin"], weight: "variable", display: "swap" });

// Module scope on purpose: read once per server start, not on every render.
const YEAR = new Date().getFullYear();

const COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Browse jobs", href: "/jobs" },
      { label: "Post a job", href: "/create" },
      { label: "Create a profile", href: "/create-profile" },
      { label: "Pricing", href: "/pricing" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", href: "/signin" },
      { label: "Create an account", href: "/signup" },
    ],
  },
];

const focusRing = "rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-accent";

/** Site footer: only links that go somewhere real. */
export function SiteFooter() {
  return (
    <footer id="footer" className="w-full overflow-hidden bg-cs-canvas px-6 pt-24 font-inter text-cs-fg antialiased sm:pt-28">
      <div className="mx-auto max-w-[1120px]">
        <div className="flex flex-wrap justify-between gap-12">
          <div className="max-w-[300px]">
            <Link href="/" aria-label="Content Society, home" className={`group inline-flex text-cs-fg ${focusRing}`}>
              <Logo height={36} />
            </Link>
            <p className="mt-3.5 text-[15px] leading-[1.6] text-cs-fg-subtle">
              The job board for content people: editors, writers, designers and social media managers.
            </p>
          </div>

          <div className="flex flex-wrap gap-16">
            {COLUMNS.map((col) => (
              <nav key={col.title} aria-labelledby={`footer-${col.title.toLowerCase()}`}>
                <h2 id={`footer-${col.title.toLowerCase()}`} className="text-[13px] leading-[18px] font-semibold text-cs-fg-subtle">
                  {col.title}
                </h2>
                <ul className="mt-3.5 flex flex-col gap-3 text-[15px]">
                  {col.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className={`text-cs-fg-muted transition-colors duration-160 hover:text-cs-fg ${focusRing}`}>
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-14 border-t border-white/6 py-5 text-[13px] leading-[18px] text-cs-fg-subtle">© {YEAR} Content Society</div>
      </div>

      {/* Oversized wordmark, fading out at the bottom edge of the page. */}
      <p
        aria-hidden="true"
        className={`${hostGrotesk.className} mt-2 bg-[linear-gradient(180deg,rgba(143,124,252,0.22)_10%,rgba(143,124,252,0)_85%)] bg-clip-text text-center text-[clamp(44px,12.5vw,184px)] leading-none font-[650] tracking-[-0.05em] whitespace-nowrap text-transparent select-none`}
      >
        Content Society
      </p>
    </footer>
  );
}
