# Biostrategy Design System — Open-Source Export Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.
> **EXECUTION MODE: INLINE / MAIN LOOP ONLY.** Do NOT dispatch subagents for file-writing tasks: subagent writes go to an ephemeral sandbox and never reach the real tree, and the `DesignSync` design authorization is bound to the current session. All `DesignSync.get_file` + local `Write` + generator runs happen in the authorized main session.

**Goal:** Publish the Claude Design project "Meridian Biostrategy Design System" as a standalone MIT-licensed public GitHub repo whose 22 slide archetypes render on ANY platform (Claude Code, Codex, Gemini, Llama, plain browser), with zero dependency on the Anthropic design platform.

**Architecture:** (A) Faithfully mirror all ~180 source files via `DesignSync.get_file` → local write. (B) Close the platform-lock gap by prerendering each `templates/<slug>/<Name>.dc.html` Design Component to a standalone static `templates/<slug>/<Name>.html` — done by running the project's OWN `dc-runtime` (`support.js`) in headless Chromium and extracting the baked DOM (charts already inlined as SVG). (C) Add MIT license + open-source docs, then publish with `gh`.

**Tech Stack:** HTML/CSS/SVG (portable output, zero runtime), React 18 (build-time only, loaded by the runtime from unpkg), Node ESM + Playwright/Chromium (the prerender dev tool), `gh` CLI.

**Source of truth:** Claude Design project `c957ad9e-aed6-41a4-ada3-84ab05365184`. File manifest = the `DesignSync.list_files` output already retrieved this session. Spec: `docs/design-export-spec.md`.

## Global Constraints

- Repo name / dir: `biostrategy-design-system` at `/Users/eugenezhou/Code/biostrategy-design-system`.
- License: MIT, © 2026 Eugene Zhou. Repo is PUBLIC.
- DO NOT rename internals: brand-kit names `meridian`/`helix`, and the React namespace `window.MeridianBiostrategyDesignSystem_c957ad`, are baked into the un-recompilable `_ds_bundle.js` and CSS `data-brand` attributes.
- DO NOT add a top-level `README.md` — macOS is case-insensitive and it collides with the existing `readme.md`. Augment `readme.md` instead. GitHub renders `readme.md` as the homepage.
- DO NOT push any doc edits back to the Claude Design project (local copies only).
- Prerendered `.html` output MUST contain no `support.js`, no `_ds_bundle.js`, no React — pure HTML/CSS/SVG linking `../../styles.css` + token sheets.
- Files already fully in context this session (write from memory, no re-fetch needed): `SKILL.md`, `AGENTS.md`, `readme.md`, `templates/README.md`, `slides/README.md`, `templates/npv-waterfall/{NpvWaterfall.dc.html,support.js,ds-base.js}`, `templates/patient-funnel/PatientFunnel.dc.html`. NOTE: `support.js` is byte-identical across all template folders (it is generated) — fetch it once, reuse.
- Dependency posture: pin devDeps to EXACT versions; install with `--ignore-scripts` where possible; review lockfile churn.

---

### Task 1: Repo scaffold + foundations & root docs import

**Files:**
- Create dir: `/Users/eugenezhou/Code/biostrategy-design-system/`
- Create: `styles.css`, `tokens/{colors,typography,spacing,elevation,themes,fonts}.css`, `brands/{meridian,helix}.css`
- Create: `SKILL.md`, `AGENTS.md`, `readme.md`, `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`

**Interfaces:**
- Produces: the repo root + portable foundation that every later task links against (`../styles.css`, `../../styles.css`).

- [ ] **Step 1: Create the directory skeleton**

```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
mkdir -p tokens brands components/{core,content,data,forms} guidelines assets slides scripts
```

- [ ] **Step 2: Fetch + write the foundation CSS**

For each path in `tokens/*.css` (6 files), `brands/*.css` (2 files), and `styles.css`: call `DesignSync.get_file` (projectId `c957ad9e-...`), then `Write` the returned `content` to the same relative path. Batch the `get_file` calls (multiple per turn).

- [ ] **Step 3: Write the four root docs from context**

`SKILL.md`, `AGENTS.md`, `readme.md` are already in context — `Write` them verbatim now (they are edited later in Task 7). Fetch + write `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`.

- [ ] **Step 4: Verify foundation integrity**

Run:
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
head -5 styles.css && echo "---" && ls tokens brands && wc -c _ds_bundle.js styles.css
grep -c "MeridianBiostrategyDesignSystem_c957ad" _ds_bundle.js
```
Expected: `styles.css` shows an `@import` list; 6 token files + 2 brand files present; `_ds_bundle.js` is large (>10KB) and the namespace grep returns ≥1.

- [ ] **Step 5: Commit**

```bash
cd /Users/eugenezhou/Code/biostrategy-design-system && git init -q
git add -A && git commit -q -m "chore: import design-system foundations (tokens, brands, styles, bundle, root docs)"
```

---

### Task 2: Import components, guidelines, slides

**Files:**
- Create: `components/core/*`, `components/content/*`, `components/data/*`, `components/forms/*` (each `.jsx` + `.d.ts` + `.prompt.md`, plus each dir's `*.card.html`)
- Create: `guidelines/*.card.html` + `guidelines/_logo-explorations.html`
- Create: `slides/*.html` (14 numbered slides + `_*` helpers + `index.html`) + `slides/slide-frame.css` + `slides/README.md`

**Interfaces:**
- Consumes: foundations from Task 1.
- Produces: the portable component library + the curated 14-slide sample deck.

- [ ] **Step 1: Import components tree**

For every `components/**` path in the manifest (core: Avatar/Badge/Button/Card/Pill/SectionLabel; data: DataTable/DecisionGauge/KPIStat/Legend/PhaseBar/ProgressBar/TrendIndicator; content: Callout/Quote/SourceNote/Timeline; forms: Input/Select/Switch; each `.jsx`+`.d.ts`+`.prompt.md`; plus `core.card.html`/`data.card.html`/`content.card.html`/`forms.card.html`): `get_file` → `Write`. Batch aggressively.

- [ ] **Step 2: Import guidelines + slides**

Fetch + write all `guidelines/*` paths, then all `slides/*` paths. `slides/README.md` is already in context — write from memory.

- [ ] **Step 3: Verify counts against the manifest**

Run:
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
echo "components jsx: $(find components -name '*.jsx' | wc -l) (expect 20)"
echo "slides html:    $(ls slides/*.html | wc -l) (expect ~19)"
echo "guidelines:     $(ls guidelines/*.html | wc -l) (expect ~18)"
ls slides/slide-frame.css slides/_slide-template.html slides/index.html
```
Expected: 20 component `.jsx`; `slide-frame.css` + template + viewer present.

- [ ] **Step 4: Spot-check a slide renders references correctly**

Run: `grep -o "../styles.css\|slide-frame.css" slides/01-cover.html | sort -u`
Expected: both link targets present (relative paths intact).

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -q -m "chore: import components, guidelines, and sample slide deck"
```

---

### Task 3: Import the templates tree (text files)

**Files:**
- Create: `templates/README.md` (from context)
- Create: `templates/<slug>/{<Name>.dc.html, ds-base.js, support.js}` for all 22 slugs, plus the `explorations.html` files that exist (mechanism-flow, patient-funnel, scorecard, segmentation, strategic-matrix, treatment-ladder, tpp-comparison, unmet-needs)

**Interfaces:**
- Produces: the on-platform template source that Task 5's generator reads and prerenders.

- [ ] **Step 1: Establish the 22 slugs**

The slugs (from the manifest): competitive-landscape, disease-backgrounder, exec-summary, kpi-statement, mechanism-flow, npv-waterfall, patient-funnel, payer-heatmap, pipeline-gantt, recommendation, revenue-forecast, scorecard, section-divider, segmentation, sensitivity-tornado, strategic-matrix, strategy-slide, title-slide, tpp-comparison, treatment-ladder, unmet-needs, voc-quote.

- [ ] **Step 2: Write the files already in context**

`templates/README.md`, `templates/npv-waterfall/NpvWaterfall.dc.html`, `templates/npv-waterfall/support.js`, `templates/npv-waterfall/ds-base.js`, `templates/patient-funnel/PatientFunnel.dc.html` — write verbatim from context.

- [ ] **Step 3: Import remaining template text files**

`ds-base.js` and `support.js` are byte-identical across folders (generated). Fetch `ds-base.js` + `support.js` ONCE (from Task-2 context / npv-waterfall) and write a copy into each of the 22 folders. Then `get_file` each `<slug>/<Name>.dc.html` (21 remaining) and each existing `explorations.html`, and `Write`.

- [ ] **Step 4: Verify the tree**

Run:
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
echo "dc.html: $(find templates -name '*.dc.html' | wc -l) (expect 22)"
echo "support.js: $(find templates -name 'support.js' | wc -l) (expect 22)"
for d in templates/*/; do [ -f "$d"support.js ] || echo "MISSING support.js: $d"; done
md5 templates/npv-waterfall/support.js templates/patient-funnel/support.js
```
Expected: 22 `.dc.html`, 22 `support.js`, no MISSING lines, both md5s identical.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -q -m "chore: import 22 slide-archetype templates (.dc.html + dc-runtime)"
```

---

### Task 4: Import binary assets  — DONE (revised)

**Files:**
- Create: `assets/logo-mark.svg`, `assets/logo-lockup.svg` (SVG = text) ✅

**REVISED SCOPE (2026-07-02):** Byte-faithful transfer of the 22 `.thumbnail` preview
cards + `patient-funnel/_sankey.png` was **abandoned after failing 4/4 attempts** — the
design MCP returns binaries as base64 in-context, and hand-reproducing that base64 to disk
is unreliable (truncates above ~8KB; even chunked, stray transcription slips corrupt the
file; no way to diff against source). These files are cosmetic and **unreferenced by the
shipped kit**, so:
- `.thumbnail` × 22 → **regenerated from prerender screenshots in Task 6** (real, current).
- `patient-funnel/_sankey.png` → **dropped** (unreferenced scratch image).
- Only the 2 logo SVGs (short, text, verifiable) were imported here. Committed `dcee367`.

See memory `reference_designsync_binary_transfer_unreliable`.

- [x] **Step 1: Import the SVG logos (text)** — `get_file` → `Write`, validated as well-formed XML.
- [x] **Step 2: Commit** — `git commit "chore: import logo assets (logo-mark.svg, logo-lockup.svg)"`

---

### Task 5: Build the prerender generator + verify one template

**Files:**
- Create: `package.json`
- Create: `scripts/serve.mjs` (minimal static server)
- Create: `scripts/prerender.mjs` (the generator)
- Test artifact: `templates/npv-waterfall/NpvWaterfall.html` (first real output)

**Interfaces:**
- Consumes: the served repo (Task 1–4).
- Produces: `prerenderTemplate(slug, name, variant?) -> writes <slug>/<Name>[.variant].html`; used by Task 6.

- [ ] **Step 1: Write `package.json` (exact-pinned devDep)**

```json
{
  "name": "biostrategy-design-system",
  "version": "1.0.0",
  "description": "A portable, platform-agnostic design system for biotech-strategy consulting decks.",
  "license": "MIT",
  "private": false,
  "type": "module",
  "scripts": {
    "serve": "node scripts/serve.mjs",
    "prerender": "node scripts/prerender.mjs"
  },
  "devDependencies": {
    "playwright": "1.48.2"
  }
}
```

- [ ] **Step 2: Install Playwright + Chromium**

Run:
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
npm install --ignore-scripts --save-exact
npx playwright install chromium
```
Expected: `node_modules/playwright` present; Chromium downloaded. If `npm install` is blocked by a supply-chain hook, STOP and hand the user the exact commands to run themselves (`! npm install ...`).

- [ ] **Step 3: Write `scripts/serve.mjs`**

```js
// Minimal static file server rooted at the repo, for the prerender pass.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
const ROOT = new URL('..', import.meta.url).pathname;
const TYPES = { '.html':'text/html', '.css':'text/css', '.js':'text/javascript',
  '.mjs':'text/javascript', '.json':'application/json', '.svg':'image/svg+xml',
  '.png':'image/png', '.woff2':'font/woff2' };
export function startServer(port = 0) {
  const server = http.createServer(async (req, res) => {
    try {
      const p = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
      const buf = await readFile(join(ROOT, p));
      res.writeHead(200, { 'content-type': TYPES[extname(p)] || 'application/octet-stream' });
      res.end(buf);
    } catch { res.writeHead(404); res.end('not found'); }
  });
  return new Promise(r => server.listen(port, () => r({ server, port: server.address().port })));
}
if (import.meta.url === `file://${process.argv[1]}`) startServer(8777).then(({port}) => console.log(`serving :${port}`));
```

- [ ] **Step 4: Write `scripts/prerender.mjs` (single-template probe first)**

```js
import { chromium } from 'playwright';
import { readFile, writeFile } from 'node:fs/promises';
import { startServer } from './serve.mjs';

const TOKEN_LINKS = ['tokens/fonts.css','tokens/colors.css','tokens/typography.css',
  'tokens/spacing.css','tokens/elevation.css','tokens/themes.css','styles.css'];

// Read a template's declared variant options straight from its data-props JSON.
async function variantOptions(dcPath) {
  const src = await readFile(dcPath, 'utf8');
  const m = src.match(/data-props="([^"]*)"/);
  if (!m) return [];
  const json = JSON.parse(m[1].replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/&#(\d+);/g, (_,n)=>String.fromCharCode(n)));
  return json?.variant?.options ?? [];
}

function slugify(s){ return String(s).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,''); }

function wrap(inner) {
  const head = TOKEN_LINKS.map(h => `  <link rel="stylesheet" href="../../${h}">`).join('\n');
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Biostrategy exhibit</title>
${head}
<style>body{margin:0;background:#20303a}</style>
</head>
<body>
${inner}
</body>
</html>
`;
}

export async function prerender(base, page, slug, name, variant) {
  const url = `${base}/templates/${slug}/${name}.dc.html`;
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForFunction(() => {
    const r = document.querySelector('#dc-root');
    return r && r.querySelector('[data-screen-label]');
  }, { timeout: 20000 });
  if (variant) {
    await page.evaluate((v) => window.__dcSetProps(window.__dcRootName(), { variant: v }), variant);
    await page.waitForTimeout(300);
  }
  await page.evaluate(() => document.fonts && document.fonts.ready);
  const inner = await page.evaluate(() => document.querySelector('#dc-root').innerHTML);
  const suffix = variant ? `.${slugify(variant)}` : '';
  const out = `templates/${slug}/${name}${suffix}.html`;
  await writeFile(new URL(`../${out}`, import.meta.url), wrap(inner));
  return out;
}

// PROBE MODE: render only npv-waterfall default, print where it mounted.
if (process.argv[2] === '--probe') {
  const { port } = await startServer();
  const base = `http://localhost:${port}`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  const out = await prerender(base, page, 'npv-waterfall', 'NpvWaterfall');
  console.log('wrote', out);
  await browser.close(); process.exit(0);
}
```

- [ ] **Step 5: Run the probe and confirm the mount selector**

Run: `cd /Users/eugenezhou/Code/biostrategy-design-system && node scripts/prerender.mjs --probe`
Expected: prints `wrote templates/npv-waterfall/NpvWaterfall.html`.
If `waitForFunction` times out, the runtime mounts somewhere other than `#dc-root [data-screen-label]` — open the served `.dc.html` once with `page.content()` dumped to inspect the actual root node id/class, then fix `TOKEN_LINKS`/selector and re-run. (This is the one discovery step — resolve it here before Task 6.)

- [ ] **Step 6: Verify the output is static + faithful**

Run:
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
grep -c "support.js\|_ds_bundle.js\|unpkg\|react" templates/npv-waterfall/NpvWaterfall.html   # expect 0
grep -c "<svg" templates/npv-waterfall/NpvWaterfall.html                                       # expect >=1 (chart baked)
grep -o 'width:1280px' templates/npv-waterfall/NpvWaterfall.html | head -1                      # expect a hit
```
Then open it in a real browser and screenshot at 1280×720 (Playwright MCP or Chrome MCP); confirm it visually matches the on-platform NpvWaterfall default (waterfall bars, DCF assumptions panel, takeaway band, sourced footer).
Expected: 0 runtime references, ≥1 inline `<svg>`, correct 1280×720 slide.

- [ ] **Step 7: Commit**

```bash
git add package.json scripts/ templates/npv-waterfall/NpvWaterfall.html
echo "node_modules/" >> .gitignore
git commit -q -m "feat: prerender generator — dc-runtime → static HTML (npv-waterfall verified)"
```

---

### Task 6: Prerender all 22 templates + variants

**Files:**
- Modify: `scripts/prerender.mjs` (add the batch runner)
- Create: `templates/<slug>/<Name>.html` (+ `.<variant>.html`) for all 22

**Interfaces:**
- Consumes: `prerender()` + `variantOptions()` from Task 5.
- Produces: the complete portable static archetype library.

- [ ] **Step 1: Add the batch runner to `scripts/prerender.mjs`**

```js
// SLUG -> exported component name (the <Name> in <Name>.dc.html).
const TEMPLATES = {
  'competitive-landscape':'CompetitiveLandscape','disease-backgrounder':'DiseaseBackgrounder',
  'exec-summary':'ExecSummary','kpi-statement':'KpiStatement','mechanism-flow':'MechanismFlow',
  'npv-waterfall':'NpvWaterfall','patient-funnel':'PatientFunnel','payer-heatmap':'PayerHeatmap',
  'pipeline-gantt':'PipelineGantt','recommendation':'Recommendation','revenue-forecast':'RevenueForecast',
  'scorecard':'Scorecard','section-divider':'SectionDivider','segmentation':'Segmentation',
  'sensitivity-tornado':'SensitivityTornado','strategic-matrix':'StrategicMatrix','strategy-slide':'StrategySlide',
  'title-slide':'TitleSlide','tpp-comparison':'TppComparison','treatment-ladder':'TreatmentLadder',
  'unmet-needs':'UnmetNeeds','voc-quote':'VocQuote',
};

if (process.argv[2] !== '--probe') {
  const { port } = await startServer();
  const base = `http://localhost:${port}`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  let rendered = 0, variants = 0; const skipped = [];
  for (const [slug, name] of Object.entries(TEMPLATES)) {
    const dc = new URL(`../templates/${slug}/${name}.dc.html`, import.meta.url).pathname;
    try {
      await prerender(base, page, slug, name);            // default
      rendered++;
      for (const v of await variantOptions(dc)) {
        try { await prerender(base, page, slug, name, v); variants++; }
        catch (e) { skipped.push(`${slug}:${v} — ${e.message}`); }
      }
    } catch (e) { skipped.push(`${slug} — ${e.message}`); }
  }
  console.log(`\nrendered ${rendered}/22 defaults, ${variants} variants, ${skipped.length} skipped`);
  skipped.forEach(s => console.log('  SKIP', s));
  await browser.close(); process.exit(skipped.length ? 1 : 0);
}
```

- [ ] **Step 2: Run the full prerender**

Run: `cd /Users/eugenezhou/Code/biostrategy-design-system && node scripts/prerender.mjs`
Expected: `rendered 22/22 defaults, N variants, 0 skipped`. If any SKIP lines appear, investigate that template's runtime error (do not ship a broken/missing file); fix and re-run until 0 unexpected skips.

- [ ] **Step 3: Verify coverage + staticness across all outputs**

Run:
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
echo "static seeds: $(find templates -name '*.html' -not -name '*.dc.html' | wc -l) (expect 22 + #variants)"
# none may reference the runtime:
grep -rl "support.js\|_ds_bundle.js\|unpkg" templates --include='*.html' | grep -v '.dc.html' || echo "OK: no runtime refs"
```
Expected: ≥22 static `.html`; the runtime-reference grep prints `OK`.

- [ ] **Step 4: Regenerate template `.thumbnail` previews from the prerenders**

(Replaces the abandoned faithful-binary import — see Task 4.) In the batch runner, right after
the **default** `prerender(...)` for each slug, capture a downscaled screenshot of the mounted
`#dc-root` slide and write it to `templates/<slug>/.thumbnail`:
```js
// inside the loop, after the successful default prerender for `slug`:
const el = await page.$('#dc-root');
const thumb = new URL(`../templates/${slug}/.thumbnail`, import.meta.url).pathname;
await el.screenshot({ path: thumb, type: 'jpeg', quality: 82 });   // real, current preview
```
Then downscale in place to keep the repo light (previews only):
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
for t in templates/*/.thumbnail; do sips -Z 512 -s format jpeg "$t" >/dev/null; done
echo "thumbnails: $(find templates -name '.thumbnail' | wc -l)"            # expect 22
find templates -name '.thumbnail' -size 0 -print                          # must print nothing
file $(find templates -name '.thumbnail' | head -3)                       # JPEG image data
```
Expected: 22 non-empty `.thumbnail` JPEGs, none zero-byte. These are our own rendered previews
(not the platform's original WebP cards); nothing in the kit references them, so format is free.

- [ ] **Step 5: Fidelity spot-check (3 diverse archetypes)**

Screenshot at 1280×720 (Playwright/Chrome MCP) three outputs spanning the rendering styles: a pure-chart one (`sensitivity-tornado/SensitivityTornado.html`), a `sc-for` list one (`patient-funnel/PatientFunnel.html` and its `.sankey-diagram` variant), and a copy-driven one (`segmentation/Segmentation.html`). Confirm each matches its on-platform default: correct layout, baked charts, themed accent, footer.
Expected: all three visually correct.

- [ ] **Step 6: Commit**

```bash
git add scripts/prerender.mjs templates
git commit -q -m "feat: prerender all 22 archetypes + variants to portable static HTML (+ regenerated thumbnails)"
```

---

### Task 7: Open-source packaging + docs reframe

**Files:**
- Create: `LICENSE`, `.gitignore`
- Modify: `readme.md`, `SKILL.md`, `AGENTS.md`

**Interfaces:**
- Produces: the publishable, self-documenting repo.

- [ ] **Step 1: Write `LICENSE` (MIT)**

Standard MIT text, `Copyright (c) 2026 Eugene Zhou`.

- [ ] **Step 2: Write `.gitignore`**

```
.DS_Store
node_modules/
*.log
.playwright/
```

- [ ] **Step 3: Prepend an open-source header to `readme.md`**

Add, above the existing content: one-paragraph "what this is", an MIT line, and a **"Using this as a Claude Code skill at work"** section:
> Clone or symlink this repo into `~/.claude/skills/biostrategy-design-system` (or a project's `.claude/skills/`). `SKILL.md` is `user-invocable`, so it appears as an invocable skill; any agent (Codex/Gemini/Claude Code) reads `SKILL.md` → `readme.md` and authors on-brand slides.
Keep the existing provenance note. Reword the author-directed "CAVEATS / my clear ask" section as neutral "How to customize for your firm" bullets.

- [ ] **Step 4: Make the portable path canonical in `readme.md`, `SKILL.md`, `AGENTS.md`**

In each: state the plain-HTML path FIRST, and add that each archetype now ships a portable `templates/<slug>/<Name>.html` (+ `.<variant>.html`) static seed — "copy the `.html` sibling and edit it; it renders in any browser with no runtime." Label `.dc.html` explicitly: "Anthropic design platform only — use the `.html` sibling everywhere else." Remove/adjust any wording implying the templates simply can't be used off-platform.

- [ ] **Step 5: Verify docs are consistent**

Run:
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
grep -n "user-invocable" SKILL.md
grep -rin "will not render\|won't render\|cannot be used" SKILL.md AGENTS.md readme.md
```
Expected: `user-invocable: true` still present; each "will not render" mention now sits next to a pointer to the `.html` sibling (no dangling dead-ends).

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -q -m "docs: MIT license, gitignore, portable-first + skill-install framing"
```

---

### Task 8: Publish to GitHub

**Files:** none (publishing only).

**Interfaces:** Consumes the finished repo.

- [ ] **Step 1: Preflight — confirm `gh` auth + clean tree**

Run:
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
gh auth status && git status --porcelain && git log --oneline | head
```
Expected: `gh` logged in; working tree clean; commits from Tasks 1–7 present. If `gh auth status` fails, STOP and give the user `! gh auth login` plus the exact `gh repo create` command below.

- [ ] **Step 2: Create the public repo + push**

Run:
```bash
cd /Users/eugenezhou/Code/biostrategy-design-system
gh repo create biostrategy-design-system --public --source=. --remote=origin \
  --description "Portable, platform-agnostic design system for biotech-strategy consulting decks" --push
```
Expected: repo created, `origin` set, `main` pushed.

- [ ] **Step 3: Verify the published repo**

Run:
```bash
gh repo view --web=false
git rev-parse HEAD && git rev-parse origin/main   # must match
gh repo view --json visibility,name -q '.visibility + " " + .name'
```
Expected: local HEAD == `origin/main`; visibility `PUBLIC`; name `biostrategy-design-system`; `readme.md` shown as the homepage.

- [ ] **Step 4: Report the repo URL to the user.**

---

## Self-Review

**1. Spec coverage:**
- §3A faithful import → Tasks 1–4 (foundations, components/guidelines/slides, templates text, binaries). ✓
- §3B prerender generator (reuse real runtime, headless Chrome, variants from data-props, no-runtime output, skip-and-log) → Tasks 5–6. ✓
- §3C packaging + publish (LICENSE, .gitignore, package.json, doc reframe, gh) → Tasks 5(package.json), 7, 8. ✓
- Constraints (no internal rename, no README.md collision, no push-back, portable output has no runtime) → Global Constraints + Task 5 Step 6 / Task 6 Step 3 verifications. ✓
- Risks (render fidelity → screenshot checks T5.6/T6.4; binary correctness → T4.3; gh auth → T8.1; context cost → binaries last, T4). ✓

**2. Placeholder scan:** No TBD/TODO; every code step carries real code; verification commands have expected output. ✓

**3. Type consistency:** `prerender(base, page, slug, name, variant?)`, `variantOptions(dcPath)`, `startServer(port)`, `wrap(inner)`, `slugify(s)` — names/signatures identical across Task 5 and Task 6. `TEMPLATES` slug→Name map matches the 22 slugs in Task 3 Step 1. ✓
