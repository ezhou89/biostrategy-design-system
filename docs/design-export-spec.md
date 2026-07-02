# Spec — Open-source export of the Biostrategy Design System

**Date:** 2026-07-01
**Owner:** Eugene Zhou
**Status:** Approved for planning

## 1. Goal

Take the "Meridian Biostrategy Design System" authored in Claude Design
(claude.ai/design project `c957ad9e-aed6-41a4-ada3-84ab05365184`) and publish it as a
standalone, MIT-licensed public GitHub repo named **`biostrategy-design-system`**.

The repo must let **any coding agent on any platform** — Claude Code, Codex, Gemini, Llama,
or a plain shell/browser — produce on-brand biotech-strategy slides with **zero dependency on
the Anthropic design platform**. This is the load-bearing requirement: the current system's
richest layer (the 22 `.dc.html` slide templates) only renders on that platform, and that gap
must be closed.

Secondary goal: the author uses this same repo as a reusable design system at work, installed
as a Claude Code skill.

## 2. Background — what the source system is

"Eugene Zhou Design System" is an original, from-scratch brand (a fictional biotech-strategy
consulting firm — no employer or proprietary material, clean to open-source). ~180 files:

- **Foundations (portable):** `styles.css` (single entry point), `tokens/` (colors, typography,
  spacing, elevation, themes, fonts), `brands/` (`meridian`, `helix`). All standard CSS custom
  properties.
- **Two orthogonal re-skin axes:** `data-brand` (`meridian` default | `helix`) × `data-theme`
  (`immunology`|`oncology`|`rare-disease`|`neuroscience`|`cardiometabolic`|`hematology`), plus
  `data-surface="dark"`.
- **Components (portable):** React primitives compiled to `_ds_bundle.js`, exposed at
  `window.MeridianBiostrategyDesignSystem_c957ad`. Loaded via React from a CDN `<script>` —
  works for any agent. Each has `.jsx` + `.d.ts` + `.prompt.md`.
- **Sample deck (portable):** `slides/` — 14 curated, self-contained 1280×720 HTML slides +
  `_slide-template.html` (blank skeleton) + `slide-frame.css` (frame + read-out classes) +
  `index.html` (iframe viewer).
- **Template library (PLATFORM-LOCKED):** `templates/<slug>/` — 22 "Design Components"
  (`.dc.html`), each a parametric, populate-from-data slide with typed props. These need the
  design platform's `dc-runtime` and **do not render off-platform**. 9 carry a `variant` prop
  (genuinely different layouts).
- **Docs:** `SKILL.md` (agent skill manifest, `user-invocable`), `AGENTS.md`, `readme.md`,
  `guidelines/*.card.html`.
- **Generated (do not edit):** `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`.

### Key constraints discovered

- The React namespace `window.MeridianBiostrategyDesignSystem_c957ad` and brand-kit names
  (`meridian`/`helix`) are baked into the compiled `_ds_bundle.js` and CSS `data-brand`
  attributes. **The bundle cannot be recompiled here.** → Do not rename internals. The repo
  name is the only naming choice.
- macOS filesystem is case-insensitive: a new `README.md` would collide with the existing
  `readme.md`. `SKILL.md`/`AGENTS.md` both instruct agents to read `readme.md` by name, and
  GitHub renders `readme.md` as the homepage regardless of case. → Augment `readme.md`; add no
  separate `README.md`.
- Fonts load from Google Fonts CDN (`tokens/fonts.css`) — works out of the box; self-hosting
  `.woff2` is a documented production upgrade, not required for v1.

### The portability gap (concrete)

The 14 `slides/*.html` already cover 14 archetypes as portable HTML. The archetypes that exist
**only** as platform-locked `.dc.html` are these 11: `disease-backgrounder`, `kpi-statement`,
`mechanism-flow`, `payer-heatmap`, `pipeline-gantt`, `segmentation`, `strategy-slide`,
`tpp-comparison`, `treatment-ladder`, `unmet-needs`, `voc-quote`. All 22 will be prerendered so
coverage is uniform and complete regardless of the existing slides.

## 3. Approach

Three parts: **(A)** faithful import, **(B)** prerender the templates to portable static HTML,
**(C)** open-source packaging + publish.

### A. Faithful import

Mirror all ~180 files at identical paths via `DesignSync.get_file` → local write. Text files
written directly; binary files (`.thumbnail` ×~22, `templates/patient-funnel/_sankey.png`) are
returned base64 and written via `base64 -d`. SVG logos are text. Internal names untouched.

### B. Prerender generator (the portability fix)

`scripts/prerender.mjs` — a Node build script. Chosen strategy: **run the real `dc-runtime`
in headless Chrome**, do not reimplement it.

Mechanism (validated against the runtime source):
1. Start a local static file server rooted at the repo (so `support.js`, `ds-base.js`,
   `tokens/`, `styles.css`, `_ds_bundle.js`, and React-from-unpkg all resolve).
2. For each `templates/<slug>/<Name>.dc.html`: launch a Playwright (Chromium) page, navigate to
   the served `.dc.html`. The runtime self-boots (`boot()` parses `<x-dc>`, loads React 18 UMD,
   runs the `class Component extends DCLogic` logic's `renderVals()`, renders into `#dc-root`;
   `buildChart`/`buildSankey` emit inline SVG strings).
3. Wait for `#dc-root` to be populated and web-fonts ready.
4. Extract the rendered slide DOM (`#dc-root` inner markup — charts already baked as inline SVG).
5. Emit a standalone static file `templates/<slug>/<Name>.html`:
   - `<!DOCTYPE html>` + `<head>` linking `../../styles.css` (+ token sheets, matching
     `ds-base.js`'s list) and the Google-Fonts `@import` — **no `support.js`, no `_ds_bundle.js`,
     no React** (the output is pure HTML/CSS/SVG).
   - `<body>` = the extracted 1280×720 slide element (retains `data-theme`/`data-brand` hooks so
     it still re-skins by editing the attribute).
6. **Variants:** read each template's variant options from its own `data-props`
   (the `variant` prop's `options` array) rather than a hardcoded list — self-adjusting to
   whatever the template actually declares. For each option, after boot call
   `window.__dcSetProps(rootName, { variant: <option> })`, re-extract, and emit
   `<Name>.<variant-slug>.html` per option. Templates with no `variant` prop emit one
   `<Name>.html`.
7. The script is idempotent and re-runnable; it is a **dev tool** (devDependency on
   `playwright`). Consumers of the static output need nothing installed.

Output contract: opening any generated `.html` in any browser shows the same slide as the
on-platform default preview, at 1280×720, re-skinnable via `data-theme`/`data-brand`.

Fallback: if a specific template fails to render headless (unexpected runtime/jsdom-style
incompatibility), the script logs it and skips (never emits a broken file); such a template is
hand-ported or investigated. The script prints a summary: `N rendered / M variants / K skipped`.
No silent truncation — skips are logged.

### C. Open-source packaging + publish

New files:
- `LICENSE` — MIT, © 2026 Eugene Zhou.
- `.gitignore` — `.DS_Store`, `node_modules/`, `.playwright/`, editor cruft.
- `package.json` — name `biostrategy-design-system`, MIT, `private:false`,
  `devDependencies.playwright`, scripts: `prerender`, and a `serve` helper for local preview.
- `docs/design-export-spec.md` — this spec (provenance).

Edited docs (local copies only — nothing pushed back to the Claude Design project):
- `readme.md` — prepend an open-source header: what it is, MIT, provenance note kept; make the
  **plain-HTML path canonical**; add a "Using this as a Claude Code skill at work" section
  (drop or symlink the repo into `~/.claude/skills/`; `SKILL.md` is `user-invocable`); adjust the
  author-directed "CAVEATS / my clear ask" wording to read as open-source customization notes.
- `SKILL.md` / `AGENTS.md` — state the portable path first; describe the new
  `templates/<slug>/<Name>.html` static seeds as the copy-and-edit entry point off-platform;
  label `.dc.html` "Anthropic design platform only."

Publish:
- `git init`; ensure not on a protected default assumption (fresh repo, `main`).
- Initial commit.
- `gh repo create biostrategy-design-system --public --source=. --remote=origin --push`.
- Verify: `gh repo view`, confirm remote HEAD matches local, repo is public, `readme.md` renders.

## 4. Execution order (goals, each verified before the next)

1. **Scaffold + import foundations & docs.** Create repo dir; import `styles.css`, `tokens/`,
   `brands/`, `components/`, `guidelines/`, `assets/`, `slides/`, `SKILL.md`, `AGENTS.md`,
   `readme.md`, the generated files, and all `templates/**` (incl. `.dc.html`, `ds-base.js`,
   `support.js`, `.thumbnail`, `_sankey.png`). **Verify:** file tree matches the source
   `list_files` manifest (count + spot-check); binaries are valid (non-zero, correct magic bytes).
2. **Build the prerender generator.** Write `scripts/prerender.mjs` + `package.json`; install
   playwright. Render ONE template (npv-waterfall) first. **Verify:** the emitted `.html` opens
   in a browser and visually matches the on-platform default at 1280×720 (screenshot).
3. **Prerender all templates + variants.** Run the generator over all 22. **Verify:** summary
   shows 22 rendered + all variants, 0 unexpected skips; screenshot 2–3 more (a chart one, a
   `sc-for` one like patient-funnel, a copy-driven one like segmentation) to confirm fidelity.
4. **Open-source packaging.** Add `LICENSE`, `.gitignore`; edit `readme.md`/`SKILL.md`/
   `AGENTS.md` for the portable-first + skill-install framing. **Verify:** docs no longer claim
   the templates can't be used off-platform without pointing to the `.html` siblings; links resolve.
5. **Publish.** `git init` + commit + `gh repo create --public --push`. **Verify:** `gh repo view`
   confirms public remote, push succeeded, homepage renders.

## 5. Out of scope (v1)

- Renaming internal brand/namespace, recompiling `_ds_bundle.js`.
- Self-hosting fonts.
- Pushing doc edits back to the Claude Design project.
- New archetypes, components, or a CI pipeline for auto-prerender (could be a follow-up:
  a GitHub Action running `npm run prerender` on template changes).
- Emitting every `brand`×`theme` combination as a static file (the single default render
  re-skins live via the attribute; no need to explode the matrix).

## 6. Risks & mitigations

- **Headless render fidelity** (primary risk). Mitigation: reuse the real runtime (not a
  reimplementation); verify by screenshot against the on-platform preview before bulk-running;
  per-template skip-and-log on failure rather than emitting broken files.
- **Binary import correctness.** Mitigation: verify magic bytes / non-zero size after `base64 -d`.
- **`gh` not authenticated.** Mitigation: check `gh auth status` at step 5; if it fails, stop and
  hand the user the exact commands (repo is fully prepared locally regardless).
- **Context cost of importing ~180 files (incl. base64 binaries).** Accepted per the
  "faithful mirror" decision; binaries fetched last.
```
