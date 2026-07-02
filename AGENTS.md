# Eugene Zhou Biotech & AI Design System — agent guide

This repository is a **design system** for producing biotech-strategy consulting artifacts
(decks, go/no-go frameworks, epidemiology & patient-journey exhibits) on the Eugene Zhou Biotech & AI brand.

## Start here
1. **`SKILL.md`** — how to produce output. Read it first; it picks the right path for your environment.
2. **`readme.md`** — the design guide (voice, color, type, foundations) + full file manifest.
3. **`templates/README.md`** — the slide contracts.

## If you are NOT on the Anthropic design platform (Codex, Gemini, Claude Code, plain shell)
The `templates/*.dc.html` files need a platform runtime and **will not render for you** — skip them.
Author plain static HTML instead:
- Copy **`slides/_slide-template.html`** (a blank, commented read-out slide) or any finished
  **`slides/*.html`** example, then replace the content. Fix the relative `<link>` paths.
- Link **`styles.css`** for all design tokens and **`slides/slide-frame.css`** for the slide frame.
- Re-skin via `data-brand` (`meridian`|`helix`) and `data-theme` (`immunology`|`oncology`|
  `rare-disease`|`neuroscience`|`cardiometabolic`|`hematology`) on the slide element.
- React UI components live in **`_ds_bundle.js`** under `window.MeridianBiostrategyDesignSystem_c957ad`.
- Copy any **`assets/`** you use into your output folder.

Everything under `styles.css`, `tokens/`, `brands/`, `slides/`, `components/`, `assets/`, and
`_ds_bundle.js` is standard CSS / HTML / React and works in any browser. Only `*.dc.html` is
platform-specific.

## Do not edit (generated)
`_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` are compiled automatically.
