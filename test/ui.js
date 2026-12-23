const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),errs=[];const url='file://'+path.resolve('site/index.html');
const mk=async(w,h,dark)=>{const p=await b.newPage({viewport:{width:w,height:h},colorScheme:dark?'dark':'light'});p.on('pageerror',e=>errs.push(w+': '+e.message));
await p.addInitScript(()=>{window.calls=[];window.claude={use:async()=>async(q,o)=>{calls.push(q.length);if(window.fail)throw{code:'rate_limited'};o.onText({text:'## Con',delta:''});await new Promise(r=>setTimeout(r,60));return{text:'## Con người bạn\nMệnh có **Thái Dương** <img src=x onerror=alert(1)>.\n- Một\n- Hai'}}}});
await p.goto(url);await p.waitForTimeout(500);return p};
const ov=p=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await Promise.all([(async()=>{const p=await mk(1280,860);await p.screenshot({path:'/tmp/d.png',fullPage:true});console.log('ov1280',await ov(p),'cắt:',await p.evaluate(()=>[...document.querySelectorAll('.o,.o *,.giua')].filter(e=>e.scrollWidth>e.clientWidth+1&&e.clientWidth).map(e=>e.className+':'+e.textContent.slice(0,30)).slice(0,6)));
await p.fill('#ngay','1985-01-25');await p.fill('#gio','23:30');await p.fill('#ten','<b>Lan</b>');await p.click('#f button');console.log(await p.locator('.giua').innerText(),await p.locator('#warn li').count());
await p.click('#free');await p.waitForTimeout(200);console.log('free',await p.locator('#b-coban').innerText(),await p.locator('#b-coban img').count());
await p.click('[data-k=sunghiep]');console.log('paywall',await p.locator('#dlg').isVisible());await p.screenshot({path:'/tmp/g.png'});await p.click('[data-g="0"]');await p.waitForTimeout(200);console.log(await p.locator('#vi').innerText());
await p.click('[data-k=sunghiep]');console.log('reread',await p.locator('#vi').innerText());
await p.click('[data-k=thang]');console.log('paywall2',await p.locator('#dlg').isVisible());await p.click('#dx');
for(let i=0;i<3;i++){await p.fill('#hoi','q'+i);await p.click('#fh button');await p.waitForTimeout(150)}
console.log(await p.locator('#vi').innerText(),'qa',await p.locator('.qa').count());await p.fill('#hoi','q4');await p.click('#fh button');console.log('capped',await p.locator('#dlg').isVisible());
await p.evaluate(()=>window.fail=true);await p.click('[data-g="1"]');await p.waitForTimeout(200);console.log('fail',await p.locator('[role=alert]').innerText(),await p.locator('#vi').innerText(),await p.evaluate(()=>calls))})(),
(async()=>{const p=await mk(375,800,true);console.log('ov375',await ov(p));await p.screenshot({path:'/tmp/m.png',clip:{x:0,y:0,width:375,height:1500},fullPage:true});await p.click('#du');console.log('ov375 đủ',await ov(p))})(),
(async()=>{const p=await mk(720,860);console.log('ov720',await ov(p));await p.selectOption('#phai','tq');await p.click('#f button');console.log('tq sao',await p.locator('.cot span').count(),'kep',await p.locator('.kep').count());await p.screenshot({path:'/tmp/t.png'})})()]);
console.log('errors',errs);{const p=await mk(1280,900);await p.fill('#ngay','1911-01-01');await p.fill('#gio','12:30');await p.selectOption('#gioi','nam');await p.selectOption('#namXem','2026');await p.click('#f button');await p.locator('.top').screenshot({path:'/tmp/v.png'})}await b.close()})()
