---
name: meridian-biostrategy-design
description: Use this skill to generate well-branded biotech-strategy artifacts for Eugene Zhou — consulting decks, go/no-go and strategic frameworks, epidemiology and patient-journey exhibits, and supporting UI — for production or throwaway prototypes/mocks. Contains the design guidelines, colors, type, fonts, assets, a React UI-kit, and a slide library.
user-invocable: true
---

# Eugene Zhou — design skill

Start by reading `readme.md` (design guide + file manifest) and `templates/README.md`
(the slide contracts). Everything below tells you how to actually produce output.

Two axes re-skin everything, independently, as attributes on the top-level slide/screen element:
- `data-brand="meridian"` (default) or `data-brand="helix"` — the brand kit (palette, neutrals).
- `data-theme="immunology"` — accent per therapeutic area. Options: `immunology`, `oncology`,
  `rare-disease`, `neuroscience`, `cardiometabolic`, `hematology`.
- `data-surface="dark"` (+ class `slide--dark`) for dark cover/section slides.

Link `styles.css` once and every token becomes a CSS custom property. That one file is the
whole foundation; it `@import`s fonts + tokens + brands + themes.

---

## Pick your path — which one depends on where you're running

### Path A · Portable plain HTML  ← default for Codex, Gemini, Claude Code, any plain shell
Everything except `*.dc.html` is standard CSS/HTML/React and renders in any browser with **zero
build step**. Three ways to start, best first:

1. **Copy a prerendered template seed** — every archetype ships a portable static render next to
   its `.dc.html`: `templates/<slug>/<Name>.html` (plus `<Name>.<variant>.html` for the
   multi-layout ones, e.g. `templates/patient-funnel/PatientFunnel.sankey-diagram.html`). It's the
   full, on-brand exhibit with charts already baked to inline SVG and **no runtime** — copy the
   `.html` sibling, edit its text/figures, done. This is the fast path off-platform. *(The
   `.dc.html` next to it is Anthropic-platform-only — use the `.html` sibling everywhere else.)*
2. **Copy `slides/_slide-template.html`** — a blank, commented read-out slide skeleton. Rename it,
   fix the two `<link>` paths (`../styles.css`, `slide-frame.css`) to point at wherever you put the
   copy, and replace the `⟨PLACEHOLDERS⟩`. Or **copy any finished example in `slides/`**
   (`01-cover.html` … `14-epi-geography.html`) — real, self-contained 1280×720 slides showing how a
   Eugene Zhou exhibit is built (hand-authored SVG charts, insight rails, sourced footers).
3. Multiple slides → give each its own file and stitch with `slides/index.html` (an iframe deck
   viewer with arrow-key nav), or just deliver the folder.

**`slide-frame.css` gives you the frame + the read-out pattern classes** (author at 1280×720):
- `.slide` (+ `.slide--dark` / `.slide--band`), `.slide-body` (64px safe area).
- Header: `.slide-eyebrow`, `.ro-head` + `.ro-class .tag` / `.exno`.
- `.slide-h1.ro-title` (action title), `.ro-support` (context line).
- `.ro-main` (exhibit + rail grid; `.wide-rail` variant) → `.ro-exhibit` / `.ro-exhibit-cap`,
  `.ro-rail` + `.ro-rail-h` + `.ro-finding` (`.mk` / `.tx`) + `.ro-railstat` (`.v` / `.l`).
- `.ro-takeaway` (`.lab` / `.txt`) — the bold "so what" band.
- `.ro-foot` (`.src` / `.mark`) — the sourced footer. `.anno` flags for callouts on charts.

**Use the React components** (Button, KPIStat, DecisionGauge, PhaseBar, ProgressBar, DataTable,
Callout, Timeline, Quote, Badge, Pill, …) from the compiled bundle in a plain page:
```html
<script src="https://unpkg.com/react@18/umd/react.production.min.js" crossorigin></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js" crossorigin></script>
<link rel="stylesheet" href="styles.css">
<script src="_ds_bundle.js"></script>   <!-- adjust path to project root -->
<div id="root"></div>
<script>
  const { KPIStat, DecisionGauge } = window.MeridianBiostrategyDesignSystem_c957ad;
  ReactDOM.createRoot(document.getElementById('root'))
    .render(React.createElement(KPIStat, { value: "62%", label: "Diagnosed rate" }));
</script>
```
The global namespace is `window.MeridianBiostrategyDesignSystem_c957ad`. Each component has a
`.d.ts` (props) and `.prompt.md` (usage) beside its source in `components/`.

Copy any `assets/` you reference (logos, marks) into your output folder — don't hotlink across it.

### Path B · On the Anthropic design platform
Here the `.dc.html` templates ARE the fast path: they're populate-from-data slide components with
typed prop contracts. Copy a `templates/<slug>/` folder, set its props (or edit copy in place), and
re-skin by `theme`/`brand`. `templates/README.md` lists all 22 with their data contracts and which
carry a `variant` / layout control. The plain-HTML path above also works here.

---

## Content rules (both paths — this is the brand)
- **Voice:** the headline states the insight as a full sentence, not the topic ("Only plaque
  psoriasis clears the go threshold," not "Indication scoring"). Every data exhibit is sourced in
  the footer. Use Go / Conditional / No-Go vocabulary. Sentence case. No emoji, no hype.
- **Color:** cool graphite ink on warm paper; a single viridian accent that re-skins per theme;
  go/caution/stop signal colors reserved for decisions only, never decoration.
- **Type:** Source Serif 4 display, IBM Plex Sans body, IBM Plex Mono for all figures (tabular).
- **Structure:** 1280×720, 64px margins, eyebrow + insight headline + sourced footer. Surfaces are
  flat with hairline borders — no heavy shadows, no gradients, no rounded-corner-with-left-accent cards.

If the user invokes this skill with no brief, ask a few sharp questions (audience, therapeutic
area, deliverable, length), then act as an expert biotech-strategy designer who outputs HTML
artifacts *or* production code as needed.
