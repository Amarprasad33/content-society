"use client";

import * as Popover from "@radix-ui/react-popover";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut, useSession } from "next-auth/react";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type PointerEvent, type ReactNode } from "react";
import { Logo } from "@/components/brand/logo";
import { cn } from "@/lib/utils";

/*
 * Site navigation.
 *
 * At the top of a page there's no bar at all: the logo, links and actions sit
 * on the page's 1120px grid, so the logo lines up with every heading below.
 * Once you scroll, the row tightens into a compact floating tray and the
 * wordmark folds into the mark. Under 768px the links move into a menu.
 *
 * On the landing page the hero already has a solid "Post a job", so the nav's
 * copy stays outlined until you scroll or leave the landing page.
 */

const LINKS = [
  { label: "Jobs", href: "/jobs", isCurrent: (path: string) => path.startsWith("/jobs") },
  { label: "How it works", href: "/#how", isCurrent: () => false },
  { label: "Pricing", href: "/pricing", isCurrent: (path: string) => path.startsWith("/pricing") },
];

const SCROLL_THRESHOLD = 24; // px of scroll before the tray tightens

// Scroll position and viewport size as external stores: no effects, no
// setState-on-mount, and the server render always matches "top of page".
const subscribeScroll = (onChange: () => void) => {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
};
const DESKTOP = "(min-width: 768px)";
const subscribeDesktop = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cs-accent";

export function SiteNav() {
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const user = session?.user;

  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > SCROLL_THRESHOLD, () => false);
  const isDesktop = useSyncExternalStore(subscribeDesktop, () => window.matchMedia(DESKTOP).matches, () => true);

  const [menuOpen, setMenuOpen] = useState(false);
  const open = menuOpen && !isDesktop; // the menu only exists on small screens
  const raised = scrolled || open;
  const ctaSolid = raised || pathname !== "/";

  const headerRef = useRef<HTMLElement>(null);
  const panelId = useId();

  // While the menu is open, a tap anywhere outside the nav closes it.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: globalThis.PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  // Hover pill that glides between links. Mouse only: on touch, "hover"
  // would stick after a tap.
  const [pill, setPill] = useState({ x: 0, width: 0, visible: false, glide: false });
  const showPill = (e: PointerEvent<HTMLLIElement>) => {
    if (e.pointerType !== "mouse") return;
    const { offsetLeft: x, offsetWidth: width } = e.currentTarget;
    setPill((p) => ({ x, width, visible: true, glide: p.visible }));
  };

  const closeMenu = () => setMenuOpen(false);
  const accountLinks = [
    { label: "Your profile", href: "/create-profile" },
    ...(user?.role === "EMPLOYER" ? [{ label: "Browse creators", href: "/profiles" }] : []),
  ];

  return (
    <header
      ref={headerRef}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) setMenuOpen(false);
      }}
      className="cs-nav pointer-events-none sticky top-0 z-50 h-16 px-6 pt-2 font-inter text-cs-fg antialiased"
    >
      <div
        data-raised={raised}
        className={cn(
          // The edge is a box-shadow ring, not a border, so at the top the logo
          // sits exactly on the page's left edge (a border would nudge it 1px).
          "cs-nav-tray pointer-events-auto mx-auto rounded-[28px]",
          raised
            ? "max-w-[580px] bg-[#171233] pr-[5px] pl-[18px] shadow-[0_0_0_1px_rgba(255,255,255,0.10),0_16px_40px_-16px_rgba(0,0,0,0.7)]"
            : "max-w-[1120px] bg-transparent px-0 shadow-[0_0_0_1px_rgba(255,255,255,0),0_16px_40px_-16px_rgba(0,0,0,0)]",
        )}
      >
        <div className="flex h-[54px] items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            <Link href="/" aria-label="Content Society, home" onClick={closeMenu} className={cn("flex h-11 items-center rounded-lg", focusRing)}>
              <Logo height={28} folded={scrolled && !open} />
            </Link>

            <nav aria-label="Main" className="hidden md:block">
              <ul onPointerLeave={() => setPill((p) => ({ ...p, visible: false }))} className="relative flex items-center">
                <li
                  aria-hidden="true"
                  className="cs-nav-pill pointer-events-none absolute top-1 left-0 h-9 rounded-full bg-white/8"
                  data-glide={pill.glide}
                  style={{ width: pill.width, opacity: pill.visible ? 1 : 0, transform: `translateX(${pill.x}px)` }}
                />
                {LINKS.map((link) => {
                  const current = link.isCurrent(pathname);
                  return (
                    <li key={link.href} onPointerEnter={showPill} className="relative">
                      <Link
                        href={link.href}
                        aria-current={current ? "page" : undefined}
                        className={cn(
                          "relative flex h-11 items-center rounded-full px-4 text-sm font-medium transition-colors duration-160 hover:text-cs-fg",
                          current ? "text-cs-fg" : "text-cs-fg-muted",
                          focusRing,
                        )}
                      >
                        {link.label}
                        {/* The logo's ember spot marks where you are. */}
                        {current && <span aria-hidden="true" className="absolute bottom-[5px] left-1/2 -ml-0.5 size-1 rounded-full bg-cs-ember" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          <div className="flex items-center gap-1">
            {/* Reserve the space while the session loads, so nothing shifts. */}
            {status === "loading" && <span aria-hidden="true" className="hidden h-11 w-[76px] md:block" />}
            {status === "unauthenticated" && (
              <Link
                href="/signin"
                className={cn("hidden h-11 items-center rounded-full px-3.5 text-sm font-medium whitespace-nowrap text-cs-fg-muted transition-colors duration-160 hover:text-cs-fg md:flex", focusRing)}
              >
                Sign in
              </Link>
            )}
            {user && <AccountMenu name={user.name} email={user.email} image={user.image} links={accountLinks} />}

            <Link
              href="/create"
              onClick={closeMenu}
              className={cn(
                "cs-pressable flex h-11 items-center rounded-full border px-[18px] text-sm font-semibold whitespace-nowrap active:scale-[0.97]",
                ctaSolid
                  ? "border-transparent bg-cs-fg text-cs-canvas hover:bg-white"
                  : "border-white/18 bg-transparent text-cs-fg hover:border-white/34 hover:bg-white/6",
                focusRing,
              )}
            >
              Post a job
            </Link>

            <button
              type="button"
              aria-expanded={open}
              aria-controls={panelId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen((o) => !o)}
              className={cn("flex size-11 items-center justify-center rounded-full text-cs-fg md:hidden", focusRing)}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <path className="cs-nav-bar" d="M3 10h14" style={{ transform: open ? "rotate(45deg)" : "translateY(-3.5px)" }} />
                <path className="cs-nav-bar" d="M3 10h14" style={{ transform: open ? "rotate(-45deg)" : "translateY(3.5px)" }} />
              </svg>
            </button>
          </div>
        </div>

        {/* Small-screen menu: expands inside the tray. `inert` keeps it out of the tab order while closed. */}
        <div id={panelId} inert={!open} className="cs-nav-panel grid md:hidden" style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
          <nav aria-label="Menu" className="min-h-0 overflow-hidden">
            <ul className="pt-1 pb-3.5">
              {LINKS.map((link) => {
                const current = link.isCurrent(pathname);
                return (
                  <li key={link.href}>
                    <MenuLink href={link.href} current={current} onClick={closeMenu}>
                      {link.label}
                    </MenuLink>
                  </li>
                );
              })}
              {status === "unauthenticated" && (
                <li>
                  <MenuLink href="/signin" onClick={closeMenu}>
                    Sign in
                  </MenuLink>
                </li>
              )}
              {user && (
                <>
                  <li aria-hidden="true" className="my-2 mr-3 h-px bg-white/8" />
                  {accountLinks.map((l) => (
                    <li key={l.href}>
                      <MenuLink href={l.href} current={pathname === l.href} onClick={closeMenu}>
                        {l.label}
                      </MenuLink>
                    </li>
                  ))}
                  <li>
                    <button
                      type="button"
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className={cn("flex h-[52px] w-full items-center text-xl font-medium tracking-[-0.015em] text-cs-fg-muted", focusRing)}
                    >
                      Sign out
                    </button>
                  </li>
                </>
              )}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}

function MenuLink({ href, current = false, onClick, children }: { href: string; current?: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-current={current ? "page" : undefined}
      className={cn("flex h-[52px] items-center justify-between pr-3 text-xl font-medium tracking-[-0.015em] text-cs-fg", focusRing)}
    >
      {children}
      {current && <span aria-hidden="true" className="size-1.5 rounded-full bg-cs-ember" />}
    </Link>
  );
}

function Avatar({ name, image, size }: { name?: string | null; image?: string | null; size: number }) {
  if (image) {
    return <Image src={image} alt="" width={size} height={size} className="rounded-full object-cover" style={{ width: size, height: size }} />;
  }
  return (
    <span
      aria-hidden="true"
      className="flex items-center justify-center rounded-full bg-cs-accent/16 text-[13px] font-semibold text-cs-accent-soft"
      style={{ width: size, height: size }}
    >
      {(name?.trim()[0] ?? "?").toUpperCase()}
    </span>
  );
}

/** Desktop account menu: who you're signed in as, where to go, and sign out. */
function AccountMenu({
  name,
  email,
  image,
  links,
}: {
  name?: string | null;
  email?: string | null;
  image?: string | null;
  links: { label: string; href: string }[];
}) {
  const item = cn("flex h-10 w-full items-center rounded-lg px-3 text-sm font-medium text-cs-fg-muted transition-colors duration-160 hover:bg-white/6 hover:text-cs-fg", focusRing);
  return (
    <Popover.Root>
      <Popover.Trigger
        aria-label="Account menu"
        className={cn("cs-pressable mr-1 hidden size-11 items-center justify-center rounded-full active:scale-[0.97] md:flex", focusRing)}
      >
        <Avatar name={name} image={image} size={32} />
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          align="end"
          sideOffset={10}
          collisionPadding={16}
          className="cs-popover z-[60] w-64 rounded-2xl border border-white/10 bg-[#171233] p-1.5 font-inter text-cs-fg shadow-[0_24px_48px_-16px_rgba(0,0,0,0.75)] antialiased"
        >
          <div className="flex items-center gap-3 border-b border-white/6 px-3 pt-2.5 pb-3">
            <Avatar name={name} image={image} size={36} />
            <div className="min-w-0">
              <div className="truncate text-sm leading-5 font-semibold">{name ?? "Signed in"}</div>
              {email && <div className="truncate text-[13px] leading-[18px] text-cs-fg-subtle">{email}</div>}
            </div>
          </div>
          <ul className="py-1.5">
            {links.map((l) => (
              <li key={l.href}>
                <Popover.Close asChild>
                  <Link href={l.href} className={item}>
                    {l.label}
                  </Link>
                </Popover.Close>
              </li>
            ))}
          </ul>
          <div className="border-t border-white/6 pt-1.5">
            <button type="button" onClick={() => signOut({ callbackUrl: "/" })} className={item}>
              Sign out
            </button>
          </div>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
