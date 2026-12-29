import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __filename = fileURLToPath(import.meta.url);
const HERE = path.dirname(__filename);
const require = createRequire(import.meta.url);

const BG_DIR = path.join(HERE, 'assets');
const OUT_DIR = path.join(HERE, 'persecuted-church-flashes');
const FRAME_DIR = path.join(OUT_DIR, '_frames');
const NATIONS_JSON = '/Users/fs/code/dev/edidasken.github.io/assets/missions/v1/nations.json';
const FFMPEG = '/opt/homebrew/bin/ffmpeg';

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(FRAME_DIR, { recursive: true });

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

function loadNations() {
  const raw = JSON.parse(fs.readFileSync(NATIONS_JSON, 'utf8'));
  const byId = new Map();
  for (const n of raw.nations || []) byId.set(n._id, n);
  return byId;
}

// Verified 2026 Bible Access List restrictions ranks (bibleaccesslist.org) — Top 15
// Afghanistan pinned in Position 1 as Spotlight Country: Afghanistan (verified Rank #1).
// Paired with World Missions / Joshua Project metrics from nations.json.
const FLASH_SPECS = [
  {
    id: 'afghanistan',
    slug: '01-afghanistan-prayer-flash',
    durationSec: 24,
    bg: 'afghanistan-prayer.jpg',
    balRank: 1,
    balScore: '94.47',
    balTier: 'Maximum Access Restrictions',
    accent: 'rgba(131, 29, 22, 0.52)',
    eyebrow: 'Spotlight Country: Afghanistan · Enters 2027 at 11:30 AM PT',
    prayer: 'Pray for courage, protection, and safe Scripture access for hidden believers across all 58 unreached people groups in Afghanistan.',
  },
  {
    id: 'yemen',
    slug: '02-yemen-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 2,
    balScore: '94.47',
    balTier: 'Maximum Access Restrictions',
    accent: 'rgba(131, 29, 22, 0.44)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for secret believers in Yemen to find strength, daily provision, and fellowship amid severe pressure and conflict.',
  },
  {
    id: 'somalia',
    slug: '03-somalia-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 3,
    balScore: '93.00',
    balTier: 'Maximum Access Restrictions',
    accent: 'rgba(26, 72, 108, 0.46)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for peace and spiritual breakthrough in Somalia, and for protection over isolated followers of Jesus.',
  },
  {
    id: 'north-korea',
    slug: '04-north-korea-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 4,
    balScore: '92.50',
    balTier: 'Maximum Access Restrictions',
    accent: 'rgba(92, 24, 34, 0.48)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for underground churches in North Korea—for enduring hope, secret Scripture distribution, and deliverance.',
  },
  {
    id: 'eritrea',
    slug: '05-eritrea-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 5,
    balScore: '90.88',
    balTier: 'Maximum Access Restrictions',
    accent: 'rgba(38, 86, 62, 0.44)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for imprisoned believers in Eritrea and their families, that faith would stand firm and captives would be freed.',
  },
  {
    id: 'mauritania',
    slug: '06-mauritania-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 6,
    balScore: '90.66',
    balTier: 'Maximum Access Restrictions',
    accent: 'rgba(131, 29, 22, 0.42)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for converts from Islam in Mauritania to stand firm in Christ, find secret encouragement, and gain safe access to Scripture.',
  },
  {
    id: 'turkmenistan',
    slug: '07-turkmenistan-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 7,
    balScore: '85.41',
    balTier: 'Extreme Access Restrictions',
    accent: 'rgba(42, 74, 96, 0.44)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for believers in Turkmenistan under strict surveillance, that God’s Word would multiply despite censorship and confiscation.',
  },
  {
    id: 'libya',
    slug: '08-libya-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 8,
    balScore: '85.19',
    balTier: 'Extreme Access Restrictions',
    accent: 'rgba(110, 68, 22, 0.44)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for local and migrant believers in Libya to remain steadfast, sheltered from violence, and full of hope.',
  },
  {
    id: 'sudan',
    slug: '09-sudan-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 9,
    balScore: '83.63',
    balTier: 'Extreme Access Restrictions',
    accent: 'rgba(120, 40, 28, 0.44)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for displaced churches and families in Sudan amid conflict—for shelter, peace, and steady access to God’s Word.',
  },
  {
    id: 'iran',
    slug: '10-iran-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 10,
    balScore: '83.47',
    balTier: 'Extreme Access Restrictions',
    accent: 'rgba(24, 78, 64, 0.46)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for the growing house-church movement in Iran—for bold witness, wise leaders, and safe access to God’s Word.',
  },
  {
    id: 'comoros',
    slug: '11-comoros-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 11,
    balScore: '82.69',
    balTier: 'Extreme Access Restrictions',
    accent: 'rgba(32, 82, 68, 0.44)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for isolated island believers in Comoros to experience God’s presence, protection, and quiet fellowship.',
  },
  {
    id: 'maldives',
    slug: '12-maldives-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 12,
    balScore: '80.41',
    balTier: 'Extreme Access Restrictions',
    accent: 'rgba(20, 74, 98, 0.44)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for secret followers of Jesus across the Maldives to have courage, wisdom, and safe digital access to Scripture.',
  },
  {
    id: 'algeria',
    slug: '13-algeria-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 13,
    balScore: '78.88',
    balTier: 'Severe Access Restrictions',
    accent: 'rgba(34, 78, 56, 0.44)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for closed Protestant churches and believers in Algeria to gather safely, stay united, and access Bibles freely.',
  },
  {
    id: 'tajikistan',
    slug: '14-tajikistan-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 14,
    balScore: '76.16',
    balTier: 'Severe Access Restrictions',
    accent: 'rgba(98, 42, 34, 0.44)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for believers in Tajikistan facing strict literature laws, that God’s Word would continue to reach hearts.',
  },
  {
    id: 'tunisia',
    slug: '15-tunisia-prayer-flash',
    durationSec: 22,
    bg: 'nye-horizon.jpg',
    balRank: 15,
    balScore: '74.10',
    balTier: 'Severe Access Restrictions',
    accent: 'rgba(131, 29, 22, 0.40)',
    eyebrow: 'Persecuted Church · Top 15 Prayer Flash',
    prayer: 'Pray for young converts and families in Tunisia to grow in grace, boldness, and deep roots in Scripture.',
  },
];

function fmtPop(val) {
  if (!val) return '—';
  if (val >= 1_000_000) return `${(val / 1_000_000).toFixed(1)}M`;
  return val.toLocaleString('en-US');
}

function fmtPct(val) {
  if (val === undefined || val === null) return '—';
  if (val < 0.1) return `${val.toFixed(2)}%`;
  return `${val.toFixed(2)}%`;
}

function buildHtml(spec, nation, bgUri) {
  const unreachedStr =
    nation.totalPeopleGroups && nation.totalPeopleGroups >= (nation.unreachedGroups || 0)
      ? `${nation.unreachedGroups} / ${nation.totalPeopleGroups}`
      : `${nation.unreachedGroups || '—'}`;
  const evangStr = fmtPct(nation.evangelicalPercent);
  const wwlStr = nation.worldWatchListRank ? `#${nation.worldWatchListRank}` : '—';
  const popStr = fmtPop(nation.population);

  return `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@300;400;500&family=Inter:wght@300;400;500&display=swap" rel="stylesheet" />
<style>
  :root {
    --ink: #f6f6f3;
    --muted: #c8d2d2;
    --gold: #ffe7a3;
    --gold-line: rgba(255, 231, 163, 0.36);
    --line: rgba(246, 246, 243, 0.22);
    --glass: rgba(10, 16, 24, 0.68);
    --heading: 'Barlow Condensed', 'Arial Narrow', sans-serif;
    --body: 'Inter', -apple-system, sans-serif;
  }
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1920px; height: 1080px; overflow: hidden;
    background: #080a0d; color: var(--ink); font-family: var(--body);
  }
  .canvas {
    position: relative; width: 1920px; height: 1080px;
    background:
      radial-gradient(circle at 78% 28%, ${spec.accent} 0%, transparent 56%),
      linear-gradient(180deg, rgba(8, 12, 18, 0.42) 0%, rgba(8, 12, 18, 0.56) 52%, rgba(8, 10, 13, 0.86) 100%),
      url('${bgUri}') center/cover no-repeat;
    display: flex; flex-direction: column; justify-content: center;
    padding: 148px 112px 98px;
  }
  .eyebrow {
    font-family: var(--body);
    font-size: 24px;
    font-weight: 400;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    color: var(--gold);
    margin-bottom: 22px;
    text-shadow: 0 2px 16px rgba(0, 0, 0, 0.65);
  }
  .title-row {
    display: flex;
    align-items: baseline;
    gap: 36px;
    margin-bottom: 18px;
  }
  .country {
    font-family: var(--heading);
    font-size: 138px;
    font-weight: 400;
    line-height: 0.94;
    letter-spacing: 0.03em;
    text-transform: uppercase;
    color: var(--ink);
    text-shadow: 0 8px 36px rgba(0, 0, 0, 0.62);
  }
  .rank-pill {
    font-family: var(--heading);
    font-size: 40px;
    font-weight: 400;
    letter-spacing: 0.08em;
    color: var(--gold);
    border: 1px solid var(--gold-line);
    background: rgba(131, 29, 22, 0.34);
    border-radius: 999px;
    padding: 10px 30px;
    text-transform: uppercase;
    backdrop-filter: blur(14px);
  }
  .tier {
    font-family: var(--body);
    font-size: 30px;
    font-weight: 300;
    letter-spacing: 0.06em;
    color: var(--muted);
    margin-bottom: 44px;
  }
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    margin-bottom: 46px;
  }
  .stat {
    background: var(--glass);
    border: 1px solid var(--line);
    border-radius: 22px;
    padding: 26px 30px;
    backdrop-filter: blur(18px);
  }
  .stat-label {
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--muted);
    margin-bottom: 10px;
  }
  .stat-val {
    font-family: var(--heading);
    font-size: 62px;
    font-weight: 400;
    line-height: 1;
    color: var(--ink);
    letter-spacing: 0.02em;
  }
  .prayer-card {
    background: rgba(10, 16, 24, 0.72);
    border: 1px solid rgba(255, 231, 163, 0.28);
    border-left: 4px solid var(--gold);
    border-radius: 20px;
    padding: 34px 44px;
    backdrop-filter: blur(18px);
    max-width: 1620px;
  }
  .prayer-text {
    font-size: 38px;
    font-weight: 300;
    line-height: 1.38;
    color: var(--ink);
    letter-spacing: 0.005em;
  }
  .source-line {
    margin-top: 30px;
    font-size: 20px;
    font-weight: 400;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: rgba(200, 210, 210, 0.78);
  }
</style>
</head>
<body>
  <div class="canvas">
    <div class="eyebrow">${spec.eyebrow}</div>
    <div class="title-row">
      <div class="country">${nation.countryName}</div>
      <div class="rank-pill">Bible Access List #${spec.balRank} · ${spec.balScore}</div>
    </div>
    <div class="tier">${spec.balTier} · World Watch List ${wwlStr}</div>
    <div class="stats-grid">
      <div class="stat">
        <div class="stat-label">Population</div>
        <div class="stat-val">${popStr}</div>
      </div>
      <div class="stat">
        <div class="stat-label">Unreached Groups</div>
        <div class="stat-val">${unreachedStr}</div>
      </div>
      <div class="stat">
        <div class="stat-label">Evangelical %</div>
        <div class="stat-val">${evangStr}</div>
      </div>
      <div class="stat">
        <div class="stat-label">Capital</div>
        <div class="stat-val">${nation.capital || '—'}</div>
      </div>
    </div>
    <div class="prayer-card">
      <div class="prayer-text">${spec.prayer}</div>
    </div>
    <div class="source-line">Sources: bibleaccesslist.org (2026) · World Missions · Stronger by Grace</div>
  </div>
</body>
</html>`;
}

function renderMp4FromPng(pngPath, outMp4, durationSec) {
  // Smooth fade-in and fade-out ONLY — zero Ken Burns zoom effects.
  // Subtle ambient brightness breathing via eq filter (very gentle sine wave).
  const fadeIn = 1.2;
  const fadeOut = 1.2;
  const fadeOutStart = (durationSec - fadeOut).toFixed(2);
  const vf = [
    `fade=t=in:st=0:d=${fadeIn}`,
    `fade=t=out:st=${fadeOutStart}:d=${fadeOut}`,
    `eq=brightness='0.015*sin(2*PI*t/${durationSec})':eval=frame`,
    'format=yuv420p',
  ].join(',');

  execFileSync(FFMPEG, [
    '-y',
    '-loop', '1',
    '-i', pngPath,
    '-t', String(durationSec),
    '-r', '30',
    '-vf', vf,
    '-c:v', 'libx264',
    '-preset', 'medium',
    '-crf', '20',
    '-pix_fmt', 'yuv420p',
    '-movflags', '+faststart',
    outMp4,
  ], { stdio: 'pipe' });
}

async function main() {
  // Clear stale MP4 and frame outputs before re-rendering
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (f.endsWith('.mp4')) fs.unlinkSync(path.join(OUT_DIR, f));
  }
  for (const f of fs.readdirSync(FRAME_DIR)) {
    if (f.endsWith('.png') || f === 'concat.txt') fs.unlinkSync(path.join(FRAME_DIR, f));
  }

  const pw = loadPlaywright();
  const executablePath = findChromium();
  const nations = loadNations();
  const bgCache = new Map();

  const browser = await pw.chromium.launch({ executablePath });
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  const clipPaths = [];
  for (const spec of FLASH_SPECS) {
    const nation = nations.get(spec.id);
    if (!nation) throw new Error(`Nation not found in nations.json: ${spec.id}`);
    if (!bgCache.has(spec.bg)) bgCache.set(spec.bg, bgDataUri(spec.bg));

    const html = buildHtml(spec, nation, bgCache.get(spec.bg));
    await page.setContent(html, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);

    const pngPath = path.join(FRAME_DIR, `${spec.slug}.png`);
    await page.screenshot({ path: pngPath, fullPage: false });

    const outMp4 = path.join(OUT_DIR, `${spec.slug}.mp4`);
    renderMp4FromPng(pngPath, outMp4, spec.durationSec);
    clipPaths.push(outMp4);
    const sizeKB = (fs.statSync(outMp4).size / 1024).toFixed(0);
    console.log(`Rendered ${spec.slug}.mp4 (${spec.durationSec}s, ${sizeKB} KB)`);
  }

  await browser.close();

  // Concatenate into one seamless looping master reel.
  const listPath = path.join(FRAME_DIR, 'concat.txt');
  fs.writeFileSync(listPath, clipPaths.map((p) => `file '${p}'`).join('\n') + '\n');
  const masterMp4 = path.join(OUT_DIR, '00-persecuted-church-loop-all.mp4');
  execFileSync(FFMPEG, [
    '-y',
    '-f', 'concat',
    '-safe', '0',
    '-i', listPath,
    '-c', 'copy',
    '-movflags', '+faststart',
    masterMp4,
  ], { stdio: 'pipe' });
  const masterKB = (fs.statSync(masterMp4).size / 1024).toFixed(0);
  console.log(`Rendered 00-persecuted-church-loop-all.mp4 (${masterKB} KB)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
