# Eugene Zhou — Design System

A modular design system for **biotech strategy consulting**. It exists to produce
executive-grade, scientifically literate deliverables: indication go/no-go assessments,
epidemiology and patient-journey narratives, competitive landscapes, market models, and the
strategic frameworks that support portfolio decisions.

The system is **portfolio-modular** on two independent axes. **Brand kit** (`data-brand`) sets the
foundations — palette, neutrals, fonts, logo, radii, shadow (two ship: `meridian`, `helix`).
**Therapeutic-area theme** (`data-theme`) is an orthogonal accent re-skin — flip one attribute and
a psoriasis immunology deck and an oncology deck share identical structure and read as one firm.

> **Note on provenance.** No brand, codebase, or Figma file was supplied for this system.
> "Eugene Zhou" is an **original brand created from scratch** for this purpose — a
> fictional consulting firm. The name, mark, palette, and type pairing are all proposals,
> meant to be adjusted to your real firm. See **How to customize for your firm** at the end.

---

## Open source

MIT licensed (© 2026 Eugene Zhou) — see [`LICENSE`](LICENSE). Fork it, rebrand it, ship decks
with it. It's **platform-agnostic**: every slide archetype ships as a portable, static
`.html` seed that renders in any browser with **no runtime and no build step**, so any coding
agent — Claude Code, Codex, Gemini, Llama, plain shell — can author on-brand exhibits from it.

## Using this as a skill (at work, with any agent)

`SKILL.md` is a `user-invocable` Agent Skill. To make it available to Claude Code:

```bash
# clone (or symlink) into your Claude skills dir
git clone https://github.com/<you>/biostrategy-design-system \
  ~/.claude/skills/biostrategy-design-system
# — or scope it to one project:
#   <project>/.claude/skills/biostrategy-design-system
```

Then invoke it (`/biostrategy-design-system`) or just point any agent at the repo — it reads
`SKILL.md` → `readme.md` and authors slides using the tokens, components, and templates here.
For Codex / Gemini / other agents, `AGENTS.md` is the equivalent entry point. Nothing about the
authoring path is Anthropic-specific (see **Two ways to build** below).

---

## What this is for
- **Consulting slides** (1280×720, 16:9) — the primary product. See `slides/`.
- **Strategic frameworks** — go/no-go scorecards, 2×2 prioritization, patient funnels,
  patient journeys, development timelines.
- **Interactive surfaces** — dashboards / configurators that reuse the same components.

The brand voice and visuals target a **board / executive-committee** audience: confident,
evidence-led, and quantitatively precise.

---

## CONTENT FUNDAMENTALS — how Eugene Zhou writes

The writing is **answer-first, evidence-bound, and quietly authoritative**. It sounds like a
senior consultant who has done the work and will not waste the room's time.

**Voice & stance**
- **Lead with the conclusion, then support it.** Slide headlines state the *insight*, not the
  topic: "Two-thirds of diagnosed patients never reach branded therapy" — not "Epidemiology
  overview." The body and exhibit prove the headline.
- **Third person and impersonal.** No "we think" / "you should." State findings:
  "The drop-off concentrates at the step into advanced therapy." Recommendations use the
  imperative or "the recommended…": "Lead with plaque psoriasis."
- **Quantified and sourced.** Numbers carry the argument and every data slide is cited in the
  footer (`Source: SEER 2024; Eugene Zhou analysis`). Hedge honestly with ranges and "est."
- **Decisive vocabulary.** Go / Conditional / No-Go. Lead / Fast-follow / Watch. Now / Next /
  Later. The system gives these words dedicated colors and components — use them literally.

**Tone & mechanics**
- Measured, not breathless. No hype, no exclamation points, no marketing adjectives
  ("revolutionary," "game-changing"). Confidence comes from specificity.
- **Casing:** Sentence case for headlines and body. UPPERCASE only for tracked eyebrows
  (`EPIDEMIOLOGY · US`) and small labels. Title Case for proper nouns and section names.
- **Eyebrows** name the analytical lens ("Decision Framework," "Patient Journey,"
  "Competitive Landscape") — one per slide, above the headline.
- **Numbers:** abbreviate at scale ($4.7B, 3.2M, 210K); keep units consistent within an
  exhibit; use tabular mono figures so columns align; "pp" for point changes, "%" for rates.
- **No emoji.** Ever. Status is carried by the decision colors and badges, not icons-as-emotion.
- **Scientific register, plain language.** Use correct terms (prevalence vs incidence,
  branded-eligible, line of therapy, MoA) but explain the "so what" in plain English. Spell an
  acronym once, then use it (IBD, PsA, MoA, KOL).

**Example moves**
- Headline: *"A crowded class, but an open lane on dosing convenience."*
- Callout (Implication): *"Even at 20% peak share, the asset clears the $500M threshold by 2031."*
- Verdict line: *"Conditional — strong biology, but the reimbursement path is unproven in EU5."*

---

## VISUAL FOUNDATIONS

**Overall feel.** Restrained, editorial, clinical. It borrows the authority of a scientific
journal (serif display, footnoted sources, tabular figures) and the discipline of a top
strategy firm (answer-first headlines, hairline structure, decisive color). Flat and quiet —
the data is the ornament.

**Color.** Cool graphite **inks** on warm **paper** (`--c-paper #F7F5EF`), with a single
**viridian** brand accent (`#0F7A6B`) and an **azure** secondary (`#1C5DA5`) for data and
structure. Decisions get a reserved three-color signal set — **go** green, **caution** amber,
**stop** red — used *only* for verdicts and status, never decoration. Charts draw from an
8-hue categorical palette and a single-hue sequential ramp. The accent is the only thing that
changes per therapeutic area (`tokens/themes.css`); everything else holds constant.

**Imagery.** The system is **largely image-free** by default — strategy decks live on data and
type, not photography. When imagery is used it should be cool-toned, clinical, and desaturated
(lab, mechanism, or patient context), never stocky or warm-glamorous. No gradients-as-decoration;
the only gradient is the subtle diagonal darkening on the section-divider accent field.

**Type.** Three families. **Source Serif 4** (Light/Regular) for display, headlines, section
titles, and pull quotes — journal authority. **IBM Plex Sans** for body, UI, labels, and most
deck text — neutral technical clarity. **IBM Plex Mono** for figures, citations, identifiers
(tabular numerals so columns align). Display tracks tight (−0.02em); eyebrows track wide
(+0.14em, uppercase). Headlines are sentence case.

**Spacing & layout.** 8px base rhythm. Slides are authored at **1280×720** with a **64px** safe
margin and an **88px** header zone (eyebrow + headline). Generous whitespace; one idea per
exhibit. Columns separated by a 28px gutter. Content is left-aligned and grid-driven.

**Borders, radii, elevation.** Structure is carried by **hairline borders** (1px,
`--border-default`), not boxes-everywhere. Radii are small and consistent (sm 5 / md 8 / lg 12;
pill for chips and badges). Shadows are **soft and low** (`--shadow-sm`…`-lg`) — used sparingly
on raised cards; most surfaces are flat with a border. No glossy or heavy drop shadows.

**Cards.** A card is a hairline-bordered surface on `--bg-raised`, radius 12, with at most a
soft shadow. The `accent` variant adds a 3px left rule in the active accent — used for
callouts / takeaways. Avoid the rounded-corner-plus-colored-left-border-only cliché beyond this
single, intentional callout pattern.

**Motion.** Minimal and functional. Standard UI transitions 120–200ms on
`--ease-standard`; slide-content reveals (when used) 600ms on `--ease-entrance` (a gentle
ease-out, no bounce). Reduced-motion and PDF/print must show final state — never animate
content in from `opacity:0` without an active-slide + reduced-motion guard.

**Hover / press.** Hover = a small background / border shift (e.g. ghost button fills with
a faint tint; nav buttons lighten). Press/active = slightly darker fill, no scale jump.
Focus = a 3px accent ring (`--ring`). Keep states subtle — this is executive software, not consumer.

**Transparency & blur.** Used only for chrome over content — e.g. the deck viewer's nav bar
(`rgba(11,26,38,.82)` + `backdrop-filter: blur`). Content surfaces are opaque.

**Dark surfaces.** `data-surface="dark"` on the ink background (`--c-ink-900`) flips text and
borders for cover and closing slides while keeping the active accent. A faint, large meridian
line-motif may sit at low opacity behind a dark cover.

---

## ICONOGRAPHY

Eugene Zhou is **deliberately icon-light** — a strategy deck earns trust with data and type, not a
decorated UI. The approach:

- **Brand mark.** The only bespoke vector is the **Eugene Zhou mark** (`assets/logo-mark.svg`,
  `assets/logo-lockup.svg`) — a chromatography trace: a minor peak and a dominant "hit" peak
  flagged at its apex with a viridian node (the signal worth pursuing). Drawn with
  `currentColor` + `var(--accent)` so it reverses on dark and
  re-skins per theme. Use the lockup on covers; the bare mark in footers and reversed on ink.
- **Status & data glyphs.** Decisions and trends use a small set of **tabular Unicode glyphs**
  rather than an icon font: `▲ ▼ —` (TrendIndicator), `●` status dots, `↓` funnel steps,
  `▼` select chevron, `×` chip dismiss. These are intentional, scoped, and tabular-aligned.
- **UI icons (recommended set):** for any richer UI (dashboards, toolbars), use
  **[Lucide](https://lucide.dev)** via CDN — thin 1.75px stroke, `currentColor`, 20–24px. It
  matches the clinical, hairline aesthetic. This is a **substitution** (no icon set was supplied);
  swap it for your firm's library if you have one.
  ```html
  <script src="https://unpkg.com/lucide@latest"></script>
  <i data-lucide="activity"></i> <script>lucide.createIcons();</script>
  ```
- **No emoji**, and no filled/duotone icon styles — they read as consumer, not executive.

---

## INDEX — what's in this system

**Foundations (root + `tokens/` + `brands/`)**
- `styles.css` — the single entry point consumers link (`@import` list only).
- `tokens/colors.css` · `typography.css` · `spacing.css` · `elevation.css` · `themes.css` · `fonts.css`
- `brands/meridian.css` · `brands/helix.css` — **brand kits** (foundations only: palette,
  neutrals, fonts, logo, radii, shadow). Selected via `data-brand`; `meridian` is the default.
  This is a separate axis from `data-theme` (the therapeutic-area accent re-skin).
- `guidelines/*.card.html` — foundation specimen cards (Type, Colors, Spacing, Brand).

**Components (`components/`)** — React primitives, bundled to `window.MeridianBiostrategyDesignSystem_c957ad`.
- `core/` — Button, Badge, Pill, Card, SectionLabel, Avatar
- `data/` — KPIStat, DecisionGauge, PhaseBar, ProgressBar, Legend, DataTable, TrendIndicator
- `content/` — Callout, Quote, SourceNote, Timeline
- `forms/` — Input, Select, Switch

Each component directory has `<Name>.jsx` + `<Name>.d.ts` + `<Name>.prompt.md`, and one
`*.card.html` specimen tagged for the Design System tab.

**Slides UI kit (`slides/`)** — 15 sample consulting slides + a blank read-out skeleton
(`_slide-template.html`) + an interactive `index.html` viewer. **These are plain, self-contained
HTML — the portable authoring path any agent can copy and render with no runtime.** See
`slides/README.md`.

**Template library (`templates/`)** — **22** populate-from-data slide templates, each with a
typed data contract and `theme`/`brand` re-skinning. The primary agentic **seed layer** for
building real read-outs (consuming projects start from a template, not a blank file). Each ships
in two forms: a `<Name>.dc.html` Design Component (Anthropic-platform only) **and a portable,
prerendered `<Name>.html` static seed that renders anywhere with no runtime** (plus
`<Name>.<variant>.html` for the multi-layout ones). **8** carry a `variant` switching between
genuinely different layouts/narratives — see the variant map in `templates/README.md`. Templates: title-slide,
section-divider, strategy-slide, exec-summary, mechanism-flow, recommendation,
disease-backgrounder, treatment-ladder, segmentation, unmet-needs, patient-funnel,
kpi-statement, voc-quote, competitive-landscape, tpp-comparison, payer-heatmap, scorecard,
strategic-matrix, revenue-forecast, npv-waterfall, sensitivity-tornado, pipeline-gantt.

**Assets (`assets/`)** — `logo-mark.svg`, `logo-lockup.svg`.

**Other** — `SKILL.md` (Agent-Skill manifest) · `AGENTS.md` (entry guide for Codex / Gemini /
Claude Code / any plain-shell agent).

---

## Two ways to build with this system

**Portable static HTML — the default, works everywhere (Codex, Gemini, Claude Code, plain shell).**
Everything except `*.dc.html` is standard CSS/HTML/React, so pick any of:
- **Start from a prerendered archetype.** Each template ships a portable static seed next to its
  `.dc.html`: `templates/<slug>/<Name>.html` (plus `<Name>.<variant>.html` for the multi-layout
  ones). Copy the `.html` sibling and edit its text/figures — it renders in any browser with **no
  runtime**, charts already baked to inline SVG.
- **Start from a blank slide.** Copy `slides/_slide-template.html` (a commented read-out skeleton)
  or any finished `slides/*.html`, link `styles.css` + `slides/slide-frame.css`, and re-skin via
  `data-brand`/`data-theme`.
- Optionally mount React components from `_ds_bundle.js`. See `SKILL.md` and `AGENTS.md` for the
  full recipe.

**On the Anthropic design platform (optional fast path).** The `templates/*.dc.html` Design
Components are populate-from-data with typed props and `theme`/`brand` re-skin — convenient *only*
on that platform, since they need its runtime. **Everywhere else, use the `.html` sibling instead**
(it's the same exhibit, already rendered).

---

## Quick start
```html
<link rel="stylesheet" href="styles.css">
<!-- tokens are now available as CSS custom properties -->
<div data-theme="oncology">
  <span class="t-eyebrow">Epidemiology</span>
  <h1 style="font-family:var(--font-display)">Headline states the insight</h1>
</div>
```
For React components, load `_ds_bundle.js` (auto-compiled) and read from the namespace:
```js
const { KPIStat, DecisionGauge } = window.MeridianBiostrategyDesignSystem_c957ad;
```

---

## How to customize for your firm

This system was built **from scratch with no supplied brand**, so every identity decision is a
clean, single-token swap. To make it yours:

1. **Brand identity.** "Eugene Zhou" is a placeholder firm. Rename it and replace the mark
   (`assets/logo-mark.svg`, `assets/logo-lockup.svg`) and wordmark with your own.
2. **Fonts.** Source Serif 4 + IBM Plex Sans/Mono load from **Google Fonts** (`tokens/fonts.css`).
   For offline / production decks, self-host licensed `.woff2` files and swap the `@font-face`
   rules. *(Flagged substitution: webfonts are CDN-loaded, and Lucide is the proposed icon set.)*
3. **Accent color.** Viridian (`#0F7A6B`) is the default brand hue — change one token
   (`brands/meridian.css`) to reskin everything.
4. **Therapeutic-area themes.** Six ship (`immunology, oncology, rare-disease, neuroscience,
   cardiometabolic, hematology`) in `tokens/themes.css` — add, remove, or recolor to match the
   areas your portfolio spans.
5. **Scope.** Add slide archetypes, components, or a branded case study as needed — the templates
   and components are the pattern to copy.

> Tip: for a faithful house style, tune the voice and exhibits against one real (or
> representative) deck from your firm before rolling it out.
