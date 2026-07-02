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
