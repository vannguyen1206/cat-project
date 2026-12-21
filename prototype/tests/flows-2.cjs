const {chromium}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const R=[];const ok=(n,c,x='')=>R.push((c?'PASS ':'FAIL ')+n+(x?' | '+x:''));
const p=await b.newPage({viewport:{width:390,height:844}});p.on('dialog',d=>d.accept());
await p.goto('file:///mnt/project-files/cat-design/prototype/index.html');
await p.selectOption('#who','member');
const go=async h=>{await p.evaluate(x=>{location.hash=x},h);await p.waitForTimeout(120)};
const txt=()=>p.$eval('#m',e=>e.innerText);
await go('#thread/t1');await p.click('text=Lưu thành ghi chú >> nth=0');await p.waitForTimeout(120);
await p.fill('input[placeholder*="ý riêng"]','Ý của mình').catch(e=>R.push('noinput'));await p.keyboard.press('Tab');
await p.click('text=Hỏi tiếp');await p.waitForTimeout(100);
// post dest
await p.selectOption('#dest','post');await p.waitForTimeout(100);
await p.fill('#fw','Nội dung đã sửa cho cộng đồng');
await p.click('button:has-text("Gửi") >> nth=0');await p.waitForTimeout(200);
ok('post dest opens post form with edited text',/post/.test(await p.evaluate(()=>location.hash))&&(await p.inputValue('#pq')).includes('Nội dung đã sửa'),await p.evaluate(()=>location.hash));
await go('#notes');await p.click('text=Hỏi tiếp');await p.waitForTimeout(100);
await p.selectOption('#dest','book');await p.waitForTimeout(100);
await p.click('button:has-text("Gửi") >> nth=0');await p.waitForTimeout(200);
ok('book dest opens booking with attached note',/book/.test(await p.evaluate(()=>location.hash))&&/Ghi chú đính kèm/.test(await txt()),await p.evaluate(()=>location.hash));
// revoke then send on AI
await go('#notes');await p.click('text=Hỏi tiếp');await p.waitForTimeout(100);
await p.selectOption('#dest','ai');await p.waitForTimeout(100);
await p.evaluate(()=>{S0.quoteRevoked=true});
await p.click('button:has-text("Gửi") >> nth=0');await p.waitForTimeout(200);
const t=await txt();R.push('INFO after revoke send: hash='+await p.evaluate(()=>location.hash)+' sentAI='+JSON.stringify(await p.evaluate(()=>S0.sentAI)));
R.push('INFO text: '+t.slice(0,300).replace(/\n/g,' / '));
console.log(R.join('\n'));await b.close();})();
