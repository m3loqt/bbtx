# Third-party Claude skills used in this project

Installed 2026-11-19 into `.claude/skills/`. Each was read and scanned before
installing. They are Markdown only: no scripts, executables or hooks.

## Installed

| Skill | Source repo (MIT) | Commit | Notes |
|---|---|---|---|
| `seo-audit` | github.com/coreyhaines31/marketingskills | `73573e9` (2026-11-17) | `evals/` fixtures left out |
| `ai-seo` | github.com/coreyhaines31/marketingskills | `73573e9` | `evals/` fixtures left out |
| `schema` | github.com/coreyhaines31/marketingskills | `73573e9` | `evals/` fixtures left out |
| `seo-local` | github.com/AgriciDaniel/claude-seo | `468ed5b` (2026-11-15) | Four reference files copied in from the repo's `skills/seo/references/` and the eight `${CLAUDE_PLUGIN_ROOT}/skills/seo/references/` paths changed to `references/`. This is the only edit to upstream text |

Each skill folder carries the upstream MIT `LICENSE`.

## Checked before installing

- No download-and-run commands, no `eval`/`exec`/subprocess use, no credential
  or environment-variable access, no hidden or bidirectional Unicode, no
  instructions to conceal anything from the user. The only commands in the text
  are examples (`curl -I`, `npx is-agentic ...`) that Claude would show, not run.
- Advice matches the project rules in `CLAUDE_SEO_AEO_ADDENDUM.md`: the skills
  themselves warn against doorway or swappable city pages, fabricated mentions
  and review gating.
- `.claude/product-marketing.md` makes the marketingskills read this project's
  rules first. The addendum still wins over any skill.

## Added 2026-12-01: conversion-copy skills from marketingskills

Installed from github.com/coreyhaines31/marketingskills at commit `2bf95ed` (2026-11-26, MIT),
for writing and judging conversion copy on the offering pages: `copywriting`, `copy-editing`,
`cro`, `marketing-psychology`, `offers`, `product-marketing`. `seo-audit`, `ai-seo`, `schema`
and `copywriting` were replaced by this commit's versions; `copywriting` was an older copy
tracked in git since the site-redesign commit. Old copies were backed up outside the repo.

The whole pack (53 skills) was first read and searched for shell, network, encoding and
instruction-override phrasing: only documented `curl` examples, no hooks, no `allowed-tools`
or permissions front matter. Only the skills above were kept; the other 42 were removed again
because this workflow does not need them and no more third-party files should sit in the repo.
Each kept folder carries the MIT `LICENSE`, contains Markdown only (no scripts, no assets),
and the `evals/` fixtures were left out.

Not installed from this repo: `conversion-tracking` (Tag Manager recipes, ad pixels, Python and
JS snippets), `reverse-engineer-marketing` (a 1,777-line Node script with outbound requests),
and everything else listed in the pack except the six above.

Skills only change how Claude advises and writes. `CLAUDE_SEO_AEO_ADDENDUM.md` and
`.claude/product-marketing.md` still override them. They have no authority over what is true
about the offering: copy on the offering pages stays "existing site copy" until Grant has
approved it, and nothing here counts as Grant-verified.

## Looked at and not installed

| Skill | Why not |
|---|---|
| `conversion-tracking` (marketingskills) | Built around Tag Manager recipes and ad-platform pixels (Google Ads, Meta, LinkedIn, TikTok). The site uses plain GA4 `gtag` and has neither. 100+ files including Python builders and about 40 injectable JS snippets, for little fit |
| `seo-drift` (claude-seo) | Needs the full plugin: its Python scripts, a SQLite store in `~/.cache`, and the repo's hooks. The IndexNow change-detection and the test suite already cover most of this |
| `geo-seo-claude`, `Illyism/seo-skills` | Not reviewed in depth. The first ships install scripts and Python; the second has no license |

## Caveats

- Benchmarks of SEO skills (`s77sh/claude-seo-skills-benchmark`, `aleclindz/seo-skill-bench`)
  are small and mostly single-run, and plain Claude scored close to the packs.
  Treat these as helpers, not authorities.
- Skills only change how Claude audits and advises. They do not change the site.
  Anything they recommend still goes through the addendum and the task workflow.

## Updating or removing

Re-vet before updating: pull the upstream repo into a scratch folder, diff
against the installed copy, and rescan. To remove, delete the four folders in
`.claude/skills/` and `.claude/product-marketing.md`.
