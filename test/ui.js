const {chromium}=require('playwright'),path=require('path');
(async()=>{const b=await chromium.launch(),errs=[];const url='file://'+path.resolve('site/index.html');
const mk=async(w,h,dark)=>{const p=await b.newPage({viewport:{width:w,height:h},colorScheme:dark?'dark':'light'});p.on('pageerror',e=>errs.push(w+': '+e.message));
await p.addInitScript(()=>{window.calls=[];
// kho giả: giữ trong localStorage để còn sau khi tải lại trang
const doc_=()=>JSON.parse(localStorage.kho||'{}'),luu=d=>{localStorage.kho=JSON.stringify(d);nghe.forEach(f=>f())},nghe=[];let n=0;
const snap=(c)=>({docs:Object.entries(doc_()).filter(([k])=>k.startsWith(c+'/')&&!k.slice(c.length+1).includes('/')).map(([k,v])=>({id:k.slice(c.length+1),data:()=>v}))});
const col=c=>{if(c.split('/').length%2!==1)throw new TypeError('đường dẫn '+c);return{doc:(id='tu'+Date.now()+(n++))=>({set:async v=>{const d=doc_();d[c+'/'+id]=v;luu(d)},delete:async()=>{const d=doc_();delete d[c+'/'+id];luu(d)},collection:x=>col(c+'/'+id+'/'+x)}),get:async()=>snap(c),onSnapshot:f=>{const g=()=>f(snap(c));nghe.push(g);setTimeout(g)}}};
const ai=async(q,o)=>{calls.push(q.length);if(window.fail)throw{code:'rate_limited'};o.onText({text:'## Con',delta:''});await new Promise(r=>setTimeout(r,60));return{text:'## Con người bạn\nMệnh có **Thái Dương** <img src=x onerror=alert(1)>.\n- Một\n- Hai'}};
window.claude={use:async t=>t==='sample'?ai:t==='db'?{collection:col}:{id:async()=>'u1'}}});
await p.goto(url);await p.waitForTimeout(500);return p};
const ov=p=>p.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
await Promise.all([(async()=>{const p=await mk(1280,860);await p.screenshot({path:'/tmp/d.png',fullPage:true});console.log('ov1280',await ov(p),'cắt:',await p.evaluate(()=>[...document.querySelectorAll('.o,.o *,.giua')].filter(e=>e.scrollWidth>e.clientWidth+1&&e.clientWidth).map(e=>e.className+':'+e.textContent.slice(0,30)).slice(0,6)));
await p.fill('#ngay','1985-01-25');await p.fill('#gio','23:30');await p.fill('#ten','<b>Lan</b>');await p.click('#f button');console.log(await p.locator('.giua').innerText(),await p.locator('#warn li').count());
await p.click('#free');await p.waitForTimeout(200);console.log('free',await p.locator('#b-coban').innerText(),await p.locator('#b-coban img').count());
const so=()=>p.locator('#so .mo').allInnerTexts().then(a=>a.map(x=>x.replace(/\n/g,' | ')));
const dem=()=>p.evaluate(()=>Object.keys(JSON.parse(localStorage.kho)).map(k=>k.split('/').length).sort().join());
await p.click('[data-k=sunghiep]');await p.waitForTimeout(150);await p.click('[data-k=thang]');await p.waitForTimeout(150);
for(let i=0;i<4;i++){await p.fill('#hoi','q'+i);await p.click('#fh button');await p.waitForTimeout(150)}
console.log('hỏi không giới hạn',await p.locator('.qa').count(),'gọi AI',await p.evaluate(()=>calls.length),'sổ',await so(),'tài liệu',await dem());
await p.fill('#ten','Huy');await p.fill('#ngay','1990-03-03');await p.click('#f button');await p.waitForTimeout(200);console.log('người 2: qa',await p.locator('.qa').count(),'sổ',(await so()).length);
await p.reload();await p.waitForTimeout(500);await p.locator('#so .mo',{hasText:'Lan'}).click();await p.waitForTimeout(300);const g0=await p.evaluate(()=>calls.length);
await p.click('[data-k=sunghiep]');await p.waitForTimeout(100);console.log('mở lại: tên',await p.inputValue('#ten'),'ngày',await p.inputValue('#ngay'),'qa',await p.locator('.qa').count(),'bài cơ bản',await p.locator('#b-coban h3').count(),'bài sự nghiệp',await p.locator('#b-muc h3').count(),'gọi thêm AI',(await p.evaluate(()=>calls.length))-g0);
await p.selectOption('#namXem',{index:0});await p.click('#f button');await p.waitForTimeout(300);console.log('năm khác: qa',await p.locator('.qa').count(),'bài cơ bản',await p.locator('#b-coban h3').count(),'sổ',(await so()).length);
await p.screenshot({path:'/tmp/s.png',fullPage:true});
const xoa=p.locator('#so li',{hasText:'Lan'}).locator('button').nth(1);await xoa.click();console.log('lần 1',await xoa.innerText(),(await so()).length);await xoa.click();await p.waitForTimeout(300);console.log('sau xóa',await so(),'tài liệu',await dem(),'qa',await p.locator('.qa').count());
await p.evaluate(()=>window.fail=true);await p.click('#free');await p.waitForTimeout(200);console.log('lỗi AI',await p.locator('[role=alert]').innerText())})(),
(async()=>{const p=await mk(375,800,true);console.log('ov375',await ov(p));await p.screenshot({path:'/tmp/m.png',clip:{x:0,y:0,width:375,height:1500},fullPage:true});await p.click('#du');console.log('ov375 đủ',await ov(p))})(),
(async()=>{const p=await mk(720,860);console.log('ov720',await ov(p));await p.selectOption('#phai','tq');await p.click('#f button');console.log('tq sao',await p.locator('.cot span').count(),'kep',await p.locator('.kep').count());await p.screenshot({path:'/tmp/t.png'})})()]);
console.log('errors',errs);{const p=await mk(1280,900);await p.fill('#ngay','1911-01-01');await p.fill('#gio','12:30');await p.selectOption('#gioi','nam');await p.selectOption('#namXem','2026');await p.click('#f button');await p.locator('.top').screenshot({path:'/tmp/v.png'})}await b.close()})()
