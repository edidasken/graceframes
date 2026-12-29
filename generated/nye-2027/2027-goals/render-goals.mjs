import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const HERE = path.dirname(__filename);
const NYE_ROOT = path.resolve(HERE, '..');
const ASSETS_DIR = path.join(NYE_ROOT, 'assets');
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

function bgDataUri(name) {
  const full = path.join(ASSETS_DIR, name);
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:image/jpeg;base64,${b64}`;
}

function baseHtml({ bg, ambientOverlay, body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1920, initial-scale=1" />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;500&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
<style>
  :root {
    --ink: #f5f5f2;
    --ink-soft: rgba(245, 245, 242, 0.86);
    --muted: #c7d1d2;
    --brand: #831D16;
    --crimson: #c1121f;
    --gold: #ffe7a3;
    --gold-soft: rgba(255, 231, 163, 0.78);
    --line: rgba(245, 245, 242, 0.22);
    --line-soft: rgba(245, 245, 242, 0.14);
    --heading: 'Barlow Condensed', 'Arial Narrow', sans-serif;
    --body: 'Inter', -apple-system, sans-serif;
    --scripture: Georgia, 'Times New Roman', serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1920px;
    height: 1080px;
    overflow: hidden;
    background: #0a0b0d;
    color: var(--ink);
    font-family: var(--body);
  }
  .canvas {
    position: relative;
    width: 1920px;
    height: 1080px;
    background:
      ${ambientOverlay},
      linear-gradient(180deg, rgba(10, 14, 20, 0.36) 0%, rgba(10, 14, 20, 0.22) 48%, rgba(10, 12, 16, 0.54) 100%),
      url('${bg}') center/cover no-repeat;
  }
  /* Safe zone inside nye-2026-theme-frame.html (floating 82px badges top, pills bottom) */
  .safe {
    position: absolute;
    top: 148px;
    left: 84px;
    right: 84px;
    bottom: 98px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .eyebrow {
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.24em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 14px;
  }
  .headline {
    font-family: var(--heading);
    font-size: 112px;
    font-weight: 400;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    line-height: 0.94;
    color: var(--ink);
    text-shadow: 0 4px 28px rgba(0, 0, 0, 0.45);
  }
  .headline-accent {
    color: var(--gold);
  }
  .subtitle {
    font-size: 28px;
    font-weight: 300;
    color: var(--ink-soft);
    margin-top: 18px;
    max-width: 1080px;
    line-height: 1.45;
  }
  /* Overview grid */
  .overview-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 28px;
    margin-top: 40px;
  }
  .glass-card {
    position: relative;
    overflow: hidden;
    background: linear-gradient(145deg, rgba(255, 255, 255, 0.11) 0%, rgba(16, 24, 34, 0.46) 100%);
    border: 1px solid var(--line);
    border-radius: 26px;
    padding: 36px 42px;
    backdrop-filter: blur(22px) saturate(135%);
    box-shadow: 0 18px 44px rgba(0, 0, 0, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }
  .card-num-row {
    display: flex;
    align-items: center;
    gap: 14px;
  }
  .goal-num {
    font-family: var(--heading);
    font-size: 26px;
    font-weight: 400;
    letter-spacing: 0.18em;
    color: var(--gold);
    text-transform: uppercase;
  }
  .goal-rule {
    height: 1px;
    flex: 1;
    background: linear-gradient(90deg, rgba(255, 231, 163, 0.45) 0%, rgba(255, 231, 163, 0) 100%);
  }
  .goal-title {
    font-family: var(--heading);
    font-size: 48px;
    font-weight: 400;
    letter-spacing: 0.02em;
    text-transform: uppercase;
    margin-top: 10px;
    color: var(--ink);
  }
  .goal-desc {
    font-size: 22px;
    font-weight: 300;
    color: var(--muted);
    margin-top: 10px;
    line-height: 1.45;
  }
  .url-pill {
    display: inline-block;
    margin-top: 22px;
    padding: 8px 20px;
    border-radius: 999px;
    background: rgba(131, 29, 22, 0.34);
    border: 1px solid rgba(255, 231, 163, 0.34);
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.04em;
    color: var(--ink);
  }
  /* Spotlight layout */
  .watermark-num {
    position: absolute;
    right: 64px;
    top: 86px;
    font-family: var(--heading);
    font-size: 380px;
    font-weight: 300;
    line-height: 0.85;
    letter-spacing: -0.02em;
    color: rgba(255, 231, 163, 0.08);
    pointer-events: none;
    user-select: none;
  }
  .spotlight-grid {
    display: grid;
    grid-template-columns: 1.15fr 0.85fr;
    gap: 48px;
    align-items: center;
  }
  .spotlight-left {
    padding-right: 16px;
  }
  .accent-bar {
    width: 84px;
    height: 3px;
    border-radius: 999px;
    background: linear-gradient(90deg, var(--crimson) 0%, var(--gold) 100%);
    margin: 26px 0;
  }
  .spotlight-lead {
    font-size: 30px;
    font-weight: 300;
    color: var(--ink-soft);
    line-height: 1.48;
    max-width: 840px;
  }
  .spotlight-url-wrap {
    margin-top: 34px;
    display: inline-flex;
    align-items: center;
    gap: 14px;
    padding: 12px 28px;
    border-radius: 999px;
    background: linear-gradient(90deg, rgba(131, 29, 22, 0.56) 0%, rgba(16, 24, 34, 0.52) 100%);
    border: 1px solid rgba(255, 231, 163, 0.42);
    backdrop-filter: blur(18px);
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.28);
  }
  .url-dot {
    width: 9px;
    height: 9px;
    border-radius: 50%;
    background: var(--gold);
  }
  .spotlight-url {
    font-size: 24px;
    font-weight: 400;
    letter-spacing: 0.05em;
    color: var(--ink);
  }
  .scripture-panel {
    background: linear-gradient(155deg, rgba(255, 255, 255, 0.12) 0%, rgba(14, 22, 32, 0.5) 100%);
    border: 1px solid rgba(255, 231, 163, 0.26);
    border-radius: 28px;
    padding: 46px 48px;
    backdrop-filter: blur(24px) saturate(135%);
    box-shadow: 0 22px 54px rgba(0, 0, 0, 0.34), inset 0 1px 0 rgba(255, 255, 255, 0.22);
  }
  .scripture-label {
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: var(--gold-soft);
    margin-bottom: 20px;
  }
  .scripture-text {
    font-family: var(--scripture);
    font-size: 36px;
    font-weight: 400;
    font-style: italic;
    line-height: 1.48;
    color: var(--ink);
  }
  .scripture-ref {
    margin-top: 26px;
    font-family: var(--heading);
    font-size: 26px;
    font-weight: 400;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .habits-row {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin-top: 30px;
  }
  .habit-chip {
    padding: 8px 18px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid var(--line-soft);
    font-size: 20px;
    font-weight: 300;
    letter-spacing: 0.03em;
    color: var(--ink-soft);
  }
</style>
</head>
<body>
  <div class="canvas">
    ${body}
  </div>
</body>
</html>`;
}

const bgHorizon = bgDataUri('nye-horizon.jpg');

const slides = [
  {
    file: '00-goals-overview.png',
    ambientOverlay:
      'radial-gradient(circle at 18% 24%, rgba(193, 18, 31, 0.22) 0%, transparent 48%), radial-gradient(circle at 82% 76%, rgba(255, 231, 163, 0.16) 0%, transparent 52%)',
    body: `
      <div class="safe">
        <div class="eyebrow">Simple, Faithful Habits for the New Year</div>
        <div class="headline">2027 Spiritual <span class="headline-accent">Goals</span></div>
        <div class="overview-grid">
          <div class="glass-card">
            <div class="card-num-row">
              <div class="goal-num">Goal 01</div>
              <div class="goal-rule"></div>
            </div>
            <div class="goal-title">Read the Bible in a Year</div>
            <div class="goal-desc">Daily Scripture reading to anchor every week in God’s Word.</div>
            <div class="url-pill">strongerbygrace.com/daily-bible</div>
          </div>
          <div class="glass-card">
            <div class="card-num-row">
              <div class="goal-num">Goal 02</div>
              <div class="goal-rule"></div>
            </div>
            <div class="goal-title">Pray Daily</div>
            <div class="goal-desc">Morning and evening prayer for our families, our church, and the nations.</div>
            <div class="url-pill">strongerbygrace.com/prayer</div>
          </div>
          <div class="glass-card">
            <div class="card-num-row">
              <div class="goal-num">Goal 03</div>
              <div class="goal-rule"></div>
            </div>
            <div class="goal-title">Reach Others with Our Faith</div>
            <div class="goal-desc">Share the Gospel honestly and invite people to meet Jesus.</div>
            <div class="url-pill">strongerbygrace.com/invitation</div>
          </div>
          <div class="glass-card">
            <div class="card-num-row">
              <div class="goal-num">Goal 04</div>
              <div class="goal-rule"></div>
            </div>
            <div class="goal-title">Draw Closer to Jesus Christ</div>
            <div class="goal-desc">Grow in daily discipleship, humility, and steady obedience.</div>
            <div class="url-pill">strongerbygrace.com/daily-discipleship</div>
          </div>
        </div>
      </div>
    `,
  },
  {
    file: '01-read-the-bible-in-a-year.png',
    ambientOverlay:
      'radial-gradient(circle at 22% 28%, rgba(255, 231, 163, 0.22) 0%, transparent 50%), radial-gradient(circle at 86% 72%, rgba(131, 29, 22, 0.26) 0%, transparent 52%)',
    body: `
      <div class="watermark-num">01</div>
      <div class="safe">
        <div class="spotlight-grid">
          <div class="spotlight-left">
            <div class="eyebrow">2027 Spiritual Goal 01 of 04</div>
            <div class="headline">Read the Bible<br /><span class="headline-accent">in a Year</span></div>
            <div class="accent-bar"></div>
            <div class="spotlight-lead">Anchor every morning and every week in God’s Word — one steady day at a time through 2027.</div>
            <div class="habits-row">
              <div class="habit-chip">Daily Reading Plan</div>
              <div class="habit-chip">Old &amp; New Testament</div>
              <div class="habit-chip">Steady Progress</div>
            </div>
            <div class="spotlight-url-wrap">
              <div class="url-dot"></div>
              <div class="spotlight-url">strongerbygrace.com/daily-bible</div>
            </div>
          </div>
          <div class="scripture-panel">
            <div class="scripture-label">Scripture · ESV</div>
            <div class="scripture-text">“Your word is a lamp to my feet and a light to my path.”</div>
            <div class="scripture-ref">Psalm 119:105 (ESV)</div>
          </div>
        </div>
      </div>
    `,
  },
  {
    file: '02-pray-daily.png',
    ambientOverlay:
      'radial-gradient(circle at 78% 22%, rgba(255, 231, 163, 0.2) 0%, transparent 48%), radial-gradient(circle at 18% 82%, rgba(193, 18, 31, 0.24) 0%, transparent 54%)',
    body: `
      <div class="watermark-num">02</div>
      <div class="safe">
        <div class="spotlight-grid">
          <div class="spotlight-left">
            <div class="eyebrow">2027 Spiritual Goal 02 of 04</div>
            <div class="headline">Pray<br /><span class="headline-accent">Daily</span></div>
            <div class="accent-bar"></div>
            <div class="spotlight-lead">Morning and evening prayer — lifting up our families, our church, and believers under persecution across the world.</div>
            <div class="habits-row">
              <div class="habit-chip">Morning &amp; Evening</div>
              <div class="habit-chip">Families &amp; Church</div>
              <div class="habit-chip">World Missions Watch</div>
            </div>
            <div class="spotlight-url-wrap">
              <div class="url-dot"></div>
              <div class="spotlight-url">strongerbygrace.com/prayer</div>
            </div>
          </div>
          <div class="scripture-panel">
            <div class="scripture-label">Scripture · ESV</div>
            <div class="scripture-text">“Rejoice always, pray without ceasing, give thanks in all circumstances; for this is the will of God in Christ Jesus for you.”</div>
            <div class="scripture-ref">1 Thessalonians 5:16–18 (ESV)</div>
          </div>
        </div>
      </div>
    `,
  },
  {
    file: '03-reach-others-with-our-faith.png',
    ambientOverlay:
      'radial-gradient(circle at 20% 72%, rgba(193, 18, 31, 0.28) 0%, transparent 54%), radial-gradient(circle at 80% 24%, rgba(255, 231, 163, 0.16) 0%, transparent 46%)',
    body: `
      <div class="watermark-num">03</div>
      <div class="safe">
        <div class="spotlight-grid">
          <div class="spotlight-left">
            <div class="eyebrow">2027 Spiritual Goal 03 of 04</div>
            <div class="headline">Reach Others<br /><span class="headline-accent">with Our Faith</span></div>
            <div class="accent-bar"></div>
            <div class="spotlight-lead">Share the Gospel honestly, live with quiet compassion, and invite people to meet Jesus.</div>
            <div class="habits-row">
              <div class="habit-chip">Honest Witness</div>
              <div class="habit-chip">Open Invitation</div>
              <div class="habit-chip">Neighbors &amp; Nations</div>
            </div>
            <div class="spotlight-url-wrap">
              <div class="url-dot"></div>
              <div class="spotlight-url">strongerbygrace.com/invitation</div>
            </div>
          </div>
          <div class="scripture-panel">
            <div class="scripture-label">Scripture · ESV</div>
            <div class="scripture-text">“Go therefore and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,”</div>
            <div class="scripture-ref">Matthew 28:19 (ESV)</div>
          </div>
        </div>
      </div>
    `,
  },
  {
    file: '04-draw-closer-to-jesus-christ.png',
    ambientOverlay:
      'radial-gradient(circle at 50% 28%, rgba(255, 231, 163, 0.2) 0%, transparent 54%), radial-gradient(circle at 82% 82%, rgba(131, 29, 22, 0.24) 0%, transparent 48%)',
    body: `
      <div class="watermark-num">04</div>
      <div class="safe">
        <div class="spotlight-grid">
          <div class="spotlight-left">
            <div class="eyebrow">2027 Spiritual Goal 04 of 04</div>
            <div class="headline">Draw Closer<br /><span class="headline-accent">to Jesus Christ</span></div>
            <div class="accent-bar"></div>
            <div class="spotlight-lead">Grow in daily discipleship, humility, and steady obedience throughout every season of 2027.</div>
            <div class="habits-row">
              <div class="habit-chip">Daily Discipleship</div>
              <div class="habit-chip">Humility</div>
              <div class="habit-chip">Steady Obedience</div>
            </div>
            <div class="spotlight-url-wrap">
              <div class="url-dot"></div>
              <div class="spotlight-url">strongerbygrace.com/daily-discipleship</div>
            </div>
          </div>
          <div class="scripture-panel">
            <div class="scripture-label">Scripture · ESV</div>
            <div class="scripture-text">“Draw near to God, and he will draw near to you.”</div>
            <div class="scripture-ref">James 4:8a (ESV)</div>
          </div>
        </div>
      </div>
    `,
  },
];

async function main() {
  const { chromium } = loadPlaywright();
  const executablePath = findChromium();
  const browser = await chromium.launch({ headless: true, executablePath });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  for (const s of slides) {
    const html = baseHtml({
      bg: bgHorizon,
      ambientOverlay: s.ambientOverlay,
      body: s.body,
    });
    await page.setContent(html, { waitUntil: 'networkidle' });
    const outPath = path.join(HERE, s.file);
    await page.screenshot({ path: outPath });
    console.log('Rendered', s.file);
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
