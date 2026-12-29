import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const HERE = path.dirname(__filename);
const require = createRequire(import.meta.url);

const BG_DIR = path.join(HERE, 'assets');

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

function bgDataUri(name) {
  const full = path.join(BG_DIR, name);
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:image/jpeg;base64,${b64}`;
}

function sbgLogoDataUri() {
  const full = path.join(BG_DIR, 'stronger-by-grace-wordmark.png');
  return `data:image/png;base64,${fs.readFileSync(full).toString('base64')}`;
}

function fsLogoDataUri() {
  const full = path.join(BG_DIR, 'frequent-suspicion-wordmark.png');
  return `data:image/png;base64,${fs.readFileSync(full).toString('base64')}`;
}

function shell({ bg, body }) {
  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet" />
<style>
  :root {
    --ink: #f5f5f2;
    --muted: #bdc9c9;
    --brand: #831D16;
    --crimson: #c1121f;
    --gold: #ffe7a3;
    --gold-deep: #f4c66b;
    --glass: rgba(13, 23, 30, 0.78);
    --line: rgba(245, 245, 242, 0.2);
    --heading: 'Barlow Condensed', 'Arial Narrow', sans-serif;
    --body: 'Inter', -apple-system, sans-serif;
    --scripture: Georgia, 'Times New Roman', serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 1920px; height: 1080px; overflow: hidden; background: #0a0b0d; color: var(--ink); font-family: var(--body); }
  .canvas {
    position: relative; width: 1920px; height: 1080px;
    background:
      radial-gradient(ellipse 65% 45% at 15% 15%, rgba(131, 29, 22, 0.28), transparent 65%),
      radial-gradient(ellipse 55% 40% at 85% 80%, rgba(255, 231, 163, 0.12), transparent 65%),
      linear-gradient(180deg, rgba(10, 14, 20, 0.56) 0%, rgba(10, 14, 20, 0.34) 45%, rgba(10, 11, 13, 0.78) 100%),
      url('${bg}') center/cover no-repeat;
  }
  /* Headerless & footerless safe zone inside nye-2026-theme-frame.html (82px badges + bottom pills) */
  .content { position: absolute; top: 152px; left: 84px; right: 84px; bottom: 96px; }
  .eyebrow { font-size: 20px; letter-spacing: 0.2em; text-transform: uppercase; color: var(--gold); margin-bottom: 12px; }
  .title { font-family: var(--heading); font-size: 98px; font-weight: 500; letter-spacing: 0.04em; text-transform: uppercase; line-height: 0.95; }
  .subtitle { font-size: 28px; color: var(--muted); margin-top: 16px; max-width: 1100px; line-height: 1.4; }
  .card { background: rgba(12, 16, 24, 0.58); border: 1px solid rgba(255, 231, 163, 0.2); border-radius: 24px; padding: 36px 40px; backdrop-filter: blur(18px); }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 28px; margin-top: 34px; }
  .grid-4 { display: grid; grid-template-columns: 1fr 1fr; gap: 24px; margin-top: 32px; }
  .stat-num { font-family: var(--heading); font-size: 72px; font-weight: 400; color: var(--gold); line-height: 1; }
  .stat-label { font-size: 20px; letter-spacing: 0.12em; text-transform: uppercase; color: var(--muted); margin-top: 8px; }
  .goal-num { font-family: var(--heading); font-size: 26px; letter-spacing: 0.16em; color: var(--crimson); text-transform: uppercase; }
  .goal-title { font-family: var(--heading); font-size: 46px; font-weight: 400; text-transform: uppercase; margin-top: 6px; }
  .goal-desc { font-size: 22px; color: var(--muted); margin-top: 8px; line-height: 1.4; }
  .badge { display: inline-block; margin-top: 18px; padding: 8px 18px; border-radius: 999px; background: rgba(131, 29, 22, 0.38); border: 1px solid rgba(193, 18, 31, 0.55); font-size: 20px; letter-spacing: 0.06em; color: var(--ink); }
</style>
</head>
<body>
  <div class="canvas">
    <div class="content">${body}</div>
  </div>
</body>
</html>`;
}

const slides = [
  {
    file: 'sample-01-beginning-soon.png',
    html: shell({
      bg: bgDataUri('nye-horizon.jpg'),
      pill: 'New Year’s Eve 2026 · Live Broadcast',
      body: `
        <div style="height:100%; display:flex; flex-direction:column; justify-content:center; padding-left:20px;">
          <div class="eyebrow">Thursday, December 31, 2026 · Pacific Time</div>
          <div class="title" style="font-size:128px;">Welcoming<br/><span style="color:var(--gold);">2027</span></div>
          <div class="subtitle">A rolling New Year’s prayer watch — beginning with <strong style="color:var(--ink);">Afghanistan</strong> at 11:30 AM PT and closing at midnight Pacific, with Scripture, worship, and 2027 spiritual goals.</div>
          <div style="display:flex; gap:18px; margin-top:34px;">
            <div class="badge" style="margin:0;">11:30 AM PT · Kabul, Afghanistan</div>
            <div class="badge" style="margin:0;">12:00 AM PT · Pacific Time</div>
            <div class="badge" style="margin:0;">Persecuted Church Prayer Watch</div>
          </div>
        </div>
      `,
    }),
  },
  {
    file: 'sample-02-afghanistan-spotlight.png',
    html: shell({
      bg: bgDataUri('afghanistan-prayer.jpg'),
      pill: 'World Missions · Focus Nation 2027',
      footerLeft: 'Data source: bibleaccesslist.org · World Missions',
      body: `
        <div class="eyebrow">Spotlight Country: Afghanistan · Official Rank #1 (bibleaccesslist.org)</div>
        <div class="title">Afghanistan</div>
        <div class="subtitle">Entering 2027 at 11:30 AM PT — lift up the underground church and believers seeking Scripture under maximum restriction.</div>
        <div class="grid-2">
          <div class="card" style="border-color:rgba(193,18,31,0.6);">
            <div class="stat-num">#1</div>
            <div class="stat-label">Bible Restrictions Rank Worldwide</div>
            <div class="badge">Maximum Access Restrictions</div>
          </div>
          <div class="card">
            <div class="stat-num">94.47 / 100</div>
            <div class="stat-label">Restriction Score (bibleaccesslist.org)</div>
            <div class="badge">Moved up from #3</div>
          </div>
          <div class="card">
            <div class="stat-num">~43.8M</div>
            <div class="stat-label">Population (bibleaccesslist.org)</div>
            <div class="goal-desc">Believers gather quietly through secret networks with no public visibility.</div>
          </div>
          <div class="card">
            <div class="stat-num">58 / 58</div>
            <div class="stat-label">Unreached People Groups</div>
            <div class="goal-desc">Every people group in Afghanistan remains unreached — pray for safe access to God’s Word.</div>
          </div>
        </div>
      `,
    }),
  },
  {
    file: 'sample-03-2027-spiritual-goals.png',
    html: shell({
      bg: bgDataUri('nye-horizon.jpg'),
      pill: '2027 Spiritual Goals',
      body: `
        <div class="eyebrow">Simple, Faithful Habits for the New Year</div>
        <div class="title">Goals for 2027</div>
        <div class="grid-4">
          <div class="card">
            <div class="goal-num">Goal 01</div>
            <div class="goal-title">Read the Bible in a Year</div>
            <div class="goal-desc">Daily Scripture reading to anchor every week in God’s Word.</div>
            <div class="badge">strongerbygrace.com/daily-bible</div>
          </div>
          <div class="card">
            <div class="goal-num">Goal 02</div>
            <div class="goal-title">Pray Daily</div>
            <div class="goal-desc">Morning and evening prayer — for our families, our church, and Afghanistan.</div>
            <div class="badge">strongerbygrace.com/prayer</div>
          </div>
          <div class="card">
            <div class="goal-num">Goal 03</div>
            <div class="goal-title">Reach Others with Our Faith</div>
            <div class="goal-desc">Share the Gospel honestly and invite people to meet Jesus.</div>
            <div class="badge">strongerbygrace.com/invitation</div>
          </div>
          <div class="card">
            <div class="goal-num">Goal 04</div>
            <div class="goal-title">Draw Closer to Jesus Christ</div>
            <div class="goal-desc">Grow in daily discipleship, humility, and steady obedience.</div>
            <div class="badge">strongerbygrace.com/daily-discipleship</div>
          </div>
        </div>
      `,
    }),
  },
];

async function main() {
  const { chromium } = loadPlaywright();
  const executablePath = findChromium();
  const browser = await chromium.launch({ headless: true, executablePath });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  for (const s of slides) {
    await page.setContent(s.html, { waitUntil: 'networkidle' });
    await page.screenshot({ path: path.join(HERE, s.file) });
    console.log('Rendered', s.file);
  }

  // Also render the transparent-interior primary theme frame PNG
  await page.goto('file://' + path.join(HERE, 'nye-2026-theme-frame.html'), { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(HERE, 'nye-2026-theme-frame.png'), omitBackground: true });
  console.log('Rendered nye-2026-theme-frame.png');

  // Also capture a snapshot of the live countdown Browser Source
  await page.goto('file://' + path.join(HERE, 'countdown-kabul-to-pacific.html'), { waitUntil: 'networkidle' });
  await page.screenshot({ path: path.join(HERE, 'sample-04-live-countdown.png') });
  console.log('Rendered sample-04-live-countdown.png');

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
