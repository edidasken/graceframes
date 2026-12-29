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

function bgDataUri(name) {
  const full = path.join(ASSETS, name);
  return `data:image/jpeg;base64,${fs.readFileSync(full).toString('base64')}`;
}

/**
 * Headerless 1920x1080 inner slide shell designed to sit directly behind
 * the primary NYE 2026 theme frame (header: 102px, footer: 68px).
 */
function innerShell({ bg, tint = 'rgba(10, 14, 20, 0.42)', body }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;500&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
<style>
  :root {
    --ink: #f5f5f2;
    --muted: #c8d2d2;
    --soft: rgba(245, 245, 242, 0.68);
    --brand: #831D16;
    --crimson: #c1121f;
    --emerald: #1c4a3e;
    --gold: #ffe7a3;
    --gold-deep: #e8b95b;
    --glass: rgba(11, 16, 22, 0.60);
    --glass-crimson: rgba(58, 16, 16, 0.50);
    --line: rgba(245, 245, 242, 0.20);
    --line-crimson: rgba(193, 18, 31, 0.48);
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
    font-weight: 400;
  }
  .canvas {
    position: relative;
    width: 1920px;
    height: 1080px;
    background:
      linear-gradient(125deg, rgba(131, 29, 22, 0.16) 0%, rgba(10, 14, 20, 0.08) 46%, rgba(28, 74, 62, 0.18) 100%),
      linear-gradient(180deg, rgba(8, 11, 16, 0.58) 0%, ${tint} 48%, rgba(8, 10, 13, 0.78) 100%),
      url('${bg}') center/cover no-repeat;
  }
  /* Safe inner region inside nye-2026-theme-frame.html (floating 82px badges top, pills bottom) */
  .safe {
    position: absolute;
    top: 148px;
    left: 84px;
    right: 84px;
    bottom: 96px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
  }
  .eyebrow {
    font-family: var(--body);
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.22em;
    text-transform: uppercase;
    color: var(--gold);
  }
  .title {
    font-family: var(--heading);
    font-size: 98px;
    font-weight: 400;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    line-height: 0.94;
    margin-top: 10px;
  }
  .subtitle {
    font-size: 26px;
    font-weight: 300;
    color: var(--muted);
    line-height: 1.45;
    max-width: 1080px;
    margin-top: 14px;
  }
  .flag-accent {
    display: flex;
    width: 144px;
    height: 3px;
    border-radius: 999px;
    overflow: hidden;
    margin-bottom: 16px;
    opacity: 0.85;
  }
  .flag-accent span:nth-child(1) { flex: 1; background: #1c1d20; }
  .flag-accent span:nth-child(2) { flex: 1; background: #831D16; }
  .flag-accent span:nth-child(3) { flex: 1; background: #1c4a3e; }
  .glass {
    background: var(--glass);
    border: 1px solid var(--line);
    border-radius: 26px;
    backdrop-filter: blur(20px) saturate(125%);
  }
  .pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 9px 22px;
    border-radius: 999px;
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--gold);
    border: 1px solid rgba(255, 231, 163, 0.34);
    background: rgba(131, 29, 22, 0.28);
  }
  .source-line {
    font-size: 20px;
    font-weight: 300;
    letter-spacing: 0.06em;
    color: var(--soft);
  }
  .source-line strong {
    font-weight: 400;
    color: var(--ink);
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="safe">${body}</div>
  </div>
</body>
</html>`;
}

// SVG Radial Gauge for 94.47 / 100 Restriction Score
function radialGaugeSvg(score) {
  const size = 430;
  const stroke = 20;
  const radius = (size - stroke) / 2 - 14;
  const circ = 2 * Math.PI * radius;
  const pct = Math.max(0, Math.min(1, score / 100));
  const dash = circ * pct;
  const gap = circ - dash;

  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-label="Restriction Score ${score} out of 100">
      <defs>
        <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#c1121f" />
          <stop offset="55%" stop-color="#e05a2b" />
          <stop offset="100%" stop-color="#ffe7a3" />
        </linearGradient>
      </defs>
      <circle cx="${size / 2}" cy="${size / 2}" r="${radius}" fill="none" stroke="rgba(245,245,242,0.10)" stroke-width="${stroke}" />
      <circle cx="${size / 2}" cy="${size / 2}" r="${radius - 26}" fill="none" stroke="rgba(255,231,163,0.12)" stroke-width="1" stroke-dasharray="4 10" />
      <circle
        cx="${size / 2}" cy="${size / 2}" r="${radius}"
        fill="none" stroke="url(#scoreGrad)" stroke-width="${stroke}" stroke-linecap="round"
        stroke-dasharray="${dash.toFixed(2)} ${gap.toFixed(2)}"
        transform="rotate(-90 ${size / 2} ${size / 2})"
      />
      <text x="50%" y="44%" text-anchor="middle" dominant-baseline="middle"
            font-family="Barlow Condensed, sans-serif" font-size="96" font-weight="400" fill="#ffe7a3">${score}</text>
      <text x="50%" y="59%" text-anchor="middle" dominant-baseline="middle"
            font-family="Inter, sans-serif" font-size="22" font-weight="300" letter-spacing="2.5" fill="#c8d2d2">OUT OF 100</text>
      <text x="50%" y="69%" text-anchor="middle" dominant-baseline="middle"
            font-family="Inter, sans-serif" font-size="20" font-weight="400" letter-spacing="1.5" fill="rgba(245,245,242,0.78)">RESTRICTION SCORE</text>
    </svg>
  `;
}

const slides = [
  {
    file: 'slide-01-entering-2027.png',
    html: innerShell({
      bg: bgDataUri('kabul-dusk.jpg'),
      tint: 'rgba(10, 14, 20, 0.34)',
      body: `
        <div>
          <div class="flag-accent"><span></span><span></span><span></span></div>
          <div class="eyebrow">Spotlight Country: Afghanistan · Entering 2027</div>
          <div class="title" style="font-size:122px; margin-top:14px;">Afghanistan</div>
          <div class="subtitle">Before midnight reaches Pacific Time, Kabul welcomes the new year. Pause with us at <strong style="color:var(--ink); font-weight:500;">11:30 AM PT</strong> to lift up believers across the Hindu Kush.</div>
        </div>

        <div class="glass" style="padding:36px 46px;">
          <div style="display:grid; grid-template-columns:1fr 1.2fr 1fr; align-items:center; gap:36px;">
            <div>
              <div style="font-size:20px; letter-spacing:0.12em; text-transform:uppercase; color:var(--soft);">Pacific Time · Dec 31, 2026</div>
              <div style="font-family:var(--heading); font-size:74px; font-weight:400; color:var(--ink); line-height:1.05; margin-top:8px;">11:30 AM PT</div>
              <div style="font-size:22px; font-weight:300; color:var(--muted); margin-top:4px;">Broadcast Prayer Watch Opens</div>
            </div>

            <div style="text-align:center;">
              <div class="pill" style="margin-bottom:18px;">+12h 30m Ahead of Pacific</div>
              <div style="display:flex; align-items:center; gap:12px;">
                <span style="width:10px; height:10px; border-radius:999px; background:var(--crimson); flex-shrink:0;"></span>
                <span style="flex:1; height:1px; background:linear-gradient(90deg, var(--crimson), var(--gold), #2b6f5c);"></span>
                <span style="width:10px; height:10px; border-radius:999px; background:var(--gold); flex-shrink:0;"></span>
              </div>
              <div style="font-size:20px; letter-spacing:0.09em; text-transform:uppercase; color:var(--soft); margin-top:14px;">Kabul, Afghanistan · AFT (UTC+4:30)</div>
            </div>

            <div style="text-align:right;">
              <div style="font-size:20px; letter-spacing:0.12em; text-transform:uppercase; color:var(--gold);">Kabul Time · Jan 1, 2027</div>
              <div style="font-family:var(--heading); font-size:74px; font-weight:400; color:var(--gold); line-height:1.05; margin-top:8px;">12:00 AM AFT</div>
              <div style="font-size:22px; font-weight:300; color:var(--muted); margin-top:4px;">New Year Begins in Afghanistan</div>
            </div>
          </div>
        </div>
      `,
    }),
  },
  {
    file: 'slide-02-bible-access-score.png',
    html: innerShell({
      bg: bgDataUri('afghanistan-prayer.jpg'),
      tint: 'rgba(10, 14, 20, 0.44)',
      body: `
        <div>
          <div class="flag-accent"><span></span><span></span><span></span></div>
          <div class="eyebrow">Verified Restrictions Data · bibleaccesslist.org</div>
          <div class="title">Bible Access Crisis</div>
        </div>

        <div style="display:grid; grid-template-columns:496px 1fr; gap:48px; align-items:center;">
          <div class="glass" style="padding:28px; display:flex; align-items:center; justify-content:center; border-color:rgba(193,18,31,0.42); background:var(--glass-crimson);">
            ${radialGaugeSvg(94.47)}
          </div>

          <div style="display:flex; flex-direction:column; gap:24px;">
            <div class="glass" style="padding:30px 38px; display:flex; align-items:center; justify-content:space-between; border-left:4px solid var(--crimson);">
              <div>
                <div style="font-size:20px; letter-spacing:0.14em; text-transform:uppercase; color:var(--soft);">Global Bible Restrictions Rank</div>
                <div style="font-size:22px; font-weight:300; color:var(--muted); margin-top:6px;">Most restricted nation for Scripture access worldwide</div>
              </div>
              <div style="font-family:var(--heading); font-size:96px; font-weight:400; color:var(--gold); line-height:1;">#1</div>
            </div>

            <div class="glass" style="padding:28px 38px; display:flex; align-items:center; justify-content:space-between; gap:20px;">
              <div>
                <div style="font-size:20px; letter-spacing:0.14em; text-transform:uppercase; color:var(--soft);">Access Classification</div>
                <div style="font-family:var(--heading); font-size:52px; font-weight:400; color:var(--ink); letter-spacing:0.03em; text-transform:uppercase; margin-top:4px;">Maximum Access Restrictions</div>
              </div>
              <div class="pill" style="border-color:rgba(193,18,31,0.55); background:rgba(131,29,22,0.42); color:var(--ink); white-space:nowrap;">Extreme Risk</div>
            </div>

            <div style="display:grid; grid-template-columns:1fr 1fr; gap:24px;">
              <div class="glass" style="padding:22px 30px;">
                <div style="font-size:20px; letter-spacing:0.1em; text-transform:uppercase; color:var(--soft);">10/40 Window · Central Asia</div>
                <div style="font-family:var(--heading); font-size:44px; font-weight:400; color:var(--ink); margin-top:4px;">58 / 58 Unreached</div>
              </div>
              <div class="glass" style="padding:22px 30px;">
                <div style="font-size:20px; letter-spacing:0.1em; text-transform:uppercase; color:var(--soft);">Open Doors World Watch List</div>
                <div style="font-family:var(--heading); font-size:44px; font-weight:400; color:var(--gold); margin-top:4px;">Rank #10</div>
              </div>
            </div>
          </div>
        </div>

        <div class="source-line">Sources: <strong>bibleaccesslist.org</strong> · <strong>strongerbygrace.com/world-missions/country/afghanistan/</strong></div>
      `,
    }),
  },
  {
    file: 'slide-03-population-and-shortage.png',
    html: innerShell({
      bg: bgDataUri('hindu-kush-valley.jpg'),
      tint: 'rgba(10, 14, 20, 0.42)',
      body: `
        <div>
          <div class="flag-accent"><span></span><span></span><span></span></div>
          <div class="eyebrow">The Nation &amp; The Underground Church</div>
          <div class="title">People &amp; Scripture Need</div>
        </div>

        <div style="display:grid; grid-template-columns:1.05fr 1fr; gap:36px; align-items:stretch;">
          <div class="glass" style="padding:44px 48px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="font-size:20px; letter-spacing:0.14em; text-transform:uppercase; color:var(--soft);">Population (bibleaccesslist.org)</div>
              <div style="font-family:var(--heading); font-size:126px; font-weight:400; color:var(--gold); line-height:0.95; margin-top:10px;">~43.8M</div>
              <div style="font-size:24px; font-weight:300; color:var(--muted); line-height:1.5; margin-top:18px;">A tiny evangelical remnant — roughly <strong style="color:var(--ink); font-weight:400;">0.02%</strong> of the nation — gathers quietly through secret networks with no public visibility.</div>
            </div>
            <div style="margin-top:34px;">
              <div style="display:flex; justify-content:space-between; font-size:20px; letter-spacing:0.08em; text-transform:uppercase; color:var(--soft); margin-bottom:12px;">
                <span>Bible Restrictions Score (#1)</span>
                <span style="color:var(--gold);">94.47 / 100</span>
              </div>
              <div style="height:10px; border-radius:999px; background:rgba(245,245,242,0.12); overflow:hidden;">
                <div style="width:94.47%; height:100%; background:linear-gradient(90deg, #831D16, #c1121f);"></div>
              </div>
            </div>
          </div>

          <div class="glass" style="padding:44px 48px; display:flex; flex-direction:column; justify-content:space-between;">
            <div>
              <div style="font-size:20px; letter-spacing:0.14em; text-transform:uppercase; color:var(--soft);">Unreached People Groups</div>
              <div style="font-family:var(--heading); font-size:126px; font-weight:400; color:var(--ink); line-height:0.95; margin-top:10px;">58 of 58</div>
              <div style="font-size:24px; font-weight:300; color:var(--muted); line-height:1.5; margin-top:18px;">Every single people group in Afghanistan remains unreached — pray for safe, protected access to God’s Word in heart languages.</div>
            </div>
            <div style="margin-top:34px;">
              <div style="display:flex; justify-content:space-between; font-size:20px; letter-spacing:0.08em; text-transform:uppercase; color:var(--soft); margin-bottom:12px;">
                <span>Unreached Share</span>
                <span style="color:var(--gold);">100% Unreached</span>
              </div>
              <div style="height:10px; border-radius:999px; background:rgba(245,245,242,0.12); overflow:hidden;">
                <div style="width:100%; height:100%; background:linear-gradient(90deg, #831D16, #c1121f, #e8b95b);"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="source-line">Data: <strong>bibleaccesslist.org</strong> · <strong>World Missions Registry</strong> (Joshua Project &amp; Operation World)</div>
      `,
    }),
  },
  {
    file: 'slide-04-how-to-pray.png',
    html: innerShell({
      bg: bgDataUri('afghanistan-prayer.jpg'),
      tint: 'rgba(10, 14, 20, 0.50)',
      body: `
        <div>
          <div class="flag-accent"><span></span><span></span><span></span></div>
          <div class="eyebrow">How to Pray Tonight</div>
          <div class="title">Afghanistan Prayer Watch</div>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:28px;">
          <div class="glass" style="padding:34px 40px; border-left:3px solid var(--crimson);">
            <div style="font-family:var(--heading); font-size:24px; letter-spacing:0.2em; color:var(--gold);">01 · PROTECTION</div>
            <div style="font-family:var(--heading); font-size:48px; font-weight:400; color:var(--ink); margin-top:6px;">Secret Fellowships</div>
            <div style="font-size:21px; font-weight:300; color:var(--muted); line-height:1.48; margin-top:10px;">Cover isolated believers and underground networks gathering quietly without public visibility across Kabul and the provinces.</div>
          </div>

          <div class="glass" style="padding:34px 40px; border-left:3px solid #2b6f5c;">
            <div style="font-family:var(--heading); font-size:24px; letter-spacing:0.2em; color:var(--gold);">02 · GOD’S WORD</div>
            <div style="font-family:var(--heading); font-size:48px; font-weight:400; color:var(--ink); margin-top:6px;">Safe Scripture Access</div>
            <div style="font-size:21px; font-weight:300; color:var(--muted); line-height:1.48; margin-top:10px;">Pray for wise, protected translation and distribution so Afghans can encounter Scripture in their heart languages.</div>
          </div>

          <div class="glass" style="padding:34px 40px; border-left:3px solid var(--gold-deep);">
            <div style="font-family:var(--heading); font-size:24px; letter-spacing:0.2em; color:var(--gold);">03 · WOMEN &amp; FAMILIES</div>
            <div style="font-family:var(--heading); font-size:48px; font-weight:400; color:var(--ink); margin-top:6px;">Justice &amp; Comfort</div>
            <div style="font-size:21px; font-weight:300; color:var(--muted); line-height:1.48; margin-top:10px;">Lift up women, widows, and families facing severe hardship — that broadcast and written hope would reach them with Christ’s love.</div>
          </div>

          <div class="glass" style="padding:34px 40px; border-left:3px solid var(--crimson);">
            <div style="font-family:var(--heading); font-size:24px; letter-spacing:0.2em; color:var(--gold);">04 · ENDURANCE IN 2027</div>
            <div style="font-family:var(--heading); font-size:48px; font-weight:400; color:var(--ink); margin-top:6px;">Courage &amp; Peace</div>
            <div style="font-size:21px; font-weight:300; color:var(--muted); line-height:1.48; margin-top:10px;">Ask the Lord to strengthen the faith, unity, and enduring hope of every believer stepping into 2027 under maximum restriction.</div>
          </div>
        </div>

        <div class="source-line">Pause for silent or spoken prayer · <strong>#1 Most Restricted Nation for Bible Access</strong></div>
      `,
    }),
  },
  {
    file: 'slide-05-closing-watch.png',
    html: innerShell({
      bg: bgDataUri('kabul-dusk.jpg'),
      tint: 'rgba(8, 11, 16, 0.44)',
      body: `
        <div style="flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; text-align:center;">
          <div class="flag-accent" style="margin-bottom:26px;"><span></span><span></span><span></span></div>
          <div class="eyebrow">Standing With the Underground Church</div>
          <div class="title" style="font-size:108px; max-width:1320px; margin-top:18px; line-height:1.0;">
            Lord, Remember<br/><span style="color:var(--gold);">Afghanistan</span> in 2027
          </div>
          <div class="subtitle" style="max-width:960px; margin-top:26px; font-size:28px;">
            As Kabul crosses into the new year at 11:30 AM PT, our prayer watch continues toward midnight Pacific Time.
          </div>
          <div style="display:flex; gap:18px; margin-top:42px; flex-wrap:wrap; justify-content:center;">
            <div class="pill">11:30 AM PT · Kabul New Year (AFT)</div>
            <div class="pill" style="border-color:rgba(245,245,242,0.28); background:rgba(11,16,22,0.62); color:var(--ink);">12:00 AM PT · Pacific New Year</div>
          </div>
        </div>
        <div style="text-align:center;" class="source-line">
          Full missions dossier: <strong>strongerbygrace.com/world-missions/country/afghanistan/</strong>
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
