// Run after npm run build with playwright-core@1.51.1 and @sparticuz/chromium@133.0.0.
const {chromium} = require('playwright-core');
const binary = require('@sparticuz/chromium');
const {preview} = require('vite');
const assert = require('node:assert/strict');

async function run() {
  const server = await preview({preview:{host:'127.0.0.1',port:4173,strictPort:true}});
  let browser;
  try {
    browser = await chromium.launch({args:binary.args,executablePath:await binary.executablePath()});
    const page = await browser.newPage({reducedMotion:'reduce'});
    const origin = 'http://127.0.0.1:4173';
    await page.route('**/*', r => r.request().url().startsWith(origin) ? r.continue() : r.abort());
    await page.addInitScript(() => {
      Object.defineProperty(navigator,'share',{configurable:true, value:undefined});
      Object.defineProperty(navigator,'clipboard',{value:{writeText:async url=>{window.copied=url;}}});
    });
    for (const path of ['/','/paroquias']) {
      await page.goto(origin+path);
      await page.waitForSelector('.route-options',{timeout:8000});
      await page.evaluate(()=>document.fonts.ready);
      const links = await page.locator('a[href*="google.com/maps/dir/"]').evaluateAll(nodes=>nodes.map(n=>n.href));
      assert(links.length >= (path==='/' ? 5 : 4));
      for(const link of links){
        const url = new URL(link);
        assert.equal(url.searchParams.get('api'),'1');
        assert.equal(url.searchParams.get('destination'),'-19.828231161178618,34.875663366344746');
        assert(!url.searchParams.has('origin'));
      }
      for(const mode of ['walking','driving']) assert(links.some(link=>link.endsWith('travelmode='+mode)));
      for(const width of [320,360,390,430,768,1024,1440]){
        await page.setViewportSize({width,height:800});
        assert(await page.evaluate(()=> document.documentElement.scrollWidth<=innerWidth+1 &&
          [...document.querySelectorAll('.route-options a,.route-options button')].every(el=>el.offsetHeight>=44 && el.getBoundingClientRect().right<=innerWidth)));
      }
      await page.getByRole('button',{name:'Partilhar'}).click({timeout:4000});
      assert.equal(await page.evaluate(()=>window.copied),await page.locator('.route-main').getAttribute('href'));
      console.log('Directions passed',path,links.length);
    }
  } finally { await browser?.close(); server.httpServer.close(); }
}
run().catch(err=>{console.error(err);process.exitCode=1;});
