// Run after npm run build with playwright-core@1.51.1 and @sparticuz/chromium@133.0.0 installed.
const {chromium} = require('playwright-core');
const binary = require('@sparticuz/chromium');
const {preview} = require('vite');
const assert = require('node:assert/strict');
async function run(){
  const server = await preview({preview:{host:'127.0.0.1',port:4173,strictPort:true}});
  let browser;
  try {
    browser = await chromium.launch({args:binary.args,executablePath:await binary.executablePath()});
    const page = await browser.newPage({reducedMotion:'reduce'});
    const origin = 'http://127.0.0.1:4173';
    await page.route('**/*', r => {
      const url = r.request().url();
      if(url.startsWith(origin)) return r.continue();
      if(url.includes('.sanity.io/') && decodeURIComponent(url).includes('parish')){
        return r.fulfill({json:{result:[{name:'Sede central',isHeadquarters:true,image:origin+'/ited.svg',location:'Matacuane, Beira'}]},headers:{'Access-Control-Allow-Origin':'*'}});
      }
      return r.abort();
    });
    for(const [path,selector] of [['/calendario','.month-days'],['/paroquias','.parish-list img'],['/ministerios','.directory'],['/#sobre','#sobre h2']]){
      await page.goto(origin+path);
      await page.waitForSelector(selector,{timeout:8000});
      await page.evaluate(()=>document.fonts.ready);
      for(const width of [320,360,390,430,768,841,1024,1440]){
        await page.setViewportSize({width,height:800});
        const data = await page.evaluate(()=>{
          const days = document.querySelector('.month-days');
          const img = document.querySelector('.parish-list img');
          return {overflow:document.documentElement.scrollWidth-innerWidth,
            days:days && days.scrollWidth-days.clientWidth,
            columns:days && getComputedStyle(days).gridTemplateColumns.split(' ').length,
            photo:img && img.clientWidth, floating:!!document.querySelector('.whatsapp')};
        });
        console.log('layout',path,width,JSON.stringify(data));
        assert(data.overflow<=1 && !data.floating);
        if(path==='/calendario') assert(data.days<=1 && data.columns===7);
        if(path==='/paroquias') assert(data.photo>0 && data.photo<=(width<=840?80:148));
      }
      if(path==='/calendario'){
        const month = await page.locator('.month-bar h2').innerText();
        await page.getByRole('button',{name:'Mês seguinte'}).click();
        assert.notEqual(await page.locator('.month-bar h2').innerText(),month);
        await page.locator('.month-days button').first().click();
        await page.getByText('Ver mês completo').click();
      }
    }
  } finally { await browser?.close(); server.httpServer.close(); }
}
run().catch(err=>{ console.error(err); process.exitCode=1; });
