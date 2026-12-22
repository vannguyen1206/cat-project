const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();let ok=0,bad=0;const chk=(n,c)=>{console.log((c?'ĐẠT':'TRƯỢT')+' | '+n);c?ok++:bad++};
const url='file://'+path.resolve(__dirname,'../km-hanh-trinh.html');
for(const vp of [{width:1280,height:800},{width:390,height:800}]){
const p=await (await b.newContext({viewport:vp})).newPage();await p.goto(url);
const txt=async s=>(await p.textContent(s)).trim();
await p.click('#j1');
chk('HT1 A đã duyệt, người đọc thấy, AI không (nguồn đọc có AI không) @'+vp.width,(await txt('#u-UA .r'))==='có'&&(await txt('#u-UA .a'))==='không');
await p.click('#reset');await p.click('#j2');
const lg=await txt('#log');
chk('HT2 B bị chặn khi chưa xác nhận rồi mới qua với bằng chứng giả có nhãn @'+vp.width,lg.includes('thiếu xác nhận chuyên môn')&&lg.includes('bằng chứng giả'));
await p.click('#reset');await p.evaluate(()=>{});
await p.click('#j3');const l3=await txt('#log');
chk('HT3 mất AI: đọc còn; mất đọc: phần phụ thuộc không hiện @'+vp.width,l3.includes('AI dừng ngay, đọc còn')&&(await txt('#u-UB .r'))==='không'&&(await txt('#u-UC .r'))==='không');
chk('HT3 bài không dùng S2 (UA, nguồn S1) không bị ảnh hưởng @'+vp.width,(await txt('#u-UA .r'))==='có');
await p.click('#reset');await p.click('#j4');
chk('HT4 bản đang công bố sai nhóm: dừng ngay @'+vp.width,(await txt('#u-UA'))?.includes('dừng ngay')&&(await txt('#u-UA .r'))==='không');
chk('HT4 v2 thêm B: v1 vẫn dùng, v2 giữ nháp @'+vp.width,(await txt('#u-UD'))?.includes('v2 nháp')&&(await txt('#u-UD .r'))==='có');
await p.screenshot({path:path.resolve(__dirname,'../screens/km-hanh-trinh-'+(vp.width===1280?'desktop':'mobile')+'.png'),fullPage:true});await p.selectOption('#role','expert');
chk('Người rà ngoài không có đường vào màn quản trị @'+vp.width,await p.isHidden('#app')&&await p.isVisible('#denied'));
}
console.log(bad?'CÓ TRƯỢT '+bad:'TẤT CẢ ĐẠT '+ok+' kiểm wireframe');await b.close();process.exit(bad?1:0)})();
