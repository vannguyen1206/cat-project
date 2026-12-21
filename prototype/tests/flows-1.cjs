const {chromium}=require('/opt/node-tools/node_modules/playwright');
const U='file:///mnt/project-files/cat-design/prototype/index.html';
const SD='/mnt/project-files/cat-design/prototype/screens/';
(async()=>{
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
const R=[];const ok=(n,c,x='')=>R.push((c?'PASS ':'FAIL ')+n+(x?' | '+x:''));
async function mk(w,h){const p=await b.newPage({viewport:{width:w,height:h}});p.errs=[];p.on('pageerror',e=>p.errs.push(e.message));p.on('dialog',d=>d.accept());await p.goto(U);return p;}
const go=async(p,h)=>{await p.evaluate(x=>{location.hash=x},h);await p.waitForTimeout(120);};
const txt=p=>p.$eval('#m',e=>e.innerText);
const who=(p,v)=>p.selectOption('#who',v);
for(const [name,w,h] of [['desktop',1280,900],['phone',390,844]]){
 const p=await mk(w,h);const T=name+': ';
 await p.selectOption('#vp',name==='phone'?'':'desk');
 // guest
 await who(p,'guest');
 await go(p,'#article/a4');await p.click('text=Tham gia thảo luận');await p.waitForTimeout(150);
 let t=await txt(p);ok(T+'a4 -> t1 (Sao Kim)',/Sao Kim nghịch hành/.test(t));
 ok(T+'guest sees internet reply r1',/Mai_K/.test(t));ok(T+'guest does not see members reply r2',!/Nghịch hành là hiện tượng/.test(t));
 await p.screenshot({path:SD+name+'-guest-thread-t1.png'});
 await go(p,'#article/a2');t=await txt(p);ok(T+'a2 guest asked to log in for members thread',/Đăng nhập để tham gia/.test(t));
 await go(p,'#thread/t2');t=await txt(p);ok(T+'guest direct t2 -> login',/Đăng nhập để tiếp tục/.test(t)&&!/Số 7 thường/.test(t));
 await go(p,'#thread/t3');t=await txt(p);ok(T+'guest t3 private unavailable',/không khả dụng/.test(t)&&!/chỉ mình tôi\./.test(t.replace(/Chỉ mình tôi/g,'')));
 await go(p,'#community');t=await txt(p);ok(T+'guest list only internet',/Sao Kim/.test(t)&&!/Số chủ đạo 7/.test(t));
 await p.screenshot({path:SD+name+'-guest-community.png'});
 // login to continue
 await go(p,'#thread/t2');await p.click('text=Đăng nhập (giả lập)');await p.waitForTimeout(150);
 t=await txt(p);ok(T+'login returns to t2, nothing auto-sent',/Số chủ đạo 7/.test(t)&&/Số 7 thường/.test(t));
 await go(p,'#article/a2');await p.click('text=Tham gia thảo luận');await p.waitForTimeout(150);t=await txt(p);ok(T+'member a2 -> t2 different content',/Số chủ đạo 7/.test(t)&&!/Sao Kim nghịch hành có/.test(t));
 // member t1 sees both replies
 await go(p,'#thread/t1');t=await txt(p);ok(T+'member sees r1+r2',/Mai_K/.test(t)&&/Nghịch hành là hiện tượng/.test(t));
 // save r1 note
 await p.click('text=Lưu thành ghi chú >> nth=0');await p.waitForTimeout(150);
 t=await txt(p);ok(T+'note saved with quote r1',/Mình thấy giai đoạn đó/.test(t));
 await p.screenshot({path:SD+name+'-member-note.png'});
 // follow-up to AI, preview, cancel
 await p.click('text=Hỏi tiếp');await p.waitForTimeout(150);
 await p.screenshot({path:SD+name+'-follow.png'});
 ok(T+'follow preview contains quote',(await p.inputValue('#fw')).includes('Mình thấy giai đoạn'));
 await p.click('text=Hủy');await p.waitForTimeout(100);
 ok(T+'cancel sends nothing',(await p.evaluate(()=>S0.sentAI.length))===0);
 // revoke then send
 await p.click('text=Hỏi tiếp');await p.waitForTimeout(100);
 await p.evaluate(()=>{S0.quoteRevoked=true;});
 await p.click('button:has-text("Gửi") >> nth=0').catch(()=>{});await p.waitForTimeout(200);
 const sent=await p.evaluate(()=>S0.sentAI.slice());
 R.push('INFO '+T+'after revoke, sentAI='+JSON.stringify(sent)+' hash='+await p.evaluate(()=>location.hash));
 ok(T+'revoked quote not in AI message',!sent.some(s=>s.includes('Mình thấy giai đoạn')));
 ok(T+'revoke: nothing sent without user review (expected pause)', sent.length===0, 'sent='+sent.length);
 // book expert B
 await p.evaluate(()=>{S0=fresh()});
 await go(p,'#expert/B');await p.click('text=Chọn giờ');await p.waitForTimeout(100);
 t=await txt(p);ok(T+'book page B',/mẫu B/.test(t)&&/200\.000/.test(t)&&/45 phút/.test(t));
 await p.screenshot({path:SD+name+'-book-B.png'});
 await p.click('text=Gửi yêu cầu');await p.waitForTimeout(150);t=await txt(p);
 ok(T+'bookings list has B 200.000 45',/mẫu B[\s\S]*Khám phá bản thân[\s\S]*200\.000[\s\S]*45/.test(t));
 // discipline
 await go(p,'#disc/Thần số học');await go(p,'#result');t=await txt(p);ok(T+'result Thần số học',/Kết quả · Thần số học/.test(t));
 await p.click('text=Về lĩnh vực');await p.waitForTimeout(100);ok(T+'back to chart discipline',/Thần số học/.test(await txt(p))&&/chart/.test(await p.evaluate(()=>location.hash)));
 ok(T+'mock AI label',/AI giả lập/.test(await (async()=>{await go(p,'#ai');return txt(p)})()));
 await p.screenshot({path:SD+name+'-ai-mock.png'});
 ok(T+'no page errors',p.errs.length===0,p.errs.join(';'));
 await p.close();
}
console.log(R.join('\n'));await b.close();})();
