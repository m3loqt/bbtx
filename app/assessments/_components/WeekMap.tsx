// A4: "Your week, mapped". From 600px, the map: tasks on the left, the force each feeds on the right, joined by
// lines. Below 600px, the same map turned to flow downward: tasks above, a line from each running into the force's dot
// (WeekLines.tsx measures it). Words are in lib/assessments/assessments.ts; styles in assets.css, motion in alive.css.
// Geometry (rows of --row, rules at 0.75 of a row, a dot at 1.25 rows) is shared with assets.css.

import { Fragment, type CSSProperties } from "react";
import { serif } from "@/app/offerings/fonts";
import type { WeekMapData } from "@/lib/assessments/assessments";
import "./assets.css";
import { StagedFigure } from "./StagedFigure";
import { WeekLines } from "./WeekLines";

const TOKENS = { "--font-serif": serif.style.fontFamily } as CSSProperties;

// Each task's line leaves its rule and curves to the force's dot, which sits between the two rows. The numbers are
// for 48px rows; the svg is stretched to two rows, so they stay in proportion at 64px.
const CURVES = ["M0 36.5 C 48 36.5, 48 60.5, 100 60.5", "M0 84.5 C 48 84.5, 48 60.5, 100 60.5"];

export function WeekMap({ map }: { map: WeekMapData }) {
  // The phone list says aloud which tasks the circle marks, in the key's own words ("Likely to change with AI").
  const aiNote = map.keys.ai.charAt(0).toLowerCase() + map.keys.ai.slice(1);
  return (
    <StagedFigure className="df-map-figure" flow>
      {/* From 600px. */}
      <div className="df-map hidden min-[600px]:block" role="img" aria-labelledby="week-title week-desc" style={TOKENS}>
        <span id="week-title" className="sr-only">
          {map.title}
        </span>
        <span id="week-desc" className="sr-only">
          {map.description}
        </span>
        <div className="df-map__grid" aria-hidden="true">
          <p className="df-map__head">{map.heads[0]}</p>
          <p className="df-map__head df-map__head--force">{map.heads[1]}</p>
          {map.groups.map((group, g) => {
            const row = 2 + 2 * g;
            return (
              <Fragment key={group.force}>
                {group.tasks.map((task, t) => (
                  <div key={task.text} className="df-map__task" data-ai={task.ai ? "" : undefined} style={{ gridRow: row + t, "--g": g, "--t": t } as CSSProperties}>
                    {task.text}
                    <svg className="df-map__rule">
                      <line x1="0" x2="100%" y1="0.5" y2="0.5" />
                    </svg>
                  </div>
                ))}
                <svg className="df-map__curves" style={{ gridRow: `${row} / span 2`, "--g": g } as CSSProperties} viewBox="0 0 100 96" preserveAspectRatio="none">
                  {group.tasks.map((task, t) => (
                    <path key={task.text} d={CURVES[t]} data-ai={task.ai ? "" : undefined} />
                  ))}
                </svg>
                <p className="df-map__force" style={{ gridRow: `${row} / span 2`, "--g": g } as CSSProperties}>
                  <span className="df-map__force-name" style={{ "--g": g } as CSSProperties}>
                    {group.force}
                  </span>
                </p>
              </Fragment>
            );
          })}
        </div>
        <div className="df-map__key" aria-hidden="true">
          <span className="df-map__key-item">
            <span className="df-map__marker" />
            {map.keys.ai}
          </span>
          <span className="df-map__key-item">
            <svg className="df-map__sample">
              <line x1="0" x2="100%" y1="0.5" y2="0.5" />
            </svg>
            {map.keys.shrink}
          </span>
        </div>
      </div>

      {/* Below 600px: the same map turned to flow downward (mobile plan, step 2). Each group is its tasks in a column,
          a line from each running down the gutter and merging into the force's dot, the force's name beside it. The
          list stays a real list: the lines are measured by WeekLines and are for the eye only. */}
      <div className="df-week min-[600px]:hidden" role="group" aria-label={map.mobileLabel} style={TOKENS}>
        {map.groups.map((group, g) => (
          <div key={group.force} className="df-week__group" style={{ "--g": g } as CSSProperties}>
            <WeekLines ai={group.tasks.map((task) => Boolean(task.ai))} />
            <ul className="df-week__list">
              {group.tasks.map((task) => (
                <li key={task.text} className={task.ai ? "is-ai" : undefined}>
                  {task.text}
                  {task.ai && <span className="sr-only"> ({aiNote})</span>}
                </li>
              ))}
            </ul>
            <p className="df-week__force">
              <span className="df-week__force-name">{group.force}</span>
            </p>
          </div>
        ))}
        <div className="df-map__key" aria-hidden="true">
          <span className="df-map__key-item">
            <span className="df-map__marker" />
            {map.keys.ai}
          </span>
          <span className="df-map__key-item">
            <svg className="df-map__sample">
              <line x1="0" x2="100%" y1="0.5" y2="0.5" />
            </svg>
            {map.keys.shrink}
          </span>
        </div>
      </div>

      <figcaption className="df-caption">{map.caption}</figcaption>
    </StagedFigure>
  );
}
