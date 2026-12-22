const B=require('../js/booking.js');let ok=0,bad=0;const t=(n,c)=>{if(c)ok++;else{bad++;console.log('TRƯỢT',n)}};
const at=(d,m,y,hh,mm)=>B.vnMs(y,m,d,hh,mm);
// Ca bắt buộc: gửi 08:00 08/01/2027, giờ 19:00 và 20:00, chuẩn bị 4 giờ
let sent=at(8,1,2027,8,0),sl=[at(8,1,2027,19,0),at(8,1,2027,20,0)],r=B.offerDeadlines(sent,sl,240);
t('hạn xem chung 20:00',B.fmtTime(r.common)==='20:00');
t('19:00 → miễn phí 15:00, giữ chỗ 14:45',B.fmtTime(r.perSlot[0].freeLatest)==='15:00'&&B.fmtTime(r.perSlot[0].holdLatest)==='14:45'&&B.fmtTime(r.perSlot[0].complete)==='15:00');
t('20:00 → miễn phí 16:00, giữ chỗ 15:45',B.fmtTime(r.perSlot[1].freeLatest)==='16:00'&&B.fmtTime(r.perSlot[1].holdLatest)==='15:45');
// Ca 03:00
sent=at(8,1,2027,3,0);r=B.offerDeadlines(sent,[at(8,1,2027,20,0)],240);
t('gửi 03:00: hạn chung 15:00, giờ 20:00 vẫn hiện 15:00',B.fmtTime(r.common)==='15:00'&&B.fmtTime(r.perSlot[0].freeLatest)==='15:00'&&B.fmtTime(r.perSlot[0].holdLatest)==='14:45');
t('cùng hạn 15:00 nhưng khác mốc gửi: 03:00 → hạn giữ chỗ 14:45; 08:00 → 15:45 (nên phải lưu mốc gửi)',B.fmtTime(B.offerDeadlines(at(8,1,2027,3,0),[at(8,1,2027,20,0)],240).perSlot[0].holdLatest)==='14:45'&&B.fmtTime(B.offerDeadlines(at(8,1,2027,8,0),[at(8,1,2027,20,0)],240).perSlot[0].holdLatest)==='15:45');
t('hạn phản hồi 24 giờ liên tục',B.respondDue(sent)-sent===24*3600000);
// checkConfirm
const base=(o={})=>Object.assign({now:at(8,1,2027,15,10),slot:{start:at(8,1,2027,20,0)},durationMin:45,prepMin:240,outputs:1,mode:'free',requestVer:2,
  offer:{sentAt:at(8,1,2027,8,0),ver:2,current:true},client:{locked:false,bookings:[]},expert:{active:true,gapMin:0,capPerDay:3,bookings:[],holds:[]}},o);
t('15:10 giờ 20:00 còn chốt được',B.checkConfirm(base()).ok);
t('15:10 giờ 19:00 hết hạn',B.checkConfirm(base({slot:{start:at(8,1,2027,19,0)}})).primary==='het_han');
t('16:00 đúng mốc cuối còn được',B.checkConfirm(base({now:at(8,1,2027,16,0)})).ok);
t('16:01 hết hạn',B.checkConfirm(base({now:at(8,1,2027,16,1)})).primary==='het_han');
t('có phí: 15:46 giờ 20:00 hết hạn giữ chỗ',B.checkConfirm(base({mode:'hold',now:at(8,1,2027,15,46)})).primary==='het_han');
t('có phí: 15:45 còn giữ được',B.checkConfirm(base({mode:'hold',now:at(8,1,2027,15,45)})).ok);
t('đề nghị cũ bị chặn',B.checkConfirm(base({requestVer:3})).primary==='de_nghi_cu');
t('chuyên gia bận không lộ người giữ chỗ',(()=>{const e={active:true,gapMin:0,capPerDay:3,bookings:[{start:at(8,1,2027,20,0),end:at(8,1,2027,20,45),outputs:1,dueDays:3}],holds:[]};const x=B.checkConfirm(base({expert:e}));return x.primary==='chuyen_gia_ban'&&x.message==='Giờ này không còn khả dụng.'&&!/khách|người khác/i.test(x.message)})());
t('khách trùng lịch của mình được nói rõ',(()=>{const x=B.checkConfirm(base({client:{locked:false,bookings:[{start:at(8,1,2027,20,10),end:at(8,1,2027,21,0)}]}}));return x.primary==='khach_trung_lich'&&/trùng/.test(x.message)})());
t('khoảng trống 15 phút chặn lịch liền kề',(()=>{const e={active:true,gapMin:15,capPerDay:3,bookings:[{start:at(8,1,2027,19,0),end:at(8,1,2027,20,0),outputs:1,dueDays:3}],holds:[]};return B.checkConfirm(base({expert:e})).primary==='thieu_khoang_trong'})());
t('khoảng trống 0 cho phép liền kề',(()=>{const e={active:true,gapMin:0,capPerDay:3,bookings:[{start:at(8,1,2027,19,0),end:at(8,1,2027,20,0),outputs:1,dueDays:3}],holds:[]};return B.checkConfirm(base({expert:e})).ok})());
t('hết suất trả bài cùng ngày (hai giờ khác nhau, một suất cuối)',(()=>{const mk=h=>({start:at(8,1,2027,h,0),end:at(8,1,2027,h,45),outputs:1,dueDays:3});const e={active:true,gapMin:0,capPerDay:3,bookings:[mk(9),mk(10)],holds:[]};
  const a=B.checkConfirm(base({expert:e,outputs:1}));const e2={...e,bookings:e.bookings.concat([mk(11)])};const b=B.checkConfirm(base({expert:e2,outputs:1}));return a.ok&&b.primary==='het_suat_tra_bai'&&b.message==='Giờ này không còn khả dụng.'})());
t('gói hai đầu ra vượt trần khi còn một suất',(()=>{const mk=h=>({start:at(8,1,2027,h,0),end:at(8,1,2027,h,45),outputs:1,dueDays:3});const e={active:true,gapMin:0,capPerDay:3,bookings:[mk(9),mk(10)],holds:[]};return B.checkConfirm(base({expert:e,outputs:2})).primary==='het_suat_tra_bai'})());
t('nhiều lý do: một chính, còn lại phụ, không lộ',(()=>{const e={active:true,gapMin:15,capPerDay:1,bookings:[{start:at(8,1,2027,20,0),end:at(8,1,2027,20,45),outputs:1,dueDays:3}],holds:[]};const x=B.checkConfirm(base({expert:e,now:at(8,1,2027,17,0),client:{locked:false,bookings:[{start:at(8,1,2027,20,0),end:at(8,1,2027,21,0)}]}}));return x.primary==='het_han'&&x.secondary.length>=2})());
t('tài khoản khóa: thông báo trung tính',(()=>{const x=B.checkConfirm(base({client:{locked:true,bookings:[]}}));return x.primary==='tai_khoan'&&!/khóa|vi phạm|lý do/i.test(x.message)})());
// bàn giao đúng hạn
const due=at(10,1,2027,11,0),req=['a','b'];const dl=(a,b)=>({required:req,due,delivered:{a:{ok:true,at:a},b:b?{ok:true,at:b}:undefined}});
t('10:59 chưa đủ: chưa đến hạn',B.handoverState(dl(due-3*3600000,0),at(10,1,2027,10,59)).state==='chua_den_han');
t('11:00 chưa đủ: đến hạn',B.handoverState(dl(due-3*3600000,0),at(10,1,2027,11,0)).state==='den_han');
t('11:01 chưa đủ: quá hạn',B.handoverState(dl(due-3*3600000,0),at(10,1,2027,11,1)).state==='qua_han');
t('giao đủ đúng 11:00 là đúng hạn',B.handoverState(dl(due-1000,due),at(10,1,2027,11,5)).onTime===true);
t('giao đủ 11:01 là trễ',B.handoverState(dl(due-1000,due+61000),at(10,1,2027,11,5)).onTime===false);
t('tệp hỏng không tính là đã giao',B.handoverState({required:req,due,delivered:{a:{ok:true,at:1},b:{ok:false,at:2}}},at(10,1,2027,10,0)).state!=='da_ban_giao');
t('khung trống bỏ giờ thiếu thời gian chuẩn bị',(()=>{const now=at(8,1,2027,8,0);const s=B.freeSlots([],now,240,0,45,0);return s.every(x=>x-240*60000>now)&&s.length>0&&B.fmtTime(s[0])==='13:00'})());
// LDA-32 / DL-L32: năm chỉ số trên mười yêu cầu giả (F-14 ĐK 26). Chỉ kiểm phép tính, không thu sự kiện thật.
{
  const ys=[];for(let i=0;i<10;i++)ys.push({id:'Y'+(i+1)});
  [1,2,3,4,6,8,20].forEach((h,i)=>ys[i].respondH=h);
  ys[7].status='het_han';ys[8].status='rut';ys[9].status='cho';
  [[0,2],[1,4],[2,2],[3,4]].forEach(([i,n])=>{ys[i].settled=true;ys[i].exchanges=n});
  for(let i=0;i<7;i++)ys[i].tried=true;
  ys[4].lostReason='tranh_cho';ys[5].lostReason='het_han';ys[6].lostReason='het_tai';
  ys[0].holds=[{state:'tra'}];ys[1].holds=[{state:'tra'}];ys[2].holds=[{state:'cho_doi_soat'}];ys[3].holds=[{state:'het_han'},{state:'bo'}];
  ys[1].overloadCancel=true;
  const m=B.metrics(ys);
  t('chỉ số 1: trung vị 4 giờ, P90 20 giờ, 1 hết hạn, 1 rút, 1 chưa phản hồi',m.cho.median===4&&m.cho.p90===20&&m.cho.hetHan===1&&m.cho.rut===1&&m.cho.chuaPhanHoi===1);
  t('chỉ số 2: trung vị 3 lượt, 6 yêu cầu không chốt báo riêng',m.luot.median===3&&m.luot.khongChot===6);
  t('chỉ số 3: mất giờ 1/7 = 14%, hết hạn và hết tải tách riêng',m.matGio.tu===1&&m.matGio.mau===7&&Math.round(m.matGio.tyLe*100)===14&&m.matGio.hetHan===1&&m.matGio.hetTai===1);
  t('chỉ số 4: bỏ giữ chỗ 2/4, một chờ đối soát báo riêng',m.boGiu.tu===2&&m.boGiu.mau===4&&m.boGiu.tyLe===0.5&&m.boGiu.choDoiSoat===1);
  t('chỉ số 5: một lịch hủy vì quá tải, từ chối trước chốt không tính',m.huyQuaTai===1);
  t('gói 0 đồng: chỉ số 4 "không áp dụng"',B.metrics(ys.map(y=>Object.assign({},y,{free:true}))).boGiu==='khong_ap_dung');
  const e=B.metrics([{id:'Z1',status:'cho'}]);
  t('mẫu số 0 trả null, không ghi 0%',e.matGio.tyLe===null&&e.cho.median===null);
}
console.log(`booking: ${ok} đạt, ${bad} trượt`);process.exit(bad?1:0);
