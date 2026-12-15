"use client";

import { useEffect, type RefObject } from "react";

/**
 * The masked, row-by-row reveal shared by the editorial statement and the section headings (Mel, 2026-12-15).
 * `words` are the small masks, in reading order. Which row a word is on depends on the width of the screen, so it is
 * measured here and written to the word as --row, which the stylesheet turns into that row's delay. The block is
 * armed (its text waits below its masks) and shown once, the first time it comes into view; then the observer lets go.
 *
 * A block that fits on one row (a short heading on a wide screen) has no second row to stagger, so its five words would
 * rise as one block in a quick pop. There the words follow one another instead, WORD_STEP of a row apart (72ms at the
 * 180ms stagger), so the masked rise reads at every width (Mel, 2026-12-15: the "More than an assessment report"
 * heading showed no animation on a wide window).
 *
 * Left alone, so the text stays plain and readable: with reduced motion, without IntersectionObserver, without
 * JavaScript, and when the block is already on screen at load (a reload part-way down).
 */
const WORD_STEP = 0.4;

export function useRowReveal(ref: RefObject<HTMLElement | null>, wordSelector: string) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Number the rows, so a row's words share one delay. Measured again when the width or the font changes.
    const words = Array.from(el.querySelectorAll<HTMLElement>(wordSelector));
    const numberRows = () => {
      let row = -1;
      let top = Number.NEGATIVE_INFINITY;
      const rows = words.map((word) => {
        if (Math.abs(word.offsetTop - top) > 2) {
          top = word.offsetTop;
          row++;
        }
        return row;
      });
      const oneRow = row === 0 && words.length > 1;
      words.forEach((word, i) => word.style.setProperty("--row", String(oneRow ? i * WORD_STEP : rows[i])));
    };
    numberRows();
    const resize = new ResizeObserver(numberRows);
    resize.observe(el);
    void document.fonts?.ready.then(numberRows);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      return () => resize.disconnect();
    }
    // Already on screen when the page loads (a reload part-way down): show it as it is, do not hide it to play it.
    const box = el.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return () => resize.disconnect();

    el.dataset.reveal = "armed";
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "shown";
        watch.disconnect();
      },
      // A little before the bottom edge, so the first row is clearly in view when it starts to move.
      { rootMargin: "0px 0px -12% 0px" },
    );
    watch.observe(el);
    return () => {
      watch.disconnect();
      resize.disconnect();
    };
  }, [ref, wordSelector]);
}
