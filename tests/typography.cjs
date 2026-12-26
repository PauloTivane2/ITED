// Run after npm run build with playwright-core and @sparticuz/chromium installed.
// The test only loads local resources, so the site renders its offline schedule.
const { chromium } = require('playwright-core');
const binary = require('@sparticuz/chromium');
const { preview } = require('vite');

async function check() {
  const server = await preview({ preview: { host: '127.0.0.1', port: 4173, strictPort: true } });
  let browser;
  try {
    browser = await chromium.launch({ args: binary.args, executablePath: await binary.executablePath() });
    const page = await browser.newPage({ reducedMotion: 'reduce' });
    const origin = 'http://127.0.0.1:4173/';
    await page.route('**/*', route => route.request().url().startsWith(origin) ? route.continue() : route.abort());
    await page.goto(origin);
    await page.waitForSelector('.welcome h1', { timeout: 5000 });
    await page.waitForSelector('.programme li', { timeout: 10000 });
    await page.evaluate(() => document.fonts.ready);
    let failed = false;
    for (const width of [320, 360, 390, 430, 640, 641, 768, 960, 961, 1024, 1280, 1440, 1920]) {
      await page.setViewportSize({ width, height: 900 });
      const metrics = await page.evaluate(() => {
        const heading = document.querySelector('.welcome h1');
        const lines = Math.round(heading.offsetHeight / parseFloat(getComputedStyle(heading).lineHeight));
        const range = new Range();
        range.selectNodeContents(heading.lastElementChild);
        const last = range.getBoundingClientRect();
        const text = document.querySelector('.visit').getBoundingClientRect();
        const overlap = text.left < last.right && text.top < last.bottom - 8;
        const fonts = Array.from(document.fonts).filter(font => font.status === 'loaded').length;
        const overflow = document.documentElement.scrollWidth > innerWidth;
        return { lines, overlap, fonts, overflow };
      });
      console.log('ITED-QA', width, JSON.stringify(metrics));
      if (metrics.overflow || metrics.overlap || metrics.lines !== (width <= 640 ? 3 : 2) || metrics.fonts < 3) failed = true;
      if (width === 390) {
        await page.click('.mast button');
        await page.waitForSelector('.mast nav a');
        await page.keyboard.press('Escape');
        await page.waitForSelector('.mast nav', { state: 'hidden' });
        console.log('ITED-QA mobile menu OK');
      }
    }
    if (failed) throw new Error('Responsive typography check failed');
  } finally {
    await browser?.close();
    server.httpServer.close();
  }
}

check().catch(error => { console.error(error); process.exitCode = 1; });
