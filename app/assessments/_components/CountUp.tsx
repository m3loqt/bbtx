"use client";

import { useEffect, useRef } from "react";

/** Eases out hard and settles, like the site's other motion (the same curve as the heading reveal). */
const easeOutExpo = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
const DURATION = 2200;
/** From 768px the page sets the three figures side by side, so they arrive together and the caller's stagger passes the
 *  count from one to the next. Below it they are stacked, each arrives on its own, and a stagger would only make a
 *  figure wait after it is already in view (mobile plan, step 3, 2026-12-15). */
const SIDE_BY_SIDE = "(min-width: 768px)";

/**
 * A figure such as "52%" that counts up from 0 the first time it scrolls into view (Mel, 2026-12-15). The server renders
 * the real figure, so it is there without JavaScript, with reduced motion, in print and when the figure is already on
 * screen at load. Only the visible digits count: a screen reader and a search engine read the real figure from the
 * hidden copy, and never hear the numbers go by. Tabular figures (set by the caller) keep every digit one width, so
 * nothing around it shifts while it counts. `delay` staggers neighbours that arrive together; stacked, there is none.
 */
export function CountUp({ value, className, delay = 0 }: { value: string; className?: string; delay?: number }) {
  const visible = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = visible.current;
    const match = /^(\D*)(\d+)(\D*)$/.exec(value);
    if (!el || !match) return;
    const [, before, digits, after] = match;
    const target = Number(digits);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    // Already on screen when the page loads (a reload part-way down): leave the figure as it is.
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return;

    el.textContent = `${before}0${after}`;
    let frame = 0;
    let timer = 0;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        const wait = window.matchMedia(SIDE_BY_SIDE).matches ? delay : 0;
        timer = window.setTimeout(() => {
          const start = performance.now();
          const tick = (now: number) => {
            const t = Math.min(1, (now - start) / DURATION);
            el.textContent = t >= 1 ? value : `${before}${Math.round(target * easeOutExpo(t))}${after}`;
            if (t < 1) frame = requestAnimationFrame(tick);
          };
          frame = requestAnimationFrame(tick);
        }, wait);
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
      // Leave the real figure behind if the component goes away part-way.
      el.textContent = value;
    };
  }, [value, delay]);

  return (
    <span className={className}>
      <span className="sr-only print:not-sr-only">{value}</span>
      <span ref={visible} aria-hidden="true" className="print:hidden">
        {value}
      </span>
    </span>
  );
}
