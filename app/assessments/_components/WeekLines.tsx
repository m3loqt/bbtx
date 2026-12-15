"use client";

import { useEffect, useRef } from "react";

/**
 * The lines of one group in the phone week map (mobile plan, step 2, 2026-12-15). Under 600px the map is turned to flow
 * downward: each task's line leaves the task, turns down into a narrow gutter and merges into the force's dot below.
 * How far down the dot is depends on how many lines the tasks wrap to at this width, so the paths are measured from
 * the text here (and again whenever the group changes size or the font arrives) and never drawn at fixed heights.
 *
 * Each task gets one path, so a dashed line is one unbroken run of dashes from the task to the dot, as it is on the
 * wider map. The geometry (where the dot sits, how far apart the two lines run, the corner radius, where a line stops
 * before the task) is read from the custom properties on .df-week in assets.css; this only does the sums. The paths
 * are drawn and set moving by alive.css, which is why nothing is stored in state: the browser does the drawing.
 *
 * Without JavaScript the group is still the list of tasks and the force, with its dot, just without the lines.
 */
export function WeekLines({ ai }: { ai: readonly boolean[] }) {
  const ref = useRef<SVGSVGElement>(null);
  const flags = ai.map((a) => (a ? "1" : "0")).join("");

  useEffect(() => {
    const svg = ref.current;
    const group = svg?.parentElement;
    if (!svg || !group) return;
    const paths = Array.from(svg.querySelectorAll("path"));

    const px = (name: string) => parseFloat(getComputedStyle(group).getPropertyValue(name));
    const draw = () => {
      // Hidden from 600px up, where the wider map shows: nothing to measure.
      if (!group.offsetHeight) return;
      const tasks = Array.from(group.querySelectorAll<HTMLElement>(".df-week__list > li"));
      const force = group.querySelector<HTMLElement>(".df-week__force");
      if (!force || tasks.length !== paths.length) return;

      const xd = px("--xd");
      const spread = px("--spread");
      const corner = px("--corner");
      // The lines end at the top of the dot, which is centred on the force's name.
      const yEnd = force.offsetTop + force.offsetHeight / 2 - px("--dot") / 2;

      tasks.forEach((task, i) => {
        const x = xd + (i - (tasks.length - 1) / 2) * 2 * spread; // this task's own run down the gutter
        const xStop = px(task.classList.contains("is-ai") ? "--stub-ai" : "--stub-plain");
        const y = task.offsetTop + parseFloat(getComputedStyle(task).lineHeight) / 2; // the middle of its first line
        // Straight down, then an S that brings every line to the same point on the dot. Never above the corner.
        const bend = Math.max(y + corner + 4, yEnd - 28);
        const mid = bend + (yEnd - bend) / 2;
        const d = [
          `M ${xStop} ${y}`,
          `H ${x + corner}`,
          `A ${corner} ${corner} 0 0 0 ${x} ${y + corner}`,
          `V ${bend}`,
          `C ${x} ${mid}, ${xd} ${mid}, ${xd} ${yEnd}`,
        ].join(" ");
        paths[i].setAttribute("d", d);
      });
    };

    draw();
    const resize = new ResizeObserver(draw);
    resize.observe(group);
    void document.fonts?.ready.then(draw);
    return () => resize.disconnect();
  }, [flags]);

  return (
    <svg ref={ref} className="df-week__lines" aria-hidden="true">
      {ai.map((a, i) => (
        <path key={i} data-ai={a ? "" : undefined} />
      ))}
    </svg>
  );
}
