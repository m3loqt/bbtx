# Driving Forces page: SEO and AEO review (2026-12-15)

Status: PARTLY IMPLEMENTED on the local draft (2026-12-15, Mel's go-ahead). Sections 1 to 8 are the original proposal, kept as written; section 9 records what was built, the before-and-after copy, the technical review and what still blocks publishing. All copy is `[Draft]` and needs Grant's approval. The page is still a draft (`lib/assessments/status.ts`), `noindex` until published, and a 404 on the live site.

Method: OpenSEO (US market, project BBTx Consulting): keyword research, 10 live Google SERPs, domain competitors, page scrapes; Google Search Central changelog for the FAQ finding. Volumes are DataForSEO estimates, not clicks. Run 2026-12-15, 311 credits (8,696 to 8,385).

## 1. What people actually search (US, monthly)

| Query | Volume | KD | Note |
| --- | --- | --- | --- |
| 12 driving forces assessment | 30 | 0 | CPC $24.14: coaches and resellers bid on it |
| 12 driving forces | 10 | 36 | |
| driving forces assessment / test | under 10 | n/a | no measurable demand |
| tti success insights | 590 | 17 | navigational (TTI's own brand) |
| tti success insights assessment | 170 | 9 | |
| tti disc assessment | 260 | 0 | |
| motivators assessment | 170 | 0 | CPC $6.59 |
| motivation assessment | 170 | 0 | |
| what motivates me | 720 | 0 | free-quiz intent |
| what motivates me at work | 140 | 0 | free-quiz intent |
| personal values assessment | 1,000 | 13 | free-quiz and academic intent |
| career values assessment | 110 | 5 | |
| career change assessment | 170 | 52 | |

Reading: the exact instrument name has about 40 searches a month in total. This page is a conversion page for people who already know the name or arrive from a referral, not a traffic page. The larger adjacent terms (what motivates me, personal values assessment) are served by free quizzes (findmojo, seemypersonality, leadershipiq, careeronestop); a paid, consultant-led page should not chase them.

## 2. Who ranks for "12 driving forces assessment"

Top 10: TTI (ttisi.com), TTI Australia, TTI's 12drivingforces.com microsite, SHRM vendor directory (TTI's listing), then five independent practitioners: AllOne Health (consulting firm), CEO Coaching International, leadskill.com, belivecoach.com (individual coach), jeannehamra.com (coach blog). For "driving forces assessment coaching", CEO Coaching International is #1 and BeLIVE #4.

So an independent practitioner can reach page 1 for the branded term. Owner pages (TTI) cannot be beaten and should not be the goal.

## 3. Competitor comparison

| | TTI owner page | BeLIVE (coach) | Our draft |
| --- | --- | --- | --- |
| Words | 1,457 | 506 | about 830 |
| H1 names the instrument | yes | yes | no ("What drives you in an AI-enabled world?") |
| Definition in the first sentence | yes | yes ("why you do what you do") | no (offer line, definition sits in FAQ 1) |
| Names TTI | n/a | yes | no |
| Names the six areas (Knowledge, Utility, Surroundings, Others, Power, Methodologies) | yes, table | yes, list | in the track only |
| Origin (Spranger 1928, TTI 2015) | yes | no | no |
| Sample report | yes (public PDF) | no | mockup, not authentic |
| Named reviewer and "last updated" | yes (PhD, dated) | no | none |
| Offer stated plainly | n/a | yes: assessment plus 50-minute debrief with certified coach | draft terms, unapproved |
| FAQ on page | yes | no | yes (5) |
| Schema | WebPage, Breadcrumb, Org (no FAQPage) | none | Service, Breadcrumb, FAQPage |
| In-body internal links | 11 | 0 | 0 |
| Image alt text | all present | 9 of 9 missing | present |

Their weak points: BeLIVE is thin, has no schema, no alt text, no FAQ, no internal links. Most practitioner pages are generic "leadership, teams, hiring" and say nothing about experienced people whose work is changing. Our angle (readers 45 to 65, work changing because of AI, a skeptical tone, "what it cannot tell you") is not taken by anyone in the top 10. That is the real differentiator and it is already on the page.

Our weak points: no named instrument owner, no origin, no definition-first opening, no author or date, no sample report, no in-body links, and an offer that overlaps the live Personal Assessment & Coaching page (see 6).

## 4. Industry facts checked (and what they change)

- FAQ rich results: verified in Google's own changelog. They stopped appearing on May 7, 2026; Search Console reporting ended June 2026, API in August 2026. FAQPage markup is harmless but earns nothing in Google. TTI's own page ranks #1 without it. Keep the visible FAQ (it is useful content and the PAA questions match it); do not spend time on the markup.
- AI answers (ChatGPT, Perplexity, Google): the sources I found are vendor blogs and I could not verify a primary one, so treat as directional only. The consistent advice is a definition-first passage, a named human with a date, first-hand evidence and third-party mentions. TTI's page does all of this.
- A "Certified [Service] by [Reseller]" title pattern appeared in the research. REJECTED: it would make a credential claim that the repo rules forbid until Grant confirms it.
- Trademark: 12 DRIVING FORCES is a USPTO registered mark (Reg. 7147907, TTI Success Insights, Ltd., registered Aug 29, 2023; earlier Reg. 5014800, Target Training International, renewed). TTI's partner guidelines (a 2018 copy on a partner site; confirm the current one with TTI) ask for the (R) on first use per page and an attribution paragraph. TTI's partnership page says certification is not required for most assessments, and 12 Driving Forces certification classes run about every six weeks.

## 5. Proposed changes (ranked)

Unblocked: wording only, no new claim.

1. Meta description: "The 12 Driving Forces® motivation assessment with a private debrief. See what energizes you at work and what wears you down, as your work changes." (146 characters; uses "motivation assessment", 170 searches a month, and TTI's own category term). Keep the title "12 Driving Forces Assessment & Coaching": it already leads with the instrument name.
2. FAQ 1 answer: lead with the definition and add the ranking caveat from TTI's own page. Draft: "It is a motivation assessment that measures what motivates you: six areas, each with two sides, which makes twelve driving forces. It ranks your drivers against each other, not against other people, so it is not a test you pass or fail."
3. New FAQ "What are the 12 Driving Forces?": answers the People Also Ask question and names the six areas. Draft: "Six areas of motivation (Knowledge, Utility, Surroundings, Others, Power and Methodologies), each with two opposing sides. Together they show what energizes you and what wears you down." About 35 words.
4. Link "See what a report looks like (TTI's sample, PDF)" to TTI's public sample report. An outbound link to the owner's own marketing PDF needs no permission and is the cheapest trust signal, and it avoids relying on the mockup.
5. Image `alt` and the H1 stay as they are. Do not rewrite the Grant-approved headline for keywords: the exact term has almost no demand and the headline is the differentiator.

Needs Grant (gate):

6. Name TTI Success Insights as the publisher, with the registered-mark line: "12 Driving Forces® is a registered trademark of TTI Success Insights." and a one-sentence origin ("created by TTI Success Insights in 2015, building on Eduard Spranger's 1928 work on values"). Requires Grant to state BBTx's actual relationship to TTI (partner, certified, or neither) so the wording is true. Until then the page says nothing about TTI, which hurts the branded queries (tti success insights 590, assessment 170).
7. Practitioner line and credentials ("Led by ...", "certified in ..."): only with Grant's confirmed facts. BeLIVE's offer line "assessment plus 50-minute debrief with a certified coach" is what a competing buyer sees; ours must be equally concrete once terms are approved.
8. A named author, "Reviewed by" and "Last updated" line, as TTI does. Only with a real reviewer and a real date at publish.
9. Offer terms (price, sessions, length): already tracked as proposed terms. Add `offers` to the Service schema only after approval.

Structure and links:

10. In-body internal links, none live today. Candidates: Personal Assessment & Coaching (exists), About (Grant). Do not link `/assessments` while the collection page is a draft (dead end). Add links in the same change that publishes their targets.
11. Breadcrumb JSON-LD lists `/assessments`. If Driving Forces publishes before the collection page (status.ts allows it), that breadcrumb points to a 404. Fix before publishing: drop the middle crumb, or publish the collection page first.
12. One supporting article, not several pages: "Driving Forces and DISC: what each tells you" (answers a People Also Ask style query and a question the page already answers briefly). Only if Grant will write or approve it. No city or keyword-variant pages.

## 6. Risks to settle before publishing

- Overlap with the live Personal Assessment & Coaching page: that page already sells "two private 60-minute coaching sessions with a certified assessment specialist" for $599, and one of its four assessments is the motivation one. The Driving Forces draft proposed the same price and the same two sessions. **Updated 2026-12-15 (Mel):** the standalone engagement is now proposed at $299 with one 60-minute private debrief with Grant, so the two differ in price, sessions and scope, and the draft page now shows the live engagement as an inset under the standalone offer, with a link to it. Both figures for the standalone are still provisional until Grant approves them; the live offering is unchanged.
- Word budget: the page is at 541 words locally (about 512 published) against a 500-word budget. Items 2, 3 and 6 add about 80 words, so cut an equal amount elsewhere.
- The mockup hero image and report visual are unapproved (existing gates).

## 7. How to measure (after publish)

Search Console: impressions and clicks for queries containing "driving forces", "tti", "motivators assessment", by page. Expect tens of impressions a month, not hundreds. GA4: inquiries from this URL (`Ask about the assessment`). Check Google's AI Overview for "12 driving forces assessment" at 30 and 90 days to see whether the page is cited. Realistic goal: page 1 below the TTI properties for the branded term, and a steady trickle of qualified inquiries.

## 8. Not done (as of the proposal; section 9 is what was done afterwards)

No site edits, no OpenSEO project changes (no saved keywords, reports or research log entries), no external actions.

## 9. Implemented on the local draft (2026-12-15)

**Decisions this followed (Mel, 2026-12-15).** Driving Forces is a conversion page, not a traffic page; the positioning (experienced professionals, work changing in an AI-enabled world) is kept and nothing was bent to fit a keyword. Confirmed about Grant: Dr. Grant Tate personally conducts every assessment debrief; his designation is "Certified Assessment Specialist"; TTI Success Insights is the assessment's developer. Not confirmed: the licensing arrangement with TTI and TTI's own credential terms, so nothing on the page says "TTI certified", "partner", "authorized", "accredited" or "licensed" (a test enforces it). No further OpenSEO credits were spent (total stays 311).

### 9.1 Meta description: three versions compared

| | Version | Characters | Verdict |
| --- | --- | --- | --- |
| A | The 12 Driving Forces® motivation assessment with a private debrief. See what energizes you at work and what wears you down, as your work changes. | 146 | Good keyword and benefit; no person, so it is the same line any reseller could write. |
| B | Explore the 12 Driving Forces® motivation assessment with a private debrief by Dr. Grant Tate, Certified Assessment Specialist. | 127 | Names the person; "Explore" is filler and the page's angle (work is changing) is gone. |
| **C (used)** | The 12 Driving Forces® motivation assessment with a private debrief by Dr. Grant Tate, Certified Assessment Specialist. For when your work changes. | 147 | B's difference, without the filler, ending on the page's own angle and the hero's words. The first 120 characters (what a phone result shows) hold the keyword, "private debrief" and his name. |

Title ("12 Driving Forces Assessment & Coaching") is unchanged. The H1 was unchanged here, then changed later the same day (see 9.7). The description also feeds Open Graph and Twitter. No price, session count or length. The Service markup has its own line, "The 12 Driving Forces® motivation assessment with a private debrief by Dr. Grant Tate.", without the designation, so nothing is marked up as a credential.

### 9.2 Before and after

| Where | Before | After |
| --- | --- | --- |
| Meta description | The 12 Driving Forces assessment with personal coaching: understand what motivates you and how it relates to the way your work is changing. | Version C above. |
| Hero line | The 12 Driving Forces® assessment and a private debrief, for when your work changes. | The 12 Driving Forces® assessment and a private debrief with Dr. Grant Tate, for when your work changes. |
| 3a introduction (the definition, in the section that explains the six areas; no new block) | The 12 Driving Forces® assessment looks at why you do what you do: six areas of motivation, each with two sides. | Developed by TTI Success Insights, the 12 Driving Forces® assessment explores the underlying motivations that influence your behavior, decisions and engagement at work. (Mel's sentence, word for word.) |
| Section 5 description | A personalized understanding of what motivates you, with professional guidance on applying your insights to your work. | A personalized understanding of what motivates you, reviewed with you personally by Dr. Grant Tate, a Certified Assessment Specialist. |
| Section 5, under the picture | nothing | "View a sample assessment report" (text link, new tab) and, in grey, "Official TTI sample, PDF". Links to TTI's own seven-page sample. |
| FAQs | 5 | 8 (below) |
| Collection page, profile paragraph | ...leadership and personal growth. | ...leadership and personal growth. As a Certified Assessment Specialist, he conducts every assessment debrief himself. |

The eight questions, in reading order (each answer is 50 words or fewer):
1. **What is the 12 Driving Forces assessment?** (replaces "What does the assessment measure?") It is a motivation assessment developed by TTI Success Insights, from Eduard Spranger's 1928 work on human values. It looks at why you act, not how you behave or how skilled you are. There is nothing to pass or fail.
2. **What are the 12 Driving Forces?** (new) Six areas of motivation: Knowledge, Utility, Surroundings, Others, Power and Methodologies. Each has two opposing sides, which makes twelve driving forces. Your report puts all twelve in your order, which makes the strength of each relative to your others. It also shows how your scores compare with the wider population. (The twelve names are not repeated; the track shows them.)
3. **Who will help me understand my assessment results?** (new) Dr. Grant Tate, a Certified Assessment Specialist, reviews your results with you personally. You go through your report together, including anything you disagree with, and connect what you find to the way your work is changing. Links: About Dr. Grant Tate (`/team/grant`), One-to-one coaching with Dr. Grant Tate (`/coaching`).
4. How is it different from DISC? (unchanged)
5. **How is this different from Personal Assessment & Coaching?** (new) Personal Assessment & Coaching is broader. It looks at how you work with others, what motivates you, how you make judgments and the skills you have developed. This one focuses on what motivates you and how that relates to your changing work. Links: Personal Assessment & Coaching, and All assessments (only where the collection page can be visited).
6. **Will it tell me whether AI will replace my job?** (refined) No. It cannot predict that, and neither can we. The assessment measures motivation. It does not measure AI readiness, diagnose anxiety, predict career success or determine job risk. In your debrief, we connect what drives you to the way your work is changing. (This is where the established method and BBTx's use of it in a changing workplace are told apart.)
7. How long does it take, and how will I receive my results? (unchanged)
8. Can my organization arrange this for a team? (unchanged, plus a link to Organizational Assessment & Analysis.)

Why question 5 is there: it serves a prospective client who has seen the live Personal Assessment & Coaching page, and it is the in-page answer to the offer-overlap risk in section 6. It adds no keyword-only question.

**Facts checked against TTI's own documents (2026-12-15, no OpenSEO credits).** TTI's assessment page (last updated 3 August 2026) says the assessment was created by TTI Success Insights in 2015, traces to Spranger's 1928 work, has six dimensions (Knowledge, Utility, Surroundings, Others, Power, Methodologies) each with two opposing drivers, and "ranks drivers within a person, not against a population". TTI's seven-page sample report is consistent with that and also has an "Areas for Awareness" page ("See how you compare to the rest of the population", with extreme, passionate, mainstream and indifferent scores), which is why answer 2 says both: the twelve are ranked within you, and the report also shows a population comparison. All six area names and the twelve force names on the page match TTI's table. Nothing claims the assessment measures AI readiness, predicts success or diagnoses anxiety.

### 9.3 Technical SEO review

| Item | Result |
| --- | --- |
| Canonical | `https://www.bbtx.ai/assessments/driving-forces`, correct and unchanged. |
| Title, description, Open Graph, Twitter | Updated as in 9.1. The social card image is still `/assessments/og/driving-forces.jpg`, a photo of an unidentified man in glasses: its owner is unconfirmed, so it is a publish blocker (`hero.photoConfirmed`). |
| Breadcrumb JSON-LD | **Fixed.** It always listed `/assessments`, which is a 404 if Driving Forces publishes first (the status file allows that order). The "Assessments" crumb now appears only where the collection page can be visited. Verified on three production builds (below). |
| Service JSON-LD | Description matches the visible page; provider is the Organization. No offers (until terms are approved), no ratings or reviews, no credential or "knowsAbout" markup, no AI-specific markup, no Person node (the Organization already names Grant as founder). A test fails if any of those appear. |
| FAQPage JSON-LD | Matches the 8 visible questions and answers. Kept because it is harmless and the answers are useful as text; no effort was spent on it for rich results (Google stopped showing them on 7 May 2026). |
| Image alt text | Hero booklet: "An open book on a wooden desk beside a coffee cup, with the title Driving Forces Assessment on its left page" (promises no printed booklet). Report picture: "Design mockup of a 12 Driving Forces report..." (a test keeps it from claiming to be TTI's sample). Social card: describes the photo. |
| Sitemap | Lists each assessment page only once its status is "published". Verified: no entries in the draft build. |
| Draft indexing | `noindex, nofollow` until published; in a normal build both routes return 404 with no nav, footer, sitemap or cross-link entry. Verified. |
| Internal links (new, in the FAQ answers) | `/team/grant`, `/coaching`, `/offerings/personal-assessment-coaching`, `/services/organizational-assessment` (all 200 on the production build), and `/assessments` only where it is visible. No generic related-links block. |
| External links | TTI sample report PDF: 200, `application/pdf`, 4.0 MB, last modified 12 June 2025. Pew, Gallup and Fortune source links: 200. |
| `llms.txt` | Has no assessment entry. Add one in the change that publishes the page, not before. |

**Production builds, three states.** Each was built and served on port 3100, then stopped; the status file was restored byte for byte afterwards.

| State | Driving Forces page | `/assessments` | Breadcrumb | Sitemap | Other pages linking into assessments |
| --- | --- | --- | --- | --- | --- |
| Both draft (as the repo is) | 404 | 404 | n/a | no assessment URLs | none |
| Driving Forces published, collection draft | 200, indexable, canonical correct | 404 | Home, page (no dead crumb) | Driving Forces only | only `/coaching` links to Driving Forces; nothing links to `/assessments` |
| Both published | 200 | 200 | Home, Assessments, page | both | nav and footer on every page |

Reading: Driving Forces can publish on its own without a broken crumb or a link to a 404. In that state it has exactly one inbound internal link (the line on `/coaching`) plus the sitemap, because the nav and footer entries belong to the collection page. If the page is meant to be found, publish the collection page with it.

### 9.4 Offer differentiation (commercial, not only SEO)

Differentiated for now by purpose, in the page's own words: Driving Forces is a focused look at what motivates you and how that relates to your changing work; Personal Assessment & Coaching is broader (how you work with others, what motivates you, how you make judgments, your skills), as its live page already says. The live Personal Assessment & Coaching offering was not changed, and no deliverable was invented to manufacture a difference. Still open for Grant: the standalone price, session count and length are proposed as the same $599 and two sessions as the live offer, which cannot both stand once both pages are public.

### 9.5 Remaining publication blockers

1. Grant approves the `[Draft]` copy (`draftCopyApproved`), including every line in 9.2.
2. Grant approves the proposed terms: fee, sessions, session length, questionnaire time, response time (`termsApproved`; the publish test also needs `engagement.fee`, `sessions` and `duration`).
3. Grant confirms the licensing arrangement with TTI and TTI's own credential terms, and whether "Certified Assessment Specialist" may appear in the public metadata next to TTI's instrument. The designation was added to this page and the collection page only; the live `/team/grant` profile was not changed.
4. The TTI trademark and attribution line ("12 Driving Forces® is a registered trademark of TTI Success Insights"). The first use of the mark on the page already carries the ®, and the definition names TTI as the developer, but TTI's partner guidelines (a 2018 copy; confirm the current one with TTI) ask for an attribution paragraph. Where it goes (footer, or under the FAQ) is a decision.
5. Image approvals: the hero booklet (staged mockup with invented page text, shows a printed book), the report picture in "What you get" (BBTx mockup with TTI's logo and invented scores, now sitting above a link to TTI's real sample, which makes the difference visible), and the social card photo.
6. The offer overlap with Personal Assessment & Coaching (9.4).
7. A reverse link from the Personal Assessment & Coaching page to this one was not added, to leave the live offering untouched. Add it in the publishing change, as a conditional link like the one on `/coaching`.
8. Manual, after publishing: submit the URL in Search Console, add the `llms.txt` entry, run the measurement in section 7.

### 9.6 Validation

`tsc` clean; eslint clean on the assessment files; 242 tests pass (2 new: the SEO and credibility pass, and the internal-link gating); production build passes in all three states above; rendered at 1440, 1024, 768 and 390px with no sideways overflow.

One regression was found and fixed on the way: a two-sentence definition in 3a made the introduction six lines at 1100px and pushed the first pair's text 10px past the pinned frame. It is now Mel's one sentence, and the pinned circles' size formula leaves 40px more for the head (windows under 780px tall get circles about 40px smaller; 780px and taller are unchanged). One pre-existing observation, not from this change: at 1024px the offer column is about 134px taller than the report picture.

### 9.7 Headline made straightforward (Mel, 2026-12-15, later)

Mel felt the H1 read like an article and asked whether a plain headline is better for visibility. It is, by a small margin. The change was made on the local draft and deployed the same day (Mel: "push to live now"); Grant has not yet approved the wording, so it joins the open checks in OPEN-013.

| Where | Before | After |
| --- | --- | --- |
| H1 | What drives you in an AI-enabled world? | 12 Driving Forces® assessment and coaching |
| Line under the H1 | The 12 Driving Forces® assessment and a private debrief with Dr. Grant Tate, for when your work changes. | What drives you in an AI-enabled world? A private debrief with Dr. Grant Tate, for when your work changes. |

- **Why:** the H1 is the page's on-screen label, and Google says it can use headings to write the title link. Both pages that rank for the term put the instrument in the H1 (section 3), and this page's title already led with it. The page now says what it is before it says what is different about it.
- **What it will not do:** the exact term has about 40 searches a month, so this is a clarity and consistency fix, not a traffic lever. There is no data here showing that question headlines rank worse.
- **Differentiator kept:** Grant's approved question is unchanged, word for word. It now opens the line under the H1 and is still the Assessments menu card's text and the collection page's feature heading.
- **Reverses section 5, item 5** ("the H1 stays as it is"): that advice protected the differentiator, and moving it under the name does that without leaving the name out.
- **Mark:** the ® is on the headline, which is first use on the page, and is set as a superscript. The line under it no longer repeats it.
- **Still needs Grant:** the headline and the reworded line are [Draft] and part of `draftCopyApproved`.
- **Layout:** the name holds on one row from 1280px up (three rows in total, as before). Below 1280px, and on phones, it wraps after "12 Driving".

