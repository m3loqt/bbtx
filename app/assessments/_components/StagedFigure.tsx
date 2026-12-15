"use client";

import { useEffect, useRef, type ReactNode } from "react";
import "./alive.css";

/**
 * A figure that plays its drawing once, when it scrolls into view (Mel, 2026-12-15: "make this feel alive and not
 * static"). It only sets two attributes; everything that moves is in alive.css:
 *   data-stage  absent: plain, finished (no JavaScript, reduced motion, print, or already on screen at load)
 *               "armed": waiting, everything not yet drawn
 *               "shown": the transitions run, each with its own delay
 *   data-flow   "on" while `flow` is set and the figure is on screen, so the dashes drift only when they can be seen
 * Nothing hijacks the scroll and nothing runs before the figure is in view.
 */
export function StagedFigure({
  className,
  flow = false,
  threshold = 0.45,
  children,
}: {
  className?: string;
  flow?: boolean;
  /** How much of the figure must be on screen before it plays: the marks should start where the reader can see them. */
  threshold?: number;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;

    const watchers: IntersectionObserver[] = [];
    // Already on screen at load (a reload part-way down): show it as it is, do not hide it to play it.
    const box = el.getBoundingClientRect();
    if (!(box.top < window.innerHeight && box.bottom > 0)) {
      el.dataset.stage = "armed";
      const once = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          el.dataset.stage = "shown";
          once.disconnect();
        },
        { threshold },
      );
      once.observe(el);
      watchers.push(once);
    }
    if (flow) {
      const drift = new IntersectionObserver(([entry]) => {
        el.dataset.flow = entry.isIntersecting ? "on" : "off";
      });
      drift.observe(el);
      watchers.push(drift);
    }
    return () => watchers.forEach((w) => w.disconnect());
  }, [flow, threshold]);

  return (
    <figure ref={ref} className={className}>
      {children}
    </figure>
  );
}
