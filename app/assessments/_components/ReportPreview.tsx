// A3: the report preview. BBTx's own illustrative page, not TTI's design. Text flows as real HTML, so the
// mark-up stays aligned whatever the fonts do. Words are in lib/assessments/assessments.ts; styles in assets.css.

import { Fragment, type CSSProperties } from "react";
import { serif } from "@/app/offerings/fonts";
import type { ReportPreviewData } from "@/lib/assessments/assessments";
import "./assets.css";
import { StagedFigure } from "./StagedFigure";

// The serif the headings use. The other four variables are mapped in assets.css.
const TOKENS = { "--font-serif": serif.style.fontFamily } as CSSProperties;

// A pencilled loop around a word. It stretches to the word, so the stroke does not scale.
const LOOP = "M8 22 C 6 8, 40 2, 70 4 C 96 6, 99 24, 84 33 C 66 41, 22 40, 9 30 C 4 25, 8 16, 20 11";

export function ReportPreview({ preview }: { preview: ReportPreviewData }) {
  return (
    <StagedFigure>
      <div className="df-report" role="group" aria-label={preview.label} style={TOKENS}>
        <div className="df-report__page">
          <div className="df-report__head" aria-hidden="true">
            <span>{preview.head}</span>
          </div>
          <h4 className="df-report__title">{preview.title}</h4>
          {preview.statements.map((parts, i) => (
            <Fragment key={parts[0].text}>
              <p className="df-report__item">
                {parts.map(({ text, mark }) => {
                  if (mark === "highlight") return <mark key={text}>{text}</mark>;
                  if (mark === "underline") return <span key={text} className="df-report__underlined">{text}</span>;
                  if (mark === "circle") {
                    return (
                      <span key={text} className="df-report__circled">
                        {text}
                        <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                          <path d={LOOP} />
                        </svg>
                      </span>
                    );
                  }
                  return <Fragment key={text}>{text}</Fragment>;
                })}
              </p>
              {i === preview.noteBeside && <p className="df-report__note">{preview.note}</p>}
            </Fragment>
          ))}
        </div>
      </div>
    </StagedFigure>
  );
}
