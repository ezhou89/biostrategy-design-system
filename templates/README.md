# Eugene Zhou Slide Template Library

A library of **self-standing consulting exhibits** (22 templates), each a Design Component (`.dc.html`) that
a person or an agentic system can populate from an analytical framework. Every template:

- Renders a **fully populated, on-brand example** out of the box (open the `.dc.html` to preview).
- Exposes a **data contract** as typed props — set them to drive the slide from real data.
- Re-skins by **`theme`** (six therapeutic areas) with no other change; **8 templates** add a
  **`variant`** prop that switches between genuinely different *layouts/narratives* of the same content.
- Is authored at **1280×720** and styled entirely through design-system tokens (so a single
  `theme`/`brand`/`surface` switch recolors everything).

## How an agent populates a template
Each template's props are its contract. Two ways to fill them:
1. **Set props** — pass a `data-props` object (see each template's `tsType` shapes below). Arrays
   of objects (`rows`, `stages`, `items`, …) are the data; scalar text props are the copy.
2. **Edit in place** — because these are DCs, every heading, label, and cell is directly
   click-editable in the editor.

> **Contract note:** array props fall back to the built-in example **only when empty**. Pass a
> non-empty array to replace it. Colors/positions/widths that vary per datum are computed in each
> template's logic class from the data you provide — you supply values and ratings, not CSS.

## Variant map (the 9 multi-layout templates)
| Template | `variant` options (default first) |
|---|---|
| **segmentation** | Bubble grid · Value concentration · Decision tiers |
| **patient-funnel** | Vertical funnel · Horizontal flow · Sankey diagram |
| **treatment-ladder** | Steps · Sankey-lite · Sankey |
| **mechanism-flow** | Causal chain · Decision + payoff · Bridge |
| **disease-backgrounder** | Narrative · Burden-forward · Mechanism flow · Fact sheet · Comorbidity map |
| **kpi-statement** | Triple · Single |
| **voc-quote** | Panel · Single |
| **title-slide** | Dark · Light |
| **recommendation** | Dark · Light |

The other 13 templates are single-layout (they still re-skin by `theme`/`brand`). Note:
**scorecard** and **unmet-needs** no longer carry a `variant` prop —
their earlier dot/bar and grid/ranked toggles were removed as low-value.

## Templates & data contracts

### Disease & market context
- **disease-backgrounder** — `DiseaseBackgrounder`. **5 variants** (Narrative / Burden-forward /
  Mechanism flow / Fact sheet / Comorbidity map). Props: `eyebrow, title, support`,
  `narrativeBlocks:{heading,body}[]`, `railStats:{value,label}[]`, `burdenStats:{value,label}[]`,
  `mechanismSteps:{…}[]` — each variant reads the slice it needs.
- **treatment-ladder** — `TreatmentLadder`. **3 variants** (Steps = escalating rungs table;
  Sankey-lite = wedge cascade with settle chips; Sankey = bezier ribbons). Data:
  `lines:{line,label,value,valueLabel,loss?,chipNote?,focus?}[]` — `value` is the escalating-cohort
  share (100→38→14→1), `loss` is the settle label at each rung, `focus:true` accents the branded rung.
- **segmentation** — `Segmentation`. **3 variants** (Bubble grid = *why* the target wins;
  Value concentration = *so what*, patients-vs-value bars; Decision tiers = pursue/defer sort).
  Copy-driven: each layout's labels and figures are baked as click-editable text (`variant` +
  `theme` are the only props). Edit in place to retune.
- **unmet-needs** — `UnmetNeeds`. Data: `needs:{need,detail,severity,addressed,gap}[]` —
  `severity` 1–5 (dots), `addressed` 0–100 (bar), `gap` ∈ `High|Medium|Low`.

### Narrative / structure
- **title-slide** — `TitleSlide`. Cover. Variant: `Dark` / `Light`. Props: `eyebrow, title,
  subtitle, preparedFor, engagement, date`.
- **section-divider** — `SectionDivider`. Accent-field break. Props: `sectionNo, title, subtitle,
  agenda: string[], activeIndex`.
- **strategy-slide** — `StrategySlide`. Generic branded content slide — eyebrow, insight headline,
  KPI row, callout, sourced footer. The blank workhorse for any bespoke exhibit.
- **exec-summary** — `ExecSummary`. Verdict rows. Data: `items:{num,title,sub,metrics:{v,l}[],
  verdict:"go"|"caution"|"stop", verdictLabel}[]` + `takeaway`.
- **mechanism-flow** — `MechanismFlow`. **3 variants** (Causal chain / Decision + payoff / Bridge).
  Target → mechanistic property → clinical differentiation → commercial advantage → right-to-win,
  with a supporting-evidence layer. Copy-driven, click-editable per step.
- **recommendation** — `Recommendation`. Closing. Variant: `Dark` / `Light`. Data:
  `sequence:{when,title,note}[]`, `steps:{n,text,owner}[]`, `stamp`, `stampBg`.

### Evidence / market
- **patient-funnel** — `PatientFunnel`. **3 variants** (Vertical funnel / Horizontal flow /
  Sankey diagram — a true bezier-ribbon Sankey with losses branching to labeled sink nodes). Data:
  `stages:{label,value,valueLabel,conv?,loss?,chipNote?,big?}[]`, `findings:{mk,text}[]`,
  `statValue/statLabel`. Node/flow sizes computed from `value`; `loss`+`chipNote` label each attrition.
- **kpi-statement** — `KpiStatement`. Variant: `Triple` / `Single` (+`dark`). Data:
  `stats:{value,label,caption,delta?,deltaTone?}[]`.
- **voc-quote** — `VocQuote`. Variant: `Panel` / `Single` (+`dark`). Data:
  `quotes:{quote,name,role}[]` (initials auto-derived).
- **competitive-landscape** — `CompetitiveLandscape`. Data: `rows:{asset,maker,moa,phase,dosing,
  eligible,read,threat,own?}[]`. Phase/threat colors auto-mapped; `own:true` highlights your asset.
- **tpp-comparison** — `TppComparison`. Industry-standard scored comparison table (attribute rows ×
  Our-asset/competitor columns, RAG dots + values, legend, takeaway). Data-driven via
  `competitors:{name,tag}[]`, `rows:{attribute,target:{text,rating},cells:{text,rating}[]}[]`,
  rating ∈ `meets|partial|below` (table built in logic, injected as one block — edit via props).
- **payer-heatmap** — `PayerHeatmap`. Data: `dimensions:string[]`,
  `rows:{segment,sub,cells:{r,note}[]}[]`, `r` ∈ `1`(favorable)…`4`(restrictive).

### Decision / financial
- **scorecard** — `Scorecard`. Weighted criteria scored across options. Data: `columns:{name,tag}[]`,
  `rows:{criterion,weight,scores:number[]}[]`, `goThreshold`, `condThreshold`. **Composites and
  verdicts are computed** (Σ score×weight ÷ Σ weight).
- **strategic-matrix** — `StrategicMatrix`. Attractiveness × right-to-win bubble plot (left) + evidence
  rail (right), evenly split. Data: `items:{label,abbr,x,y,size,verdict,rev,att,rtw,attWhy,rtwWhy}[]`
  (`x`/`y` 0–1, 0.5 = quadrant line; `attWhy`/`rtwWhy` are the justification copy shown in the rail).
  Bubbles are wired to `x`/`y`/`size`; axis + quadrant labels are props. Plot + rail built in logic.
- **revenue-forecast** — `RevenueForecast`. Data: `years[], base[], bull[], bear[]` ($B/yr),
  `yMax, peakIdx, loeIdx`, `assumptions:{k,v}[]`. SVG chart computed in logic.
- **npv-waterfall** — `NpvWaterfall`. Data: `steps:{t:"anchor"|"delta"|"total",l,v}[]` ($B),
  `assumptions:{k,v}[]`. Floating bars + connectors computed.
- **sensitivity-tornado** — `SensitivityTornado`. Data: `base`, `drivers:{label,low,high,range}[]`.
  **Auto-sorted by swing**; axis auto-scaled.
- **pipeline-gantt** — `PipelineGantt`. Data: `startYear, endYear`,
  `programs:{name,indication,bars:{phase,from,to}[],milestones:{at,label}[]}[]` (fractional years).
  Phase colors + legend auto-derived.

## Shared anatomy (read-out density)
Most templates carry the full read-out structure: kicker eyebrow + `Exhibit N` tag, an **action
title** (the insight), a **support** line, the exhibit, a **takeaway** band, and a **Source ·
Method · n** footnote — so the reader needs no presenter.

## Brand & theme (two independent axes)
- **`data-brand`** picks the **brand kit** — foundations only (palette, neutrals, fonts, logo,
  radii, shadow). Two ship: `meridian` (default) and `helix`. Files: `brands/meridian.css`,
  `brands/helix.css`.
- **`data-theme`** picks the **therapeutic-area accent** re-skin (immunology / oncology /
  rare-disease / neuroscience / cardiometabolic / hematology) — an optional, orthogonal layer.

## Loading
Each template's `<helmet>` loads `ds-base.js` (a sibling, auto-scaffolded), which links the
design-system stylesheets + compiled bundle. In a consuming project, point the `base` line in
`ds-base.js` at the bound `_ds/<folder>` tree.

## A note on style holes
Per-datum styling (bar widths, bubble positions, verdict colors, heatmap fills) is applied via
template style holes fed from each template's logic class. This is the intended data-driven
pattern for these exhibits — the values cannot be literal because they depend on the data you pass.
