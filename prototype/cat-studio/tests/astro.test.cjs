const A=require('../js/astro.js'),cases=require('./oracle-ephem.json');
const d=(a,b)=>Math.abs(A.norm(a-b+180)-180);
let n=0,fail=0,maxP=0,maxA=0,worst='';
for(const c of cases){
  const r=A.chart({noTime:false,method:'EQ',date:{y:c.y,m:c.m,d:c.d},time:{hh:c.h,mm:c.mi},place:{lat:c.lat,lon:c.lon}});
  c.planets.forEach((x,i)=>{const e=d(r.planets[i].lon,x);if(e>maxP){maxP=e;worst=`${c.y}-${c.m}-${c.d} ${r.planets[i].key}`}n++;if(e>0.02){fail++;console.log('LỆCH hành tinh',c.y,c.m,c.d,r.planets[i].key,e)}});
  for(const k of ['asc','mc']){const e=d(r[k],c[k]);maxA=Math.max(maxA,e);n++;if(e>0.02){fail++;console.log('LỆCH',k,c.y,c.m,c.d,e)}}
}
console.log(`oracle ephem: ${n} giá trị, lệch hành tinh lớn nhất ${maxP.toFixed(5)}° (${worst}), ASC/MC ${maxA.toFixed(5)}°, ngưỡng 0.02°, trượt ${fail}`);
// biên 0/360 và nhà
const ok=[];const t=(n,c)=>{ok.push([n,!!c]);if(!c)console.log('TRƯỢT',n)};
t('norm -0.001→359.999',Math.abs(A.norm(-0.001)-359.999)<1e-9);
t('WS: đỉnh nhà 1 là đầu cung',(()=>{const r=A.chart({method:'WS',date:{y:1990,m:3,d:14},time:{hh:6,mm:30},place:{lat:21.03,lon:105.85}});return Math.abs(r.first%30)<1e-9&&r.cusps.length===12})());
t('EQ: đỉnh nhà 1 = ASC',(()=>{const r=A.chart({method:'EQ',date:{y:1990,m:3,d:14},time:{hh:6,mm:30},place:{lat:21.03,lon:105.85}});return Math.abs(r.first-r.asc)<1e-9})());
t('nhà hành tinh trong 1..12',cases.every(c=>A.chart({method:'WS',date:{y:c.y,m:c.m,d:c.d},time:{hh:c.h,mm:c.mi},place:{lat:c.lat,lon:c.lon}}).planets.every(p=>p.house>=1&&p.house<=12)));
t('thiếu giờ: không ASC/MC/nhà',(()=>{const r=A.chart({noTime:true,date:{y:1990,m:3,d:14},place:{lat:21.03,lon:105.85}});return r.asc===undefined&&r.mc===undefined&&r.planets.every(p=>p.house===null)&&r.moonSigns.length>=1})());
const V=(o)=>A.validateAstro(o,new Date('2026-12-22T00:00:00Z'));
t('thiếu hệ nhà bị chặn',V({date:'14/03/1990',time:'06:30',city:'hn'}).errors.some(e=>e.field==='method'));
t('AM/PM bị chặn',V({date:'14/03/1990',time:'6:30 PM',city:'hn',method:'WS'}).errors.some(e=>e.field==='time'));
t('29/02/1991 sai',V({date:'29/02/1991',time:'06:30',city:'hn',method:'WS'}).errors.some(e=>e.field==='date'));
t('29/02/1992 đúng',V({date:'29/02/1992',time:'06:30',city:'hn',method:'WS'}).ok);
t('ngày/tháng đảo 03/14/1990 bị chặn',V({date:'03/14/1990',time:'06:30',city:'hn',method:'WS'}).errors.some(e=>/Tháng phải/.test(e.msg)));
t('tương lai bị chặn',V({date:'01/01/2030',time:'06:30',city:'hn',method:'WS'}).errors.some(e=>e.field==='date'));
t('trước 1976 bị chặn',V({date:'01/01/1970',time:'06:30',city:'hn',method:'WS'}).errors.some(e=>/1976/.test(e.msg)));
t('00:00 và 23:30 hợp lệ',V({date:'14/03/1990',time:'00:00',city:'hn',method:'EQ'}).ok&&V({date:'14/03/1990',time:'23:30',city:'hn',method:'EQ'}).ok);
t('tọa độ ngoài VN bị chặn',V({date:'14/03/1990',time:'06:30',city:'manual',lat:'48.8',lon:'2.3',method:'WS'}).errors.some(e=>/ngoài Việt Nam/.test(e.msg)));
t('tọa độ sai miền',V({date:'14/03/1990',time:'06:30',city:'manual',lat:'91',lon:'105',method:'WS'}).errors.some(e=>/−90/.test(e.msg)));
t('chưa chọn nơi sinh bị chặn',V({date:'14/03/1990',time:'06:30',city:'',method:'WS'}).errors.some(e=>e.field==='place'));
t('không giờ thì không cần hệ nhà',V({date:'14/03/1990',noTime:true,city:'hn'}).ok);
t('Placidus bị từ chối',V({date:'14/03/1990',time:'06:30',city:'hn',method:'PL'}).errors.some(e=>e.field==='method'));
// thần số học: tự tính tay, độc lập với mã
t('đường đời 29/11/1979 A: 29→11, 11, 1979→26→8, tổng 30→3',(()=>{const r=A.numerologyDate({d:29,m:11,y:1979});return r.methodA.parts.join()==='11,11,8'&&r.methodA.life===3})());
t('hai cách đường đời tách riêng',(()=>{const r=A.numerologyDate({d:29,m:11,y:1979});return r.methodB.all===(2+9+1+1+1+9+7+9)&&r.methodB.life===A.reduce(39)})());
t('giữ 11/22/33',A.reduce(29)===11&&A.reduce(22)===22&&A.reduce(33)===33&&A.reduce(38)===11);
t('tên: Đ→D, bỏ dấu',(()=>{const e=A.expression('Đặng Thị Ánh');return e.clean==='DANG THI ANH'&&e.steps.length===10})());
t('tên: AB=1+2',A.expression('AB').total===3);
t('tên có số bị chặn',!A.expression('An2').ok);
console.log('kiểm logic:',ok.filter(x=>x[1]).length+'/'+ok.length);
process.exit(fail||ok.some(x=>!x[1])?1:0);
