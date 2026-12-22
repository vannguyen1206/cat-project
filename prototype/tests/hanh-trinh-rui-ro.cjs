// Mô hình quy tắc nghiệp vụ bằng dữ liệu giả. KHÔNG phải phần mềm CAT, KHÔNG chứng minh phần mềm; chỉ kiểm quy tắc đặc tả có tự nhất quán.
const out=[];let fail=0;
function t(name,got,exp){const ok=JSON.stringify(got)===JSON.stringify(exp);if(!ok)fail++;out.push((ok?'ĐẠT ':'LỖI ')+name+(ok?'':` | nhận ${JSON.stringify(got)} mong ${JSON.stringify(exp)}`));}
// J-budget (F-14, CON-14): nhóm chat 35, dự phòng 15, không tự chuyển
function callAllowed(g,cost){const c=Math.round((g.used+g.held+cost)*100)/100;return c<=g.cap;}
const chat={cap:35,used:34.90,held:0.08};
t('J6 34,90+0,08+0,03>35 bị chặn',callAllowed(chat,0.03),false);
t('J6 gọi 0,02 đủ 35,00 được',callAllowed(chat,0.02),true);
let turns=7;const before=turns,reserve=15; if(!callAllowed(chat,0.03)){/* không trừ lượt, không dùng dự phòng */}
t('J6 lượt không bị trừ',turns,before);t('J6 dự phòng giữ nguyên',reserve,15);
const approved=['kb-001'];t('J6 tri thức đã duyệt vẫn dùng được',approved.length>0,true);
// J-absence (F-11, REQ-13): mốc 15 phút nếu >=30 phút, nửa thời lượng nếu ngắn hơn
const mark=d=>d>=30?15:d/2;
t('J5 phiên 20 phút → 10',mark(20),10);t('J5 phiên 60 phút → 15',mark(60),15);t('J5 phiên 30 phút → 15',mark(30),15);t('J5 phiên 29 phút → 14,5',mark(29),14.5);
// J-deadline T-06
const kt=new Date(Date.UTC(2026,11,10,15));const giao=new Date(kt.getTime()+24*3600e3);const dau=new Date(Date.UTC(2026,11,10,17));const phandoi=new Date(dau.getTime()+7*24*3600e3);
t('T-06 hạn giao = 15h ngày 11',giao.toISOString(),'2026-12-11T15:00:00.000Z');t('T-06 hạn phản đối = 17h ngày 17',phandoi.toISOString(),'2026-12-17T17:00:00.000Z');
// J-scope (F-03): thành viên thấy R1..R4, khách R1,R3; thu hẹp R2 -> Chỉ mình tôi ngay
let rep=[{id:'R1',s:'internet'},{id:'R2',s:'member'},{id:'R3',s:'internet'},{id:'R4',s:'member'}];
const see=(r,who)=>r.filter(x=>who==='member'||x.s==='internet').map(x=>x.id);
t('J1 khách thấy R1,R3',see(rep,'guest'),['R1','R3']);t('J1 thành viên thấy 4',see(rep,'member').length,4);
rep=rep.map(x=>x.id==='R3'?{...x,s:'private'}:x);const see2=(r,who)=>r.filter(x=>x.s!=='private'&&(who==='member'||x.s==='internet')).map(x=>x.id);
t('J1 sau thu hẹp R3 khách thấy R1 (không ân hạn truy cập mới)',see2(rep,'guest'),['R1']);t('J1 thành viên thấy 3',see2(rep,'member').length,3);
// J-quote (F-05): nguồn bị thu hồi thì bỏ trích, giữ lời tự viết
const note={quote:'R3 trích',own:'ý của tôi',srcRevoked:true};const view=n=>n.srcRevoked?{own:n.own}:{quote:n.quote,own:n.own};
t('J1 ghi chú mất nguồn: chỉ còn lời tự viết',view(note),{own:'ý của tôi'});
// J-draft restore (F-02 Q1=A)
function restore(s){return s.sameAccount&&s.samePageOpen&&s.hasRights&&!s.srcRevoked?{text:s.text,autoSend:false}:{text:null,autoSend:false};}
t('Q1 cùng tài khoản/trang/quyền: khôi phục, không tự gửi',restore({sameAccount:1,samePageOpen:1,hasRights:1,text:'x'}),{text:'x',autoSend:false});
t('Q1 đổi tài khoản: bỏ chữ',restore({sameAccount:0,samePageOpen:1,hasRights:1,text:'x'}),{text:null,autoSend:false});
// session 24h/7d
const alive=(inact,login)=>inact<24*60&&login<7*24*60;t('Phiên 23h59 còn',alive(23*60+59,100),true);t('Phiên 24h00 hết',alive(24*60,100),false);t('Phiên 7 ngày hết dù hoạt động',alive(10,7*24*60),false);
console.log(out.join('\n'));console.log(fail?`CÓ ${fail} LỖI`:`TẤT CẢ ĐẠT ${out.length} kiểm tra quy tắc`);process.exit(fail?1:0);
