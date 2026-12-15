import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CtaLinkProps = Omit<ComponentProps<typeof Link>, "children"> & {
  variant?: "primary" | "ghost";
  size?: "md" | "sm";
  /** Trailing arrow that nudges forward on hover. */
  arrow?: boolean;
  children: ReactNode;
};

const VARIANTS = {
  primary: "bg-cs-fg text-cs-canvas hover:bg-white",
  ghost: "border border-white/14 text-cs-fg hover:border-white/28 hover:bg-white/5",
};

const SIZES = {
  md: "h-12 px-6 text-[15px]",
  sm: "h-11 px-[18px] text-sm",
};

/**
 * Pill link used for the landing's calls to action.
 * Press scales to 0.97 so the click feels heard; hover only exists on
 * devices that can hover (Tailwind v4 gates `hover:` behind the media query).
 */
export function CtaLink({ variant = "primary", size = "md", arrow = false, className, children, ...props }: CtaLinkProps) {
  return (
    <Link
      {...props}
      className={cn(
        "group inline-flex items-center gap-2 rounded-full font-semibold whitespace-nowrap",
        "cs-pressable active:scale-[0.97]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-accent",
        VARIANTS[variant],
        SIZES[size],
        className,
      )}
    >
      <span>{children}</span>
      {arrow && (
        <svg
          aria-hidden="true"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform duration-160 ease-out-strong group-hover:translate-x-0.5"
        >
          <path d="M5 12h14M13 6l6 6-6 6" />
        </svg>
      )}
    </Link>
  );
}
