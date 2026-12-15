"use client";

import { Fragment, useRef } from "react";
import { useRowReveal } from "./useRowReveal";
import "./reveal.css";

/**
 * A section heading that rises into place row by row when it scrolls into view: each word in a small mask, the words of
 * a row together, the next row following (reveal.css). It is a real heading with its text in the server-rendered HTML
 * and a real space between the words, so it reads the same without JavaScript, with reduced motion, in print and for
 * screen readers and search engines. A word joined with non-breaking spaces stays one mask, so it never splits.
 */
export function RevealHeading({
  as: Tag = "h2",
  id,
  className,
  children,
}: {
  as?: "h1" | "h2" | "h3";
  id?: string;
  className?: string;
  children: string;
}) {
  const ref = useRef<HTMLHeadingElement>(null);
  useRowReveal(ref, ".df-reveal__word");

  return (
    <Tag ref={ref} id={id} className={`df-reveal ${className ?? ""}`}>
      {children.split(" ").map((word, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="df-reveal__word">
            <span className="df-reveal__text">{word}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  );
}
