import {cinemas,shops,time,fit,tally} from './market.js'
import {draw,loadType} from './poster.js'
const $=s=>document.querySelector(s)
const all=s=>[...document.querySelectorAll(s)]
const money=cents=>(cents<0?'−':'')+'$'+(Math.abs(cents)/100).toLocaleString('en-CA',{minimumFractionDigits:cents%100?2:0,maximumFractionDigits:2})
const fields=all('.fields input')
const modal=$('#modal')
const media=matchMedia('(prefers-reduced-motion: reduce)')
const data=new Map()
let site='fox', hour=15, key, cinema, shop, scenario, paused=media.matches
const code=()=>shop.code+hour%12
const address=()=>shop.number+' '+cinema.street
const radio=(selector,predicate)=>all(selector).forEach(el=>el.setAttribute('aria-pressed',predicate(el)))
const link=(url,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+title+' ↗</a>'
function motion(){
  document.body.classList.toggle('still',paused)
  const title=paused?'Enable motion':'Pause motion'
  $('#motion').setAttribute('aria-label',title)
  $('#motion').title=title
}
$('#motion').onclick=()=>{paused=!paused;motion()}
media.onchange=()=>{paused=media.matches;motion()}
motion()
function show(html){
  $('#content').innerHTML=html
  if(!modal.open)modal.showModal()
  $('#content').scrollTop=0
  $('#close').focus({preventScroll:true})
}
$('#close').onclick=()=>modal.close()
// Close only when the press also began outside, so selecting text past the edge keeps the dialog open.
let pressedOutside=false
modal.onpointerdown=e=>{pressedOutside=e.target===modal}
modal.onclick=e=>{if(pressedOutside&&e.target===modal)modal.close()}
$('#sources').onclick=()=>show(`
  <div class="eyebrow">Research notes · Toronto</div>
  <h2 id="title">Why these stops?</h2>
  <p>${link('https://drive.google.com/file/d/1LUx5IgDnx9_lL7VOSTPeXOu-sQNIt7RT/view','ScanCent’s brief')} says “Venues earn from their space and foot traffic, and advertisers reach customers where they already are.”</p>
  <p>Proposed test: pair pre-show inventory with a same-street offer after the credits. Allow at least 45 minutes before closing. Verify walking time, kitchen cutoffs and availability first.</p>
  ${Object.values(cinemas).map(c=>`<h3>${link(c.url,c.name)} · ${c.number} ${c.street}</h3>
  <p>${c.spec}</p>
  ${c.shops.map(k=>`<p>${link(shops[k].url,shops[k].name)} · ${shops[k].number} ${c.street}<br>Saturday ${time(shops[k].starts)} – ${time(shops[k].ends)}${k==='xola'?' · '+link('https://www.xolarestaurant.com/menu','Menu'):''}</p>`).join('')}`).join('')}
  <small>Public listings, checked December 2026. Sample finish times, ad rotation, codes and economics are independent proposals.</small>`)
$('#explain').onclick=()=>show(`<div class="eyebrow">Counting sales</div><h2 id="title">Would they have come anyway?</h2>
<p>Only count orders caused by the ad as extra sales. A regular using a discount on a planned order still costs the advertiser money.</p>
<p>Compare similar Saturdays with and without the ad. Cap the estimated lift at codes used. Margin means revenue less variable costs before the discount.</p>
<p>Repeat only if extra margin covers every discount and the entire venue fee, with money left over. Confirm actual costs before buying.</p>`)
function valid(){
  return fields.every(f=>f.validity.valid && /^\d+(\.\d{1,2})?$/.test(f.value)) && +fields[1].value<=+fields[0].value
}
function calculate(){
  const values=fields.map(f=>f.value)
  data.set(scenario,values)
  fields.forEach(f=>f.setAttribute('aria-invalid',!f.validity.valid || !/^\d+(\.\d{1,2})?$/.test(f.value)))
  const tooMany=+values[1]>+values[0] && fields[0].validity.valid
  if(tooMany)fields[1].setAttribute('aria-invalid','true')
  const ok=valid()
  $('#pilot').classList.toggle('invalid',!ok)
  $('#try').disabled=!ok || +values[0]>=9999
  $('#limit').textContent=!ok?'Fix the pilot inputs below to try the offer.':+values[0]>=9999?'Sample full. Lower codes used to try the offer.':''
  $('#csv').disabled=!ok
  if(!ok){
    $('.stub').classList.remove('win')
    $('#decision').textContent='Check inputs'
    $('#net').textContent='—'
    $('#threshold').textContent='Decision on hold'
    $('#calc').textContent=tooMany?'Extra sales can’t exceed codes used.':'Enter 0–9,999 whole sales and codes. Margin up to $999.99, fee up to $9,999.99, two decimals max.'
    return
  }
  const [uses,extra,margin,fee]=values.map(Number)
  const {net,discounts,target}=tally([uses,extra,margin,fee],shop.off)
  $('#calc').textContent=`${extra} extra × ${money(Math.round(margin*100))} − ${money(discounts)} discounts − ${money(Math.round(fee*100))} fee`
  $('#decision').textContent=net>0?'Repeat':net===0?'Break-even':'Hold'
  $('#net').textContent=(net>0?'+':'')+money(net)
  $('#net').style.fontSize=money(net).length>=10?'2rem':money(net).length>=7?'2.6rem':''
  $('.stub').classList.toggle('win',net>0)
  $('#threshold').textContent=uses===0?'No codes used yet.':target>uses?'Even if every code brought an extra sale, this run wouldn’t profit.':`Profit takes ${target} extra ${target===1?'sale':'sales'} from ${uses} ${uses===1?'code':'codes'}.`
}
fields.forEach(f=>f.oninput=calculate)
function refresh(){
  const values=data.get(scenario)||shop.sample
  fields.forEach((f,i)=>f.value=values[i])
  calculate()
}
$('#reset').onclick=()=>{data.delete(scenario);refresh()}
function setScene(choice){
  cinema=cinemas[site]
  const options=fit(site,hour)
  key=choice||options[hour===18 && options.length>1?1:0]
  shop=shops[key]
  scenario=[site,hour,key].join('-')
  radio('[data-site]',b=>b.dataset.site===site)
  radio('[data-hour]',b=>+b.dataset.hour===hour)
  const offer = shop ? {cone:'Ice cream', pizza:'Pizza', taco:'Taco'}[shop.art] : null
  $('#headline').innerHTML=offer ? `${time(hour)} exit.<br><em>${offer} time.</em>` : `${time(hour)} exit.<br><em>Skip the ad.</em>`
  $('#marquee').textContent='★  '+cinema.name+'  ★'
  const buttons=$('#shops')
  buttons.innerHTML=cinema.shops.map(k=>`<button data-shop="${k}" ${options.includes(k)?'':'disabled'} aria-pressed="${key===k}">${shops[k].name}</button>`).join('')
  all('[data-shop]').forEach(b=>b.onclick=()=>{setScene(b.dataset.shop);$('[data-shop="'+key+'"]').focus({preventScroll:true})})
  $('#why').textContent=!shop ? (hour===21?'Defina closes in 30 minutes. ':'Both shops are closed. ')+'Skip this slot. Allow 45 minutes after the film.':
    key==='xola' && hour===21?'Ed’s closes at 9. Xola stays open until 10. Confirm last orders.':
    key==='beach' && hour===15?'Fox at 2236, Ed’s at 2224 Queen E. Xola opens at 5 pm.':
    `${shop.number} ${cinema.street} · Open until ${time(shop.ends)}. Both offers fit this finish.`
  $('#slot').textContent=!shop?'No pilot proposed for this time. Try an earlier finish.':site==='fox'?'Fox · 10s preview. Three or more spots per pre-show. Confirm scheduling.':'Revue limits pre-show slots. Confirm timing and artwork size.'
  for(const id of ['try','ad','pitch','pilot'])$('#'+id).hidden=!shop
  $('#poster').setAttribute('aria-label',shop?`Sample. ${shop.name}, $${shop.off} off ${shop.terms}. Say ${code()}. ${address()}.`:'No suitable advertiser at this hour.')
  draw($('#poster'),shop,shop&&address(),shop && code(),time(hour))
  const pro=$('.proscenium')
  pro.classList.remove('playing')
  void pro.offsetWidth
  pro.classList.add('playing')
  $('.timer').hidden=!shop||site!=='fox'
  $('#limit').textContent=''
  if(!shop){
    $('#account').textContent='No eligible offer'
    return
  }
  $('#account').textContent=shop.name+'  /  '+time(hour)+'  ·  Sample'
  refresh()
}
all('[data-site]').forEach(b=>b.onclick=()=>{site=b.dataset.site;setScene()})
all('[data-hour]').forEach(b=>b.onclick=()=>{hour=+b.dataset.hour;setScene()})
$('#try').onclick=()=>{
  show(`<div class="eyebrow">Customer view · Demo only</div>
  <h2 id="title">After the credits</h2>
  <p>Walk from ${cinema.name}, ${cinema.number} ${cinema.street}, to ${shop.name}, ${address()}.</p>
  <div class="coupon"><div class="eyebrow">${shop.name}</div><b>$${shop.off} off ${shop.terms}</b><strong>${code()}</strong>Say the code at checkout<br><small>Sample only · No cash value</small></div>
  <p>Saturday after the ${time(hour)} finish. One use per order, before ${time(shop.ends)}. Subject to availability.</p>
  <button id="checkout" class="primary">Simulate checkout →</button>`)
  $('#checkout').onclick=()=>{
    show(`<div class="eyebrow">Counter · Simulated order</div>
      <h2 id="title">Would you have stopped anyway?</h2>
      <p>The shop gives up $${shop.off} either way. Choose what happened to add one code to this sample.</p>
      <button class="primary" id="new">No, the ad brought me in</button>
      <button class="line" id="regular">Yes, I was coming anyway</button>`)
    function record(extra){
      const old=tally(fields.map(f=>+f.value),shop.off).net
      fields[0].stepUp()
      if(extra)fields[1].stepUp()
      calculate()
      const net=tally(fields.map(f=>+f.value),shop.off).net
      show(`<div class="counted">✓ ${code()} · Sample logged</div><h2 id="title">${extra?'One extra sale.':'Just a discount.'}</h2>
      <p>Advertiser net went from ${money(old)} to <b>${money(net)}</b>. The venue still earns ${money(Math.round(+fields[3].value*100))}.</p>
      <button id="see" class="primary">See pilot results ↓</button>`)
      $('#see').onclick=()=>{modal.close();$('#pilot').scrollIntoView({block:'center',behavior:paused?'instant':'smooth'})}
    }
    $('#new').onclick=()=>record(true)
    $('#regular').onclick=()=>record(false)
  }
}
$('#pitch').onclick=()=>{
  const venueFee=valid()?money(Math.round(+fields[3].value*100)):'TBD'
  show(`<div class="eyebrow">ScanCent · Independent pitch draft</div>
    <h2 id="title">${cinema.name} × ${shop.name}</h2>
    <p>Saturday · Films ending at ${time(hour)} · ${cinema.street}, Toronto</p>
    <img class="proof" src="${$('#poster').toDataURL()}" alt="Sample ad">
    <h3>To ${cinema.name} · ${cinema.number} ${cinema.street}</h3>
    <p>${cinema.ask} We propose ${venueFee} CAD per pilot for the cinema.</p>
    <h3>To ${shop.name} · ${address()}</h3>
    <p>${shop.pitch} Apply $${shop.off} off ${shop.terms} once per order with ${code()} before ${time(shop.ends)}.</p>
    <h3>Before booking</h3>
    <p>Walk the route. Verify hours, capacity, rate and permissions. ${cinema.spec}</p>
    <h3>Repeat?</h3>
    <p>${valid()?'At '+money(Math.round(+fields[2].value*100))+' margin before discount, '+$('#threshold').textContent.replace(/^./,a=>a.toLowerCase())+' ':''}Compare with similar Saturdays without a slide. Repeat only if extra margin beats discounts and fees, and both teams can handle the queues.</p>
    <small>Prospects only · Illustrative terms · No live promotion</small>
    <button class="primary" id="print">Print / save PDF</button>`)
  $('#print').onclick=()=>window.print()
}
$('#csv').onclick=()=>{
  const [uses,extra,margin,fee]=fields.map(f=>+f.value)
  const {net}=tally([uses,extra,margin,fee],shop.off)
  const row=['Independent scenario',cinema.name,shop.name,address(),time(hour),code(),shop.off,uses,extra,margin,fee,(net/100).toFixed(2),$('#decision').textContent,net>0?'Confirm terms and service capacity':'Review cost and incremental sales',cinema.url,shop.url]
  const csv='Status,Venue,Prospect,Location,Saturday finish,Code,Discount CAD,Uses,Extra orders,Margin CAD,Venue fee CAD,Advertiser net CAD,Decision,Follow up,Venue reference,Shop reference\r\n'+row.join(',')+'\r\n'
  const a=document.createElement('a')
  a.href='data:text/csv;charset=utf-8,'+encodeURIComponent('\uFEFF'+csv)
  a.download='sample-'+scenario+'.csv'
  a.click()
}
$('#ad').onclick=()=>{
  const a=document.createElement('a')
  a.href=$('#poster').toDataURL()
  a.download='sample-'+scenario+'.png'
  a.click()
}
await loadType()
setScene()
