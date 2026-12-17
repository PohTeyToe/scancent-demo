// Run with Node 22+, Playwright and an HTTP server. See README.md.
const assert=require('node:assert/strict')
const {chromium}=require('playwright')
const {readFileSync,mkdirSync}=require('node:fs')
const {join}=require('node:path')
const {execFileSync}=require('node:child_process')
const dir=process.env.OUT||'../scancent-qa'
const root=process.env.DEMO_URL||'http://127.0.0.1:46123/'
mkdirSync(dir,{recursive:true})

async function check(browser,width){
  const touch=width===390
  const p=await browser.newPage({viewport:{width,height:touch?844:900},isMobile:touch,hasTouch:touch,deviceScaleFactor:1,reducedMotion:'no-preference'})
  p.setDefaultTimeout(5000)
  const problems=[]
  p.on('console',m=>{if(m.type()==='error')problems.push(m.text())})
  p.on('pageerror',e=>problems.push(e.message))
  p.on('response',r=>{if(r.url().startsWith(root)&&r.status()>=400)problems.push(r.url())})
  const get=id=>p.locator(id.startsWith('[')||id.startsWith('.')?id:'#'+id)
  const click=id=>touch?get(id).tap():get(id).click()
  const txt=id=>get(id).textContent()
  const fill=(id,n)=>get(id).fill(String(n))
  const shot=async(name,fullPage=false)=>{
    await p.waitForTimeout(55)
    await overflow(p)
    await p.screenshot({path:join(dir,width+'-'+name+'.png'),fullPage})
  }
  const download=async id=>{
    const [d]=await Promise.all([p.waitForEvent('download'),click(id)])
    const path=join(dir,width+'-'+d.suggestedFilename())
    await d.saveAs(path)
    return readFileSync(path)
  }
  try {
    await p.goto(root)
    await get('account').waitFor()
    await p.waitForTimeout(300)
    assert.ok(await p.evaluate(()=>document.getAnimations().length>0))
    await shot('opening')
    await p.waitForTimeout(1200)
    await shot('first')
    await shot('whole',true)
    await p.waitForTimeout(3550)
    await shot('five-sec')
    await click('motion')
    assert.equal(await p.evaluate(()=>document.getAnimations().length),0)
    await click('motion')
    assert.ok(await p.evaluate(()=>document.getAnimations().length>0))
    await click('motion')
    assert.equal(await txt('net'),'−$1')
    await click('sources')
    await shot('sources')
    const links=get('content').getByRole('link')
    assert.equal(await links.count(),8)
    for(const link of await links.all()){
      const url=await link.getAttribute('href')
      const [popup]=await Promise.all([p.waitForEvent('popup',{timeout:20000}),touch?link.tap():link.click()])
      try {
        await popup.waitForLoadState('commit',{timeout:20000})
        assert.equal(new URL(popup.url()).host,new URL(url).host)
        console.log(width,'opened',url)
      }finally{await popup.close()}
    }
    await shot('sources-end')
    await p.keyboard.press('Escape')
    assert.equal(await p.evaluate(()=>document.activeElement.id),'sources')
    await click('try')
    await shot('voucher')
    assert.match(await txt('content'),/SCOOP3/)
    await click('checkout')
    await shot('counter')
    await click('close')
    assert.equal(await txt('net'),'−$1')
    await click('try'); await click('checkout'); await click('new')
    await shot('counted')
    assert.equal(await txt('net'),'+$3')
    await click('see')
    assert.equal(await txt('decision'),'Repeat')
    await shot('result')
    await click('try');await click('checkout');await click('regular')
    assert.match(await txt('title'),/Just a discount/)
    await click('see')
    assert.equal(await txt('net'),'+$2')
    assert.equal(await get('uses').inputValue(),'28')
    assert.equal(await get('extra').inputValue(),'17')
    await click('explain');await shot('meaning');await click('close')
    await click('reset')
    for(const [field,value] of [['extra',27],['uses',''],['margin',-3],['fee',10000],['uses',2.5],['fee',1.001]]){
      await fill(field,value)
      assert.equal(await txt('decision'),'Check inputs')
      assert.ok(await get('try').isDisabled())
      assert.ok(await get('csv').isDisabled())
      if(value===27)await shot('error')
      await click('reset')
      assert.equal(await txt('net'),'−$1')
    }
    await fill('uses',9999); await fill('extra',9999); await fill('margin',999.99)
    assert.ok(await get('try').isDisabled())
    await shot('limit')
    await fill('uses',0);await fill('extra',0);await fill('margin',0);await fill('fee',0)
    assert.equal(await txt('decision'),'Break-even')
    await fill('uses',12);await fill('extra',6);await fill('margin',4.35);await fill('fee',14.10)
    assert.equal(await txt('decision'),'Break-even')
    await fill('fee',14.09)
    assert.equal(await txt('net'),'+$0.01')
    await shot('recovered')
    const csv=(await download('csv')).toString()
    assert.match(csv,/SCOOP3,1,12,6,4.35,14.09,0.01,Repeat,/)
    const png=await download('ad')
    assert.equal(png.toString('ascii',1,4),'PNG')
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1998,1080])
    for(const site of ['fox','revue']){
      await click('[data-site="'+site+'"]')
      for (const hour of [15,18,21,22]){
        await click('[data-hour="'+hour+'"]')
        const blocked=hour===22 || (hour===21 && site==='revue')
        assert.equal(await get('try').isHidden(),blocked)
        assert.equal(await get('ad').isHidden(),blocked)
        assert.equal(await get('pitch').isHidden(),blocked)
        assert.equal(await get('pilot').isHidden(),blocked)
        await p.evaluate(()=>scrollTo(0,0))
        await shot(site+hour)
        if(blocked)continue
        for(const opt of await p.locator('[data-shop]:enabled').all()){
          const key=await opt.getAttribute('data-shop')
          await click('[data-shop="'+key+'"]')
          assert.equal(await opt.getAttribute('aria-pressed'),'true')
          assert.ok((await get('poster').getAttribute('aria-label')).includes(await opt.textContent()))
          if((site==='fox'&&hour===15)||(site==='revue'&&hour===18&&key==='defina')){
            await click('pitch')
            await shot('pitch-'+site)
            await get('print').scrollIntoViewIfNeeded()
            await shot('pitch-end-'+site)
            if(site==='fox')assert.match(await txt('content'),/\$14\.09 CAD/)
            await p.evaluate(()=>window.addEventListener('beforeprint',()=>{window.wasPrinted=true},{once:true}))
            await click('print')
            await p.waitForFunction(()=>window.wasPrinted)
            const path=join(dir,width+'-'+site+'.pdf')
            await p.pdf({path,preferCSSPageSize:true,printBackground:true})
            const info=execFileSync('pdfinfo',[path],{encoding:'utf8'})
            assert.match(info,/Pages:\s+1\b/)
            const copy=execFileSync('pdftotext',[path,'-'],{encoding:'utf8'})
            assert.match(copy,/Before booking/)
            assert.match(copy,/Illustrative terms/)
            await click('close')
          }
        }
      }
    }
    await click('[data-site="fox"]');await click('[data-hour="15"]')
    assert.equal(await txt('net'),'+$0.01')
    await p.emulateMedia({reducedMotion:'reduce'})
    await p.reload()
    await get('account').waitFor()
    assert.equal(await txt('net'),'−$1')
    assert.equal(await p.evaluate(()=>document.getAnimations().length),0)
    await click('[data-hour="21"]')
    assert.equal(await p.evaluate(()=>document.getAnimations().length),0)
    assert.match(await txt('account'),/Xola/)
    assert.deepEqual(problems,[])
    console.log(width,'passed all controls, exports, recovery, motion and reset. No console errors.')
  }finally{await p.context().close()}
}
async function overflow(p){
  const dimensions=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth])
  assert.equal(dimensions[0],dimensions[1],'horizontal overflow '+dimensions.join(' vs '))
}
async function main(){
  const browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM||undefined})
  try{
    const runs=await Promise.allSettled([1440,390].map(w=>check(browser,w)))
    for(const r of runs)if(r.status==='rejected')console.error(r.reason)
    assert.ok(runs.every(r=>r.status==='fulfilled'))
    const p=await browser.newPage({reducedMotion:'reduce'})
    await p.goto(root);await p.locator('#account').waitFor()
    for(const width of [320,360,366,430,600,601,768,900,901,1024,1100,1101,1280,1920]){
      await p.setViewportSize({width,height:900})
      await overflow(p)
      if([320,601,901,1101].includes(width))await p.screenshot({path:join(dir,width+'-layout.png'),fullPage:true})
    }
    console.log('Widths 320–1920 passed')
  }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
