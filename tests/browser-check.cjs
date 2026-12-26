'use strict';
const assert=require('node:assert/strict');
const {webkit}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
const url=pathToFileURL(path.join(__dirname,'../index.html')).href;
(async()=>{const browser=await webkit.launch({headless:true});
for(const [width,height] of [[320,568],[568,320],[1280,800]]){
 const page=await browser.newPage({viewport:{width,height},hasTouch:true});let errors=[],external=[];
 page.on('pageerror',e=>errors.push(String(e)));page.on('request',r=>{if(/^https?:/.test(r.url()))external.push(r.url())});
 await page.goto(url);await page.evaluate(()=>localStorage.setItem('neon-lane-best','1e999'));await page.reload();assert.equal(await page.locator('#best').textContent(),'0');
 await page.locator('#start').tap();await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
 const geometry=await page.evaluate(()=>{const c=document.querySelector('canvas').getBoundingClientRect(),controls=document.querySelector('#controls').getBoundingClientRect();return {mode:state.mode,ratio:c.width/c.height,top:c.top,bottom:c.bottom,controlsBottom:controls.bottom,controlsTop:controls.top,vh:innerHeight,overflow:document.documentElement.scrollWidth>innerWidth}});
 assert.equal(geometry.mode,'running');assert.ok(Math.abs(geometry.ratio-.8)<.025,JSON.stringify(geometry));assert.ok(geometry.top>=-1&&geometry.bottom<=height+1&&geometry.controlsTop>=-1&&geometry.controlsBottom<=height+1,JSON.stringify(geometry));assert.equal(geometry.overflow,false);
 assert.equal(await page.evaluate('document.activeElement.id'),'field');
 await page.keyboard.press('Space');assert.equal(await page.evaluate('state.mode'),'paused');
 await page.locator('#pause').tap();assert.equal(await page.evaluate('state.mode'),'running');assert.equal(await page.evaluate('document.activeElement.id'),'field');
 await page.locator('#left').tap();assert.equal(await page.evaluate('state.lane'),0);assert.equal(await page.evaluate('document.activeElement.id'),'field');
 await page.keyboard.press('ArrowRight');assert.equal(await page.evaluate('state.lane'),1);
 await page.evaluate('state.elapsed=2;state.blocks=[{lane:state.lane,y:390}];step(.01)');assert.equal(await page.evaluate('state.mode'),'over');assert.ok(Number(await page.locator('#best').textContent())>=20);
 assert.deepEqual(errors,[]);assert.deepEqual(external,[]);console.log('NEON LANE '+width+'×'+height+' PASS',geometry);await page.close();
}
await browser.close()})().catch(e=>{console.error(e);process.exit(1)});
