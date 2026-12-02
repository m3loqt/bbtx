# Offering pages after the Grant meeting: handoff (2026-12-02)

**INTERNAL. Not part of the website.** Written for Mel's review and for the questions Mel takes to Grant. Nothing in this file is on a page.

## Where things stand

| | Before this release (live 2026-12-01) | This release (2026-12-02) |
|---|---|---|
| What | The 2026-12-01 conversion pass. Went live when `main` was fast-forwarded to `85e7d07`. | Mel's brief after his latest meeting with Grant, a final pass that tightened the openings, and the re-set Staying Relevant carousel graphic. |
| Where | `www.bbtx.ai`. | Released to production from `main` on 2026-12-02 (the release commits are in `git log`). |
| Grant has proofread it | No. | No. Only the facts listed below came from the meeting, and they came through Mel. |

Before this release the live pages said things it removes: the AI Workflow page said "one existing workflow" and "a plan to test", the Personal page said "DISC and 12 Driving Forces" in its first included line and gave no session length, and Staying Relevant said "experience" and described what the analysis plan contains.

Files in this release: `lib/offerings/offerings.ts` (all the copy), `app/offerings/[slug]/page.tsx` (one line: the strip button can take its own label), `app/services/ai-integration/page.tsx` (one sentence), `lib/promo/engagements.ts` (the slide 1 alt text and a comment), the two Staying Relevant carousel images, and two test files. The older docs got dated notes at the top; their decision history is untouched.

## What changed, by page

### Digital Twin Assessment ($599)
- **Beside the price (strip):** "Two private, 60-minute sessions. By the end of the second, you can have an initial Digital Twin of your own organization." It used to end "and a written summary of findings."
- **Opening, now two paragraphs.** Mel's direction ("Bring us one question…") is joined with the existing "Using our Digital Twin approach, we'll examine how the important parts fit together…" paragraph, because both said what the sessions do. The existing "When something isn't working in a business…" paragraph follows.
- **What's included (7 lines).** New: "Your own initial Digital Twin, which you can have by the end of the second session" and "Findings that Dr. Grant Tate personally reviews and finalizes before we share them with you". Everything else is the existing list.
- **Note under the list** adds "The Digital Twin is an initial one, not a complete, continuously maintained system."
- **How it works:** step 2 adds that the information is used to build the initial Digital Twin; step 3 says it can be in hand by the end of the second session and that Dr. Grant Tate personally reviews and finalizes the findings. Titles unchanged.
- **FAQs:** "What do we receive from the $599 assessment?" and the Snapshot comparison were rewritten. The comparison now says **"the Digital Twin Snapshot"** in full and has **no price and no "free"**.
- **Meta description:** "A focused Digital Twin Assessment: two 60-minute sessions to build an initial Digital Twin of your organization and explore one question. $599."

### Personal Assessment & Coaching ($599)
- **Opening, now two paragraphs.** The existing hook now ends "An outside perspective can help." The second paragraph names the four areas in Grant's plain language (how you tend to work with others, what motivates you, how you make judgments, the professional skills you've developed) and then says "You'll have two private coaching sessions with a certified assessment specialist. In each 60-minute conversation…".
- **What's included (5 lines):** professional assessments in four areas; the guided workbook; two private, 60-minute coaching sessions with a certified assessment specialist; **one line** for "A summary of your assessment results and practical next steps you can follow on your own" (this replaces the separate "individual development summary" and "personal development plan"); and the optional follow-up outline, "Additional coaching sessions are optional and booked separately."
- **Strip, closing line, step 4, the "What will I receive" FAQ and the meta description** all use the same wording.
- **Assessments FAQ** names DISC, 12 Driving Forces and the Acumen Capacity Index. It does not name the fourth, and it promises neither four separate reports nor that fees are covered. DISC and 12 Driving Forces now appear only in that FAQ, not in the included list.
- **AI Guide FAQ** no longer says "Grant's interpretation of their findings". The meeting only established that he can contribute when needed. The page never says Grant leads either session or signs off on a summary.

### AI Workflow Design & Coaching ($799)
- **Whole-job framing** throughout: Mel's opening, then one short paragraph saying nobody has to arrive with a process already chosen.
- **"Talk to us"** is the label of the button in the strip beside the price and opening. There was already a button there ("Request Workflow Design"); it now carries a separate top label, so there is still one button. The closing button keeps "Request Workflow Design". Both open the form with this offer selected.
- **What's included (5 lines):** Mel's four lines, then the **restored** "A written action plan for applying what we discuss to your work". The FAQ "What is included in the $799 engagement?" lists it too, so the page agrees with itself. The strip and closing summary were left as written (they say what the sessions cover).
- **How it works:** three steps from the brief.
- **Live testing is not promised.** Step 3 says we identify a practical place to use AI and what you would want to review yourself. Nothing says we try, pilot or test it together, or between sessions, and "plan to test" stays out. The new test keeps that line and allows the written plan.
- **FAQs:** all six carry the whole-job framing. "What kinds of workflows can we work on?" became "Do I need to arrive with a process in mind?"
- **Meta description:** "AI workflow design and coaching for professionals. In two private sessions, look at your whole job and where AI can help you use your strengths. $799."
- **Outside these four pages:** the AI Integration service page sentence now reads "looks at your whole job and where AI could help you use your strengths" instead of "focuses on improving one existing workflow".

### Staying Relevant in an AI-Driven World ($99 / $599)
- **Headline:** exactly "Make your expertise count in an AI-driven world."
- **Opening, now two paragraphs.** Mel's paragraph, then the idea that someone can still have valuable judgment and knowledge while colleagues become less likely to ask for it. The old closing paragraph ("We created this workshop to help you take a closer look…") was dropped because the first paragraph already says it. The page does not name or link the "Are You Invisible?" piece and has no invented quotation; the only quotation is the workday prompt.
- **Workshop:** $99 **per participant**, 90 minutes, **online**, February 18, 2027, 11:00 AM ET, the discussion prompt "What does a typical workday look like for you?", a guided exercise, and a personal action plan to take back to work. A new FAQ, "Do I need to be active on social media to take part?", uses Mel's words exactly.
- **$599 Personal Relevance Analysis:** keeps its published terms (two 90-minute sessions and a written professional positioning plan). **The line saying what the plan contains was removed.** The page published on 2026-11-27 had only "A written professional positioning plan with recommended next steps". The words "where to focus, what to develop, and how to communicate the value you bring" were added in the 2026-12-01 draft, so they came out. They are on the live page today and leave it when this revision is deployed. The line now reads "A plan written for you, to help strengthen your professional position."
- **Still an inquiry.** Both buttons are inquiries, and the page says an inquiry does not reserve a place.

## Existing public promises that still need Grant's decision

| Page | Exact wording | Status in this revision |
|---|---|---|
| Digital Twin | "A written summary of our findings, including what the evidence supports and what still needs to be verified" (What's included); "…and you receive the written summary" (step 3); "we provide a written summary of our findings and recommended priorities" and "We also provide a written summary of findings and recommended next steps" (two FAQs). The 2026-11-27 page promised the same. | **Preserved, not extended.** Removed only from the strip and the meta description so the Digital Twin leads. |
| AI Workflow | "A written action plan for applying what we discuss to your work" (What's included and the FAQ). The 2026-11-27 page said "A written action plan with recommended tools, steps, and checkpoints"; the live page says "A practical written action plan… how to evaluate whether the change helps" and "Leave with a plan to test". | **Restored as one short line**, with the contents description left out. "Plan to test" stays out. |
| Personal | The old "An individual development summary" ("A written synthesis of relevant assessment insights, reflections, and recommended development priorities") and the new personal plan. | **Combined** into one line. The workbook and the AI Guide (still only "intended" and "once available") are earlier proposals the meeting did not confirm. |
| Staying Relevant | "A written professional positioning plan with recommended next steps" and "two private, 90-minute sessions". | **Preserved** as published. The contents line was removed. |

One more, so nothing is hidden: the other short sentences under each Personal Relevance Analysis line (for example "Sessions built around your own role, career, and circumstances.") were also added in the 2026-12-01 draft. They describe the sessions rather than the plan, so I left them, but Grant has not seen them.

## Questions for Grant

**Digital Twin Assessment**
1. Are the findings delivered **separately** from the initial Digital Twin, or **as part of it**? And is "a written summary" the same thing as the findings you review and finalize, or a second deliverable?
2. What form does the initial Digital Twin take (a document, a diagram, a working model)? The page does not say.
3. Who qualifies for **complimentary access to the Digital Twin Snapshot**? The Digital Twin page names the Snapshot with no price and does not say "free", because production still describes it as "a complimentary resource for participants in today's event" (checked 2026-12-02).

**Personal Assessment & Coaching**
4. What is the **exact name of the fourth assessment**? (Likely TTI DNA, Competencies. Not confirmed, not on the page.)
5. Are **all assessment fees covered by the $599**, including licensing? The page says nothing about fees.
6. **How does the AI Guide use the results?** The page only says it helps organize the client's own reflections. It never says the Guide sees the actual assessment results.
7. Is "a summary of your assessment results and practical next steps" **one document**, and who reviews it? Do you lead either session, or contribute when needed? The page says neither.

**AI Workflow Design & Coaching**
8. What must the **written action plan** contain? The page now says only "for applying what we discuss to your work".
9. Will clients **try an AI-assisted task with you during the engagement**? The page does not promise it.

**Staying Relevant**
10. Can someone **book the Personal Relevance Analysis without attending the workshop**? The page is silent.
11. What does the **written professional positioning plan** contain? The page now says only that it is written for the client to help strengthen their professional position.
12. Still open from before (in `staying-relevant-grant-review.md`): capacity, who leads, how registration will work, and whether the analysis is available now.

## Carousel graphic: done (2026-12-02)

The Staying Relevant slide in the popup carousel now prints the page headline, "Make your **expertise** count in an AI-driven world." It used to print "Make your Experience count in an AI-Driven World".

- **How.** Mel's source PNG (`/Users/d3vmelo/Downloads/AI-Driven Experience in the Mountains.png`) was edited in place. Only lines 2 and 3 of the headline were replaced ("expertise count" and "in an AI-driven world."). The old words were filled from the flat dark background, and the new words were set in Montserrat. Montserrat matches the artwork's own lettering: laid over the unchanged first line, the letterforms coincide (about 0.88 overlap). Weight, size and line tracking were measured from the existing lines. The photo, crop, line 1 ("Make your", including its curled "y"), "BBTx CONSULTING", the red shapes, "From $99" and "VIEW DETAILS" are untouched: a pixel comparison found 0 changed pixels outside the headline's lines 2 and 3.
- **Files replaced, at their existing sizes** (same export recipe as before; it reproduced the old files byte for byte from the unedited source):

| File | Size |
|---|---|
| `public/promo/engagement-01-staying-relevant.webp` | 679 x 568, 62 KB |
| `public/promo/engagement-01-staying-relevant@2x.webp` | 1358 x 1135, 120 KB (limit 200 KB) |

- **Alt text** in `lib/promo/engagements.ts` now says "Make your expertise count in an AI-driven world.", and the assertion in `tests/offerings/offerings.test.mjs` pins it, the two image dimensions and the size limit.
- **One thing to know.** The curled tail of the "y" in "your" (an artifact of the original artwork) ends in a small ball. It used to double as the dot of the "i" in "Experience". It is still there, above "expertise", and does not touch any letter. If it bothers anyone, regenerate the banner.

## Verification (2026-12-02)

Before release (the live-site checks are in the release report, not here):

- `npm test`: 198 of 198 pass. Guards checked against bad wording (the live-testing guard flags "We'll test it together", "Leave with a plan to test" and similar).
- `tsc --noEmit` and ESLint on the touched source files: clean.
- `next build`: passes; all four `/offerings/*` routes prerender.
- The two re-set carousel images were decoded and inspected at 1x and 2x: the headline reads correctly and is legible, and outside the headline the images are as faithful to the untouched photo as the old ones (PSNR 38.0 dB at 1x and 41.1 dB at 2x, against 38.0 and 41.2 before).
- Headless Chrome (Google Analytics blocked, the contact form never submitted) at 390 and 1440 px on all four pages: no horizontal overflow, one h1, FAQ structured data matching the visible FAQs, and each inquiry button, including "Talk to us", opening the form with the right offer selected.

**Not checked:** a real phone, Safari, Firefox, a screen reader.
