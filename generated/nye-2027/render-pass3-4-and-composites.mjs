import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const HERE = path.dirname(__filename);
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

const COMP_DIR = path.join(HERE, 'composites');
fs.mkdirSync(COMP_DIR, { recursive: true });

const STANDALONE = [
  ['seeds-planted-watered.html', 'seeds-planted-watered.png'],
  ['a-simple-invitation.html', 'a-simple-invitation.png'],
  ['milestone-afghanistan-2027.html', 'milestone-afghanistan-2027.png'],
  ['milestone-pacific-2027.html', 'milestone-pacific-2027.png'],
  ['cta-stronger-by-grace.html', 'cta-stronger-by-grace.png'],
  ['brb-card.html', 'brb-card.png'],
];

const COMPOSITES = [
  {
    out: 'composite-seeds.png',
    layers: ['seeds-planted-watered.html', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-seeds-globe.png',
    layers: ['nations-reached-globe.html?bg=1', 'seeds-planted-watered.html?bg=0', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-apologetics-front.png',
    layers: ['apologetics-flip-cards.html?static=1&bg=1', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-apologetics-back.png',
    layers: ['apologetics-flip-cards.html?side=back&static=1&bg=1', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-invitation.png',
    layers: ['a-simple-invitation.html', 'now-playing-chip.html?pos=right', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-countdown.png',
    layers: ['countdown-kabul-to-pacific.html', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-weather-card.png',
    layers: ['global-weather-flashes.html?static=1&bg=1', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-weather-chip.png',
    bg: 'assets/nye-horizon.jpg',
    layers: ['global-weather-flashes.html?layout=chip&static=1', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-come-to-me.png',
    layers: ['come-to-me-centerpiece/04-matthew-11-28.png', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-prayer-flash.png',
    layers: ['persecuted-church-flashes/_frames/01-afghanistan-prayer-flash.png', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-afghanistan-slide.png',
    layers: ['afghanistan-slideshow/slide-02-bible-access-score.png', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-2027-goals.png',
    layers: ['2027-goals/00-goals-overview.png', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-globe.png',
    layers: ['nations-reached-globe.html?bg=1', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-milestone-afghanistan.png',
    layers: ['milestone-afghanistan-2027.html', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-midnight-pacific.png',
    layers: ['milestone-pacific-2027.html', 'midnight-neon-rim.html?mode=midnight&static=1', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-jan-1-happy-new-year.png',
    layers: ['milestone-pacific-2027.html', 'jan-1-2027-theme-frame.html'],
  },
  {
    out: 'composite-cta.png',
    layers: ['cta-stronger-by-grace.html', 'nye-2026-theme-frame.html'],
  },
  {
    out: 'composite-brb.png',
    layers: ['brb-card.html', 'nye-2026-theme-frame.html'],
  },
];

async function main() {
  const { chromium } = loadPlaywright();
  const executablePath = findChromium();
  const browser = await chromium.launch({ executablePath, headless: true });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });

  // Clear old composite PNGs before re-rendering
  for (const f of fs.readdirSync(COMP_DIR)) {
    if (f.endsWith('.png')) fs.unlinkSync(path.join(COMP_DIR, f));
  }

  // Render standalone PNGs
  for (const [htmlFile, outPng] of STANDALONE) {
    const url = 'file://' + path.join(HERE, htmlFile);
    await page.goto(url, { waitUntil: 'networkidle' });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(HERE, outPng), fullPage: false });
    console.log('rendered', outPng);
  }

  // Render transparent-interior Jan 1 Happy New Year frame PNG
  await page.goto('file://' + path.join(HERE, 'jan-1-2027-theme-frame.html'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(200);
  await page.screenshot({ path: path.join(HERE, 'jan-1-2027-theme-frame.png'), omitBackground: true });
  console.log('rendered jan-1-2027-theme-frame.png');

  // Render composite previews layered behind nye-2026-theme-frame.html (supports HTML + PNG layers)
  for (const comp of COMPOSITES) {
    const bgCss = comp.bg
      ? `background: linear-gradient(180deg, rgba(10,14,20,0.62), rgba(10,11,13,0.82)), url('file://${path.join(HERE, comp.bg)}') center/cover no-repeat;`
      : 'background: #0a0b0d;';
    const layerTags = comp.layers
      .map((src) => {
        const [filePart, queryPart] = src.split('?');
        const u = 'file://' + path.join(HERE, filePart) + (queryPart ? '?' + queryPart : '');
        if (/\.(png|jpg|jpeg|webp)$/i.test(filePart)) {
          return `<img src="${u}" alt="" style="position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover;display:block;" />`;
        }
        return `<iframe src="${u}" style="position:absolute;inset:0;width:1920px;height:1080px;border:0;background:transparent;"></iframe>`;
      })
      .join('\n');
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>*{margin:0;padding:0;box-sizing:border-box}html,body{width:1920px;height:1080px;overflow:hidden;${bgCss}}</style></head><body>${layerTags}</body></html>`;
    await page.setContent(html, { waitUntil: 'networkidle' });
    await page.waitForTimeout(comp.out.includes('globe') ? 900 : 500);
    await page.screenshot({ path: path.join(COMP_DIR, comp.out), fullPage: false });
    console.log('composite', comp.out);
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
