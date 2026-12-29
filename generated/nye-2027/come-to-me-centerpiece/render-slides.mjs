import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const HERE = path.dirname(__filename);
const NYE_ROOT = path.resolve(HERE, '..');
const TEMPLATE_BG_DIR = path.resolve(NYE_ROOT, '..', 'template', 'assets', 'backgrounds');
const NYE_ASSETS_DIR = path.join(NYE_ROOT, 'assets');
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

function bgUri(dir, filename) {
  const full = path.join(dir, filename);
  const b64 = fs.readFileSync(full).toString('base64');
  return `data:image/jpeg;base64,${b64}`;
}

const BG = {
  nightHill: bgUri(TEMPLATE_BG_DIR, 'invitation-night-hill.jpg'),
  nightWatch: bgUri(TEMPLATE_BG_DIR, 'night-watch.jpg'),
  stillWaters: bgUri(TEMPLATE_BG_DIR, 'still-waters.jpg'),
  beginningSoon: bgUri(TEMPLATE_BG_DIR, 'beginning-soon.jpg'),
  crossHorizon: bgUri(TEMPLATE_BG_DIR, 'cross-horizon.jpg'),
  nyeHorizon: bgUri(NYE_ASSETS_DIR, 'nye-horizon.jpg'),
};

function wrapSlide({ bg, overlay, body, indexLabel }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1920, initial-scale=1" />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;500&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
<style>
  :root {
    --ink: #f5f5f2;
    --ink-soft: rgba(245, 245, 242, 0.88);
    --muted: rgba(224, 228, 232, 0.72);
    --crimson: #c1121f;
    --brand: #831D16;
    --gold: #ffe7a3;
    --line: rgba(245, 245, 242, 0.24);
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
      ${overlay},
      url('${bg}') center / cover no-repeat;
  }
  /* Safe zone inside nye-2026-theme-frame.html (floating 82px badges top, pills bottom) */
  .safe {
    position: absolute;
    top: 148px;
    bottom: 96px;
    left: 112px;
    right: 112px;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
  .safe.center {
    align-items: center;
    text-align: center;
  }
  .safe.left {
    align-items: flex-start;
    text-align: left;
  }
  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    font-family: var(--body);
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 28px;
    text-shadow: 0 2px 14px rgba(0, 0, 0, 0.75);
  }
  .eyebrow.crimson {
    color: #e86b72;
  }
  .cross-mark {
    display: inline-block;
    width: 18px;
    height: 18px;
    position: relative;
  }
  .cross-mark::before,
  .cross-mark::after {
    content: '';
    position: absolute;
    background: var(--crimson);
  }
  .cross-mark::before {
    left: 8px;
    top: 0;
    width: 2px;
    height: 18px;
  }
  .cross-mark::after {
    left: 0;
    top: 6px;
    width: 18px;
    height: 2px;
  }
  .title-xl {
    font-family: var(--heading);
    font-size: 138px;
    font-weight: 300;
    line-height: 0.96;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--ink);
    text-shadow: 0 6px 36px rgba(0, 0, 0, 0.72);
  }
  .title-lg {
    font-family: var(--heading);
    font-size: 108px;
    font-weight: 300;
    line-height: 1.0;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: var(--ink);
    text-shadow: 0 6px 34px rgba(0, 0, 0, 0.72);
  }
  .accent-crimson { color: #d62839; }
  .accent-gold { color: var(--gold); }
  .rule {
    width: 78px;
    height: 2px;
    background: var(--crimson);
    margin: 34px 0;
    box-shadow: 0 2px 12px rgba(193, 18, 31, 0.55);
  }
  .rule.gold {
    background: var(--gold);
    box-shadow: 0 2px 12px rgba(255, 231, 163, 0.35);
  }
  .subtitle {
    font-family: var(--body);
    font-size: 36px;
    font-weight: 300;
    line-height: 1.48;
    letter-spacing: 0.01em;
    color: var(--ink-soft);
    max-width: 920px;
    text-shadow: 0 2px 18px rgba(0, 0, 0, 0.85);
  }
  .scripture {
    font-family: var(--scripture);
    font-size: 62px;
    font-weight: 400;
    font-style: italic;
    line-height: 1.42;
    letter-spacing: 0.005em;
    color: var(--ink);
    max-width: 1380px;
    text-shadow: 0 4px 28px rgba(0, 0, 0, 0.82);
  }
  .scripture-ref {
    font-family: var(--body);
    font-size: 22px;
    font-weight: 400;
    letter-spacing: 0.28em;
    text-transform: uppercase;
    color: var(--muted);
    margin-top: 10px;
    text-shadow: 0 2px 14px rgba(0, 0, 0, 0.85);
  }
  .bridge {
    font-family: var(--body);
    font-size: 32px;
    font-weight: 300;
    letter-spacing: 0.02em;
    color: var(--gold);
    margin-top: 32px;
    text-shadow: 0 2px 18px rgba(0, 0, 0, 0.85);
  }
  .prayer-text {
    font-family: var(--scripture);
    font-size: 56px;
    font-weight: 400;
    font-style: italic;
    line-height: 1.46;
    color: var(--ink);
    max-width: 1320px;
    text-shadow: 0 4px 28px rgba(0, 0, 0, 0.85);
  }
  .steps {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 64px;
    width: 100%;
    max-width: 1520px;
    margin-top: 28px;
  }
  .step {
    border-top: 1px solid rgba(255, 231, 163, 0.5);
    padding-top: 26px;
  }
  .step-num {
    font-family: var(--body);
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.2em;
    color: var(--gold);
    margin-bottom: 14px;
    text-shadow: 0 2px 12px rgba(0, 0, 0, 0.85);
  }
  .step-title {
    font-family: var(--heading);
    font-size: 54px;
    font-weight: 300;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--ink);
    margin-bottom: 14px;
    text-shadow: 0 3px 18px rgba(0, 0, 0, 0.85);
  }
  .step-desc {
    font-family: var(--body);
    font-size: 27px;
    font-weight: 300;
    line-height: 1.45;
    color: var(--ink-soft);
    text-shadow: 0 2px 14px rgba(0, 0, 0, 0.85);
  }
  .end-links {
    margin-top: 46px;
    font-family: var(--body);
    font-size: 24px;
    font-weight: 400;
    letter-spacing: 0.08em;
    color: var(--ink-soft);
    text-shadow: 0 2px 16px rgba(0, 0, 0, 0.9);
  }
  .end-links span {
    color: var(--gold);
    margin: 0 18px;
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

const SLIDES = [
  {
    file: '01-title.png',
    bg: BG.nightHill,
    overlay: 'linear-gradient(90deg, rgba(8, 10, 15, 0.84) 0%, rgba(8, 10, 15, 0.48) 56%, rgba(8, 10, 15, 0.20) 100%), linear-gradient(180deg, rgba(8, 10, 15, 0.40) 0%, rgba(8, 10, 15, 0.14) 55%, rgba(8, 10, 15, 0.62) 100%)',
    indexLabel: '01 / 10 · Come to Me',
    body: `
      <div class="safe left">
        <div class="eyebrow"><span class="cross-mark"></span>New Year’s Eve · Entering 2027</div>
        <h1 class="title-xl">Come<br /><span class="accent-crimson">To Me</span></h1>
        <div class="rule"></div>
        <p class="subtitle">An unhurried invitation for every weary heart<br />stepping across midnight tonight.</p>
      </div>`,
  },
  {
    file: '02-no-pretending.png',
    bg: BG.nightWatch,
    overlay: 'linear-gradient(180deg, rgba(8, 10, 16, 0.56) 0%, rgba(8, 10, 16, 0.42) 50%, rgba(8, 10, 16, 0.68) 100%), radial-gradient(circle at 50% 48%, rgba(8, 10, 16, 0.25) 0%, rgba(8, 10, 16, 0.68) 100%)',
    indexLabel: '02 / 10 · Right Here',
    body: `
      <div class="safe center">
        <div class="eyebrow">Right Here, Right Now</div>
        <h2 class="title-lg">No Pretending.</h2>
        <div class="rule gold"></div>
        <p class="subtitle" style="max-width: 1020px;">You don’t have to carry 2026 across midnight.<br />You don’t have to clean yourself up before you turn to Him.</p>
      </div>`,
  },
  {
    file: '03-if-the-year-was-heavy.png',
    bg: BG.nyeHorizon,
    overlay: 'linear-gradient(90deg, rgba(10, 12, 18, 0.80) 0%, rgba(10, 12, 18, 0.54) 60%, rgba(10, 12, 18, 0.34) 100%), linear-gradient(180deg, rgba(10, 12, 18, 0.44) 0%, rgba(10, 12, 18, 0.26) 50%, rgba(10, 12, 18, 0.68) 100%)',
    indexLabel: '03 / 10 · Honest Weight',
    body: `
      <div class="safe left">
        <div class="eyebrow crimson">If You Are Tired</div>
        <h2 class="title-lg">If the Year<br />Was Heavy</h2>
        <div class="rule"></div>
        <p class="subtitle" style="max-width: 960px;">Quiet grief. Unanswered prayers. The exhaustion of holding everything together and trying to be enough. Jesus did not skip past people like us—He called us by name.</p>
      </div>`,
  },
  {
    file: '04-matthew-11-28.png',
    bg: BG.stillWaters,
    overlay: 'linear-gradient(180deg, rgba(8, 11, 18, 0.64) 0%, rgba(8, 11, 18, 0.46) 50%, rgba(8, 11, 18, 0.74) 100%)',
    indexLabel: '04 / 10 · Scripture',
    body: `
      <div class="safe center">
        <div class="eyebrow">His Own Words</div>
        <p class="scripture">“Come to me, all who labor and are heavy laden, and I will give you rest.”</p>
        <div class="rule"></div>
        <div class="scripture-ref">Matthew 11:28 · ESV</div>
      </div>`,
  },
  {
    file: '05-matthew-11-29.png',
    bg: BG.stillWaters,
    overlay: 'radial-gradient(circle at 50% 42%, rgba(131, 29, 22, 0.18) 0%, rgba(8, 11, 18, 0.68) 72%), linear-gradient(180deg, rgba(8, 11, 18, 0.52) 0%, rgba(8, 11, 18, 0.42) 50%, rgba(8, 11, 18, 0.72) 100%)',
    indexLabel: '05 / 10 · Scripture',
    body: `
      <div class="safe center">
        <div class="eyebrow">Gentle &amp; Lowly</div>
        <p class="scripture">“Take my yoke upon you, and learn from me, for I am gentle and lowly in heart, and you will find rest for your souls.”</p>
        <div class="rule gold"></div>
        <div class="scripture-ref">Matthew 11:29 · ESV</div>
      </div>`,
  },
  {
    file: '06-matthew-11-30.png',
    bg: BG.beginningSoon,
    overlay: 'linear-gradient(180deg, rgba(8, 11, 18, 0.62) 0%, rgba(8, 11, 18, 0.48) 50%, rgba(8, 11, 18, 0.74) 100%)',
    indexLabel: '06 / 10 · Scripture',
    body: `
      <div class="safe center">
        <div class="eyebrow">His Promise</div>
        <p class="scripture">“For my yoke is easy, and my burden is light.”</p>
        <div class="rule"></div>
        <div class="scripture-ref">Matthew 11:30 · ESV</div>
        <p class="bridge">Not another demand. Rest for your soul.</p>
      </div>`,
  },
  {
    file: '07-the-cross.png',
    bg: BG.crossHorizon,
    overlay: 'linear-gradient(90deg, rgba(8, 10, 15, 0.86) 0%, rgba(8, 10, 15, 0.54) 56%, rgba(8, 10, 15, 0.16) 100%), linear-gradient(180deg, rgba(8, 10, 15, 0.36) 0%, rgba(8, 10, 15, 0.16) 55%, rgba(8, 10, 15, 0.62) 100%)',
    indexLabel: '07 / 10 · The Gospel',
    body: `
      <div class="safe left">
        <div class="eyebrow crimson">What He Has Done</div>
        <h2 class="title-lg">Mercy Reaches<br />Further Than Ruin</h2>
        <div class="rule"></div>
        <p class="subtitle" style="max-width: 860px;">Jesus stepped into the darkness we could not fix, carried the weight of our sin, and opened the road back to the Father.</p>
      </div>`,
  },
  {
    file: '08-a-quiet-prayer.png',
    bg: BG.crossHorizon,
    overlay: 'linear-gradient(180deg, rgba(8, 10, 15, 0.68) 0%, rgba(8, 10, 15, 0.62) 50%, rgba(8, 10, 15, 0.78) 100%)',
    indexLabel: '08 / 10 · Pause & Pray',
    body: `
      <div class="safe center">
        <div class="eyebrow">Pause &amp; Pray</div>
        <p class="prayer-text">“Jesus, I come to You weary and honest.<br />Take what I cannot carry.<br />Lead me into 2027 in Your rest.”</p>
        <div class="rule gold"></div>
        <p class="bridge" style="margin-top: 8px;">Take a breath. He hears you.</p>
      </div>`,
  },
  {
    file: '09-entering-2027.png',
    bg: BG.nyeHorizon,
    overlay: 'linear-gradient(180deg, rgba(8, 11, 18, 0.68) 0%, rgba(8, 11, 18, 0.56) 52%, rgba(8, 11, 18, 0.78) 100%)',
    indexLabel: '09 / 10 · Entering 2027',
    body: `
      <div class="safe left">
        <div class="eyebrow">Stepping Into 2027</div>
        <h2 class="title-lg">One Honest Step</h2>
        <div class="steps">
          <div class="step">
            <div class="step-num">01 · MEET JESUS</div>
            <div class="step-title">Come As You Are</div>
            <p class="step-desc">Bring your real questions, your fatigue, and your hope straight to Him.</p>
          </div>
          <div class="step">
            <div class="step-num">02 · KNOW HIS WORK</div>
            <div class="step-title">Grace Is A Gift</div>
            <p class="step-desc">Not a wage you earn, not a streak you protect—mercy already paid for at the cross.</p>
          </div>
          <div class="step">
            <div class="step-num">03 · FOLLOW HIM</div>
            <div class="step-title">Walk With Him</div>
            <p class="step-desc">Learn His gentle pace, open His Word, and step into 2027 one day at a time.</p>
          </div>
        </div>
      </div>`,
  },
  {
    file: '10-end-card.png',
    bg: BG.nightHill,
    overlay: 'linear-gradient(180deg, rgba(8, 10, 15, 0.62) 0%, rgba(8, 10, 15, 0.44) 50%, rgba(8, 10, 15, 0.76) 100%)',
    indexLabel: '10 / 10 · Stronger by Grace',
    body: `
      <div class="safe center">
        <div class="eyebrow"><span class="cross-mark"></span>Stronger by Grace · 2027</div>
        <h2 class="title-xl">Come <span class="accent-gold">To Him.</span></h2>
        <div class="rule"></div>
        <p class="subtitle">You are invited tonight.</p>
        <div class="end-links">www.strongerbygrace.com/invitation <span>·</span> www.strongerbygrace.com/live</div>
      </div>`,
  },
];

async function main() {
  const { chromium } = loadPlaywright();
  const executablePath = findChromium();
  const browser = await chromium.launch({
    headless: true,
    ...(executablePath ? { executablePath } : {}),
  });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });

  for (const s of SLIDES) {
    const html = wrapSlide(s);
    await page.setContent(html, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(120);
    const outPath = path.join(HERE, s.file);
    await page.screenshot({ path: outPath, type: 'png' });
    console.log(`Rendered ${s.file}`);
  }

  await browser.close();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
