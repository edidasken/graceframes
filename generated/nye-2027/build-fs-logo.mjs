import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const HERE = path.dirname(__filename);
const ASSETS = path.join(HERE, 'assets');
const require = createRequire(import.meta.url);

function loadPlaywright() {
  const candidates = [
    'playwright',
    '/Users/fs/code/dev/server/tests/browser/node_modules/playwright',
  ];
  for (const mod of candidates) {
    try { return require(mod); } catch { /* try next */ }
  }
  throw new Error('Playwright not found.');
}

function findChromium() {
  const cacheRoot = path.join(process.env.HOME || '', 'Library', 'Caches', 'ms-playwright');
  if (fs.existsSync(cacheRoot)) {
    const dirs = fs.readdirSync(cacheRoot).filter((d) => d.startsWith('chromium_headless_shell-')).sort().reverse();
    for (const d of dirs) {
      for (const sub of ['chrome-headless-shell-mac-arm64', 'chrome-headless-shell-mac-x64', 'chrome-linux']) {
        const bin = path.join(cacheRoot, d, sub, 'chrome-headless-shell');
        if (fs.existsSync(bin)) return bin;
      }
    }
  }
  return undefined;
}

async function main() {
  const { chromium } = loadPlaywright();
  const executablePath = findChromium();
  const browser = await chromium.launch({ headless: true, executablePath });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  await page.setContent(`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  body { margin: 0; background: transparent; }
</style>
</head>
<body>
  <svg id="m" width="800" height="200" xmlns="http://www.w3.org/2000/svg">
    <text id="t-freq" x="10" y="60" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="52" font-weight="600" letter-spacing="3.5">FREQUENT</text>
    <text id="t-left" x="10" y="130" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="52" font-weight="600" letter-spacing="2.5">SUSPICI</text>
    <text id="t-right" x="10" y="130" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="52" font-weight="600" letter-spacing="2.5">N</text>
  </svg>
</body>
</html>`, { waitUntil: 'networkidle' });

  await page.evaluate(() => document.fonts.ready);
  const metrics = await page.evaluate(() => {
    const f = document.getElementById('t-freq').getBBox();
    const l = document.getElementById('t-left').getBBox();
    const r = document.getElementById('t-right').getBBox();
    return { freq: { w: f.width, h: f.height }, left: { w: l.width, h: l.height }, right: { w: r.width, h: r.height } };
  });
  console.log('Metrics:', JSON.stringify(metrics, null, 2));

  // Build exact centered SVG
  const oW = 26; // ellipse width (rx = 13 -> 26px + stroke)
  const gap = 3;
  const totalSuspicion = metrics.left.w + gap + oW + gap + metrics.right.w;
  const paddingX = 16;
  const viewW = Math.ceil(Math.max(metrics.freq.w, totalSuspicion) + paddingX * 2);
  const centerX = viewW / 2;

  const suspStartX = centerX - totalSuspicion / 2;
  const oCenterX = suspStartX + metrics.left.w + gap + oW / 2;
  const nStartX = oCenterX + oW / 2 + gap;

  const fsSvg = `<svg viewBox="0 0 ${viewW} 112" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="FrequentSuspicion">
  <text x="${centerX.toFixed(1)}" y="46" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="52" font-weight="600" letter-spacing="3.5" fill="#f5f5f2" stroke="#0a0b0d" stroke-width="2" paint-order="stroke">FREQUENT</text>
  <g font-family="Barlow Condensed, Arial Narrow, sans-serif" font-size="52" font-weight="600" letter-spacing="2.5" fill="#c1121f" stroke="#f5f5f2" stroke-width="2.4" paint-order="stroke">
    <text x="${suspStartX.toFixed(1)}" y="100" text-anchor="start">SUSPICI</text>
    <text x="${nStartX.toFixed(1)}" y="100" text-anchor="start">N</text>
  </g>
  <g transform="translate(${oCenterX.toFixed(1)}, 81.5)">
    <ellipse cx="0" cy="0" rx="13" ry="18.5" fill="#c1121f" stroke="#f5f5f2" stroke-width="2.4" />
    <path d="M -2.2 -11 H 2.2 V -3.5 H 8.2 V 1 H 2.2 V 12 H -2.2 V 1 H -8.2 V -3.5 H -2.2 Z" fill="#f5f5f2" />
  </g>
</svg>`;

  const svgPath = path.join(ASSETS, 'frequent-suspicion-wordmark.svg');
  fs.writeFileSync(svgPath, fsSvg + '\n', 'utf8');
  console.log('Wrote', svgPath);

  // Also render standalone PNG of the FrequentSuspicion wordmark
  await page.setViewportSize({ width: viewW * 3, height: 112 * 3 });
  await page.setContent(`<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  * { margin: 0; padding: 0; }
  html, body { width: ${viewW * 3}px; height: ${112 * 3}px; background: transparent; overflow: hidden; }
  svg { width: 100%; height: 100%; display: block; }
</style>
</head>
<body>${fsSvg}</body>
</html>`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const pngPath = path.join(ASSETS, 'frequent-suspicion-wordmark.png');
  await page.screenshot({ path: pngPath, omitBackground: true });
  console.log('Wrote', pngPath);

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
