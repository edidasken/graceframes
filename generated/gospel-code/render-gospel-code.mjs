import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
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

function findChromiumExecutable() {
  if (process.env.CHROMIUM_PATH && fs.existsSync(process.env.CHROMIUM_PATH)) {
    return process.env.CHROMIUM_PATH;
  }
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

const { chromium } = loadPlaywright();
const buildDir = path.join(HERE, '.build');
fs.mkdirSync(buildDir, { recursive: true });

const htmlUrl = pathToFileURL(path.join(HERE, 'gospel-invitation-code.html')).href;
const executablePath = findChromiumExecutable();

const browser = await chromium.launch({ headless: true, executablePath });
try {
  const codePage = await browser.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  await codePage.goto(htmlUrl, { waitUntil: 'load' });
  await codePage.waitForTimeout(200);
  const fullHeight = await codePage.evaluate(() => Math.ceil(document.body.scrollHeight));
  await codePage.setViewportSize({ width: 1920, height: fullHeight });
  await codePage.waitForTimeout(100);
  const codePng = path.join(buildDir, 'code-surface.png');
  await codePage.screenshot({ path: codePng, fullPage: true });
  await codePage.close();

  console.log(JSON.stringify({ codePng, fullHeight }));
} finally {
  await browser.close();
}
