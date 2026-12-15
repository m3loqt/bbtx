// The 12 Driving Forces as a track of six pairs. From 1100px, in a window tall enough for it, the band sticks
// while ordinary scrolling moves the track sideways. Everywhere else (phones, tablets, short windows, reduced
// motion) the six pairs stack and the page scrolls straight down through them: the descent. The layouts are in
// track.css. This file reads the scroll position: one number for the pinned track, one per pair for the descent.
// No wheel handler, no scroll snapping, nothing that takes scrolling away from the reader.
// Each circle is a button: the reader picks the side that sounds more like them, one side to a pair, and red marks
// the pick (Mel, 2026-12-15). Picks live in this component only; nothing is stored or sent. Scrolling never picks.
// In both moving layouts the scroll also lights each pair as it passes (track.css: the scroll fill).

"use client";

import { useEffect, useId, useRef, useState, type CSSProperties, type FocusEvent, type ReactNode } from "react";
import { serif } from "@/app/offerings/fonts";
import { STEP, TEXT_LINK, WIDE } from "@/lib/design/grid";
import "./track.css";

type Pair = { area: string; sides: readonly { name: string; text: string }[] };

/** Where the band pins. The same query is in track.css. */
const PINNED = "(min-width: 1100px) and (min-height: 720px) and (prefers-reduced-motion: no-preference)";
const REDUCED = "(prefers-reduced-motion: reduce)";
/** Share of the pinned scroll at each end where the first and last pair simply rest. */
const REST = 0.06;
/**
 * How quickly the track catches up with the scroll, in milliseconds (Mel, 2026-12-15, "smoother", "liquid"). The scroll
 * value is not written as it arrives; the track eases towards it, so a wheel's steps and a trackpad's flicks run
 * together into one glide. Smaller is tighter, larger is looser. The page itself still scrolls natively.
 */
const GLIDE = 220;
/**
 * Each pair rests in place for this share of its stretch of scrolling, half before it and half after, so the reader
 * can stop on a pair and read it (Mel, 2026-12-15: "too fast"). The rest is where the pair is aligned; between two
 * rests the list slides with an ease in and out, so it never snaps and never lurches.
 */
const DWELL = 0.2;
/** How much of the slide between two rests is eased in and out (the rest is a straight run), so its quickest moment is mild. */
const EASE = 0.4;

/**
 * The descent lights a pair as it passes the reading position: it starts when the pair's top crosses FROM of the
 * window's height and is complete when its centre crosses TO of it. Tune these on a real phone.
 */
const FROM = 0.8;
const TO = 0.45;
/** Names and descriptions at the larger size from 640px; body size under it, where a circle is 128px. */
const PAIR_TEXT = `${STEP.lead} max-sm:text-[length:var(--step-0)] max-sm:leading-normal`;

/** Which side of a pair the reader picked (0 for none), and the side the red last came from, so it can leave the same way. */
type Pick = { side: 0 | 1 | 2; from: 1 | 2 };

export function ForceTrack({
  pairs,
  skip,
  intro,
}: {
  pairs: readonly Pair[];
  skip: { href: string; label: string };
  /** The heading, the introduction and the line about both sides. Fixed at the top of the band. */
  intro: ReactNode;
}) {
  const run = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);
  const id = useId();
  const [picks, setPicks] = useState<readonly Pick[]>(() => pairs.map(() => ({ side: 0, from: 1 })));

  // Picking the side that is already picked takes the pick away; picking the other side moves it.
  const choose = (pair: number, side: 1 | 2) =>
    setPicks((all) => all.map((p, i) => (i !== pair ? p : p.side === side ? { side: 0, from: p.from } : { side, from: side })));

  // In the pinned layout the panels slide by scrolling the page, so a button reached with the keyboard has to bring
  // its panel on screen by scrolling to where that panel rests.
  const bringIntoView = (event: FocusEvent<HTMLOListElement>) => {
    const runEl = run.current;
    const pinEl = pin.current;
    const listEl = list.current;
    if (!runEl || !pinEl || !listEl || !window.matchMedia(PINNED).matches) return;
    const index = Array.from(listEl.children).findIndex((panel) => panel.contains(event.target));
    if (index < 0) return;
    const box = runEl.getBoundingClientRect();
    const travel = box.height - pinEl.offsetHeight;
    const raw = REST + (index / (pairs.length - 1)) * (1 - 2 * REST);
    window.scrollTo({ top: window.scrollY + box.top + raw * travel, behavior: "instant" });
  };

  useEffect(() => {
    const runEl = run.current;
    const pinEl = pin.current;
    const listEl = list.current;
    if (!runEl || !pinEl || !listEl) return;

    const pairEls = Array.from(listEl.querySelectorAll<HTMLElement>(".df-pair"));
    const pinned = window.matchMedia(PINNED);
    const reduced = window.matchMedia(REDUCED);
    let frame = 0;
    let target = 0; // pinned: where the scroll is, 0 to 1
    let shown = 0; // pinned: what the track shows, easing towards the target
    const along = pairEls.map(() => 0); // the descent: how far each pair has come, 0 to 1
    const lit = pairEls.map(() => 0); // the descent: what each pair shows, easing towards that
    const written = pairEls.map(() => "");
    let last = 0;
    let settled = false; // false until the first reading, so a reload part-way down starts there instead of gliding from 0

    const readPinned = () => {
      // How far through the pinned scroll we are, 0 to 1, with a rest at each end.
      const box = runEl.getBoundingClientRect();
      const travel = box.height - pinEl.offsetHeight;
      const raw = travel > 0 ? -box.top / travel : 0;
      const through = Math.min(1, Math.max(0, (raw - REST) / (1 - 2 * REST)));
      // Which stretch between two pairs we are in, and how far through it, with the rests at both ends of it.
      const steps = pairs.length - 1;
      const at = through * steps;
      const from = Math.min(Math.floor(at), steps - 1);
      const t = Math.min(1, Math.max(0, (at - from - DWELL / 2) / (1 - DWELL)));
      target = (from + (1 - EASE) * t + EASE * t * t * (3 - 2 * t)) / steps;
    };
    const readDescent = () => {
      const height = window.innerHeight;
      pairEls.forEach((el, i) => {
        const box = el.getBoundingClientRect();
        const start = height * FROM;
        const end = height * TO - box.height / 2;
        along[i] = Math.min(1, Math.max(0, (start - box.top) / (start - end)));
      });
    };
    const tick = (now: number) => {
      frame = 0;
      if (reduced.matches) return;
      const dt = Math.min(64, now - last);
      last = now;
      // Frame-rate independent: the same glide at 60 and 120 frames a second.
      const ease = 1 - Math.exp(-dt / GLIDE);
      let moving = false;
      if (pinned.matches) {
        readPinned();
        if (!settled) shown = target;
        else shown += (target - shown) * ease;
        if (Math.abs(target - shown) < 0.0002) shown = target;
        pinEl.style.setProperty("--p", shown.toFixed(4));
        moving = shown !== target;
      } else {
        readDescent();
        pairEls.forEach((el, i) => {
          if (!settled) lit[i] = along[i];
          else lit[i] += (along[i] - lit[i]) * ease;
          if (Math.abs(along[i] - lit[i]) < 0.0002) lit[i] = along[i];
          const value = lit[i].toFixed(4);
          if (value !== written[i]) {
            el.style.setProperty("--t", value);
            written[i] = value;
          }
          if (lit[i] !== along[i]) moving = true;
        });
      }
      settled = true;
      if (moving) frame = requestAnimationFrame(tick);
    };
    const queue = () => {
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };
    // The layout can change under us (a window resized, a phone turned): clear what the other layout wrote.
    const sync = () => {
      if (!pinned.matches) pinEl.style.removeProperty("--p");
      if (pinned.matches || reduced.matches) {
        pairEls.forEach((el, i) => {
          el.style.removeProperty("--t");
          written[i] = "";
        });
      }
      settled = false;
      queue();
    };

    sync();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    pinned.addEventListener("change", sync);
    reduced.addEventListener("change", sync);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
      pinned.removeEventListener("change", sync);
      reduced.removeEventListener("change", sync);
    };
  }, [pairs.length]);

  return (
    <div ref={run} className="df-track" style={{ "--steps": pairs.length - 1 } as CSSProperties}>
      <div ref={pin} className="df-track__pin">
        <a href={skip.href} className={`df-track__skip ${STEP.body} ${TEXT_LINK}`}>
          {skip.label}
        </a>

        <div className={`df-track__head ${WIDE}`}>{intro}</div>

        <div className="df-track__view">
          <ol ref={list} role="list" aria-label="The six pairs of driving forces" className="df-track__list" onFocus={bringIntoView}>
            {pairs.map(({ area, sides }, p) => (
              <li key={area} className="df-panel" style={{ "--i": p } as CSSProperties}>
                <div className="df-pair" role="group" aria-label={area} data-pick={picks[p].side || undefined} data-from={picks[p].from}>
                  <p className={`df-pair__area ${PAIR_TEXT}`}>{area}</p>
                  <span className="df-pair__line" aria-hidden="true">
                    <span className="df-pair__dot" />
                  </span>
                  {sides.map((side, i) => (
                    <div key={side.name} className={`df-side df-side--${i + 1}`}>
                      <button
                        type="button"
                        aria-pressed={picks[p].side === i + 1}
                        aria-describedby={`${id}-${p}-${i}`}
                        onClick={() => choose(p, (i + 1) as 1 | 2)}
                        className={`df-side__name ${serif.className} font-medium ${PAIR_TEXT}`}
                      >
                        {side.name}
                      </button>
                      <p id={`${id}-${p}-${i}`} className={`df-side__text ${PAIR_TEXT}`}>
                        {side.text}
                      </p>
                    </div>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
