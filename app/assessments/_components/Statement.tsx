"use client";

import { Fragment, useRef } from "react";
import type { Phrase } from "@/lib/assessments/assessments";
import { useRowReveal } from "./useRowReveal";
import "./statement.css";

/**
 * A short statement set in large type as one paragraph that wraps in balanced rows, revealed row by row when it
 * scrolls into view. Each word sits in a small mask; the words of a row move together and the next row follows.
 * Which row a word is on is measured by useRowReveal (shared with the section headings), because it depends on the
 * width of the screen.
 * The words are in the server-rendered HTML with real spaces between them, so the sentence stays readable without
 * JavaScript, under reduced motion, in print and to screen readers. statement.css explains the three states.
 */
export function Statement({ runs, className }: { runs: readonly Phrase[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useRowReveal(ref, ".df-statement__word");

  // Every word with its colour, in one list, so a real space goes between the words and none after the last one
  // (a space at the very end would make the last row count as a row that goes on, and it would be justified).
  const words = runs.flatMap((run) => {
    const accent = typeof run !== "string";
    return (accent ? run.accent : run).split(" ").map((word) => ({ word, accent }));
  });

  return (
    <p ref={ref} className={`df-statement ${className ?? ""}`}>
      {words.map(({ word, accent }, i) => (
        // A real space before every word but the first, so the words stay apart for a screen reader and for copy and paste.
        <Fragment key={i}>
          {i > 0 && " "}
          <span className={`df-statement__word${accent ? " df-statement__word--accent" : ""}`}>
            <span className="df-statement__text">{word}</span>
          </span>
        </Fragment>
      ))}
    </p>
  );
}
