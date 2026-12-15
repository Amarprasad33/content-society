"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/**
 * Plays the `.cs-reveal` / `.cs-cursor` / `.cs-press` / `.cs-type` animations
 * inside it once, the first time it scrolls into view.
 *
 * Progressive by design: the server HTML is the finished frame. Only after
 * hydration, and only if the element is still below the fold, is it "armed"
 * (hidden, waiting). So no-JS visitors, reloads mid-page and reduced-motion
 * users all just see the final state. State lives in a data attribute, not
 * React state, so playing it never re-renders the tree.
 */
export function Reveal({ threshold = 0.35, ...props }: ComponentProps<"div"> & { threshold?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already on screen: leave it be

    el.dataset.reveal = "armed";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "play";
        io.disconnect();
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return <div ref={ref} {...props} />;
}
