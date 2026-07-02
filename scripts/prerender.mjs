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

// Capture the mounted slide as a preview thumbnail (regenerated, not the platform's).
async function thumbnail(page, slug) {
  const el = await page.$('#dc-root [data-screen-label]') || await page.$('#dc-root');
  const out = new URL(`../templates/${slug}/.thumbnail`, import.meta.url).pathname;
  await el.screenshot({ path: out, type: 'jpeg', quality: 82 });
}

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

// BATCH MODE: render every template (default + each variant) + regenerate thumbnails.
{
  const { port } = await startServer();
  const base = `http://localhost:${port}`;
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
  let rendered = 0, variants = 0, thumbs = 0; const skipped = [];
  for (const [slug, name] of Object.entries(TEMPLATES)) {
    const dc = new URL(`../templates/${slug}/${name}.dc.html`, import.meta.url).pathname;
    try {
      await prerender(base, page, slug, name);            // default (page now shows default)
      rendered++;
      try { await thumbnail(page, slug); thumbs++; }
      catch (e) { skipped.push(`${slug}:thumbnail — ${e.message}`); }
      for (const v of await variantOptions(dc)) {
        try { await prerender(base, page, slug, name, v); variants++; }
        catch (e) { skipped.push(`${slug}:${v} — ${e.message}`); }
      }
    } catch (e) { skipped.push(`${slug} — ${e.message}`); }
  }
  console.log(`\nrendered ${rendered}/22 defaults, ${variants} variants, ${thumbs} thumbnails, ${skipped.length} skipped`);
  skipped.forEach(s => console.log('  SKIP', s));
  await browser.close(); process.exit(skipped.length ? 1 : 0);
}
