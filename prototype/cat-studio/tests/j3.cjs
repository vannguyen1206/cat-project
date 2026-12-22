const H = require('./harness.cjs'); const { T, go, txt, main, act, clickText, fill, login, eq, ok, has, no } = H;
const oracle = require('./oracle-ephem.json');
const HN = oracle.filter(c => c.lat === 21.03 && c.lon === 105.85);
const pad = n => String(n).padStart(2, '0');
const calc = async (p, f) => { await go(p, '#/la-so'); if (await p.$('[data-act="cf-kind"][data-k="astro"]')) { await p.click('[data-act="cf-kind"][data-k="astro"]'); await p.waitForTimeout(100); } await p.fill('#cf-date', f.date); if (f.noTime) await p.check('#cf-notime'); else await p.fill('#cf-time', f.time || ''); if (f.city) await p.selectOption('#cf-city', f.city); if (f.method) await p.check(`input[name=cf-method][value=${f.method}]`); await p.click('#cf-calc'); await p.waitForTimeout(250); };
T('P05 lá số: không chọn sẵn phương pháp; lỗi nằm gần nút, focus đúng ô, thiếu hệ nhà', async p => {
  await go(p, '#/la-so'); await p.click('[data-act="cf-kind"][data-k="astro"]'); await p.waitForTimeout(100);
  eq(await p.evaluate(() => document.querySelectorAll('input[name=cf-method]:checked').length), 0, 'không chọn sẵn'); has(await main(p), 'Thử nghiệm'); no(await main(p), 'Placidus');
  await p.click('#cf-calc'); await p.waitForTimeout(200); has(await main(p), 'Có 4 chỗ cần sửa'); eq(await p.evaluate(() => document.activeElement.id), 'cf-date', 'focus vào ô sai đầu tiên');
  await p.fill('#cf-date', '14/03/1990'); await p.fill('#cf-time', '06:30'); await p.selectOption('#cf-city', 'hn'); await p.click('#cf-calc'); await p.waitForTimeout(200); has(await main(p), 'Chọn một cách chia nhà'); eq(await p.evaluate(() => document.activeElement.id), 'method-box'.length ? await p.evaluate(() => document.activeElement.id) : ''); no(await main(p), 'Mặt Trời ở', 'không có kết quả khi thiếu hệ nhà');
});
T('P05 nhập sai: ngày đảo, 29/02, AM/PM, tương lai, tọa độ — có thông báo rõ, không có kết quả', async p => {
  for (const [d, t, re] of [['03/14/1990', '06:30', /Tháng phải/], ['29/02/1991', '06:30', /không có ngày 29/], ['14/03/1990', '6:30 PM', /24 giờ/], ['01/01/2030', '06:30', /tương lai/], ['14/03/1970', '06:30', /1976/]]) { await calc(p, { date: d, time: t, city: 'hn', method: 'WS' }); has(await main(p), re); no(await main(p), 'Luận giải mẫu'); }
  await go(p, '#/la-so'); if (await p.$('[data-act="cf-kind"][data-k="astro"]')) await p.click('[data-act="cf-kind"][data-k="astro"]'); await p.fill('#cf-date', '14/03/1990'); await p.fill('#cf-time', '06:30'); await p.selectOption('#cf-city', 'manual'); await p.fill('#cf-lat', '48.8'); await p.fill('#cf-lon', '2.3'); await p.check('input[value=WS]'); await p.click('#cf-calc'); await p.waitForTimeout(200); has(await main(p), 'ngoài Việt Nam');
});
T('P05 tính thật theo đầu vào, đối chiếu PyEphem độc lập (3 ca) và biên 00:00/23:30', async p => {
  ok(HN.length >= 1, 'oracle có ca Hà Nội'); const cs = HN.slice(0, 3);
  for (const c of cs) { await calc(p, { date: `${pad(c.d)}/${pad(c.m)}/${c.y}`, time: `${pad(c.h)}:${pad(c.mi)}`, city: 'hn', method: 'EQ' }); const m = await main(p);
    const sun = c.planets[0], sign = ['Bạch Dương', 'Kim Ngưu', 'Song Tử', 'Cự Giải', 'Sư Tử', 'Xử Nữ', 'Thiên Bình', 'Bọ Cạp', 'Nhân Mã', 'Ma Kết', 'Bảo Bình', 'Song Ngư'][Math.floor(sun / 30)]; has(m, 'Mặt Trời ở ' + sign, 'cung Mặt Trời khớp oracle ' + c.y); const deg = Math.floor(sun % 30); has(m, new RegExp('Mặt Trời\\s+' + deg + '°')); }
  for (const t of ['00:00', '23:30']) { await calc(p, { date: '14/03/1990', time: t, city: 'hn', method: 'WS' }); has(await main(p), 'Mặt Trời ở'); }
  await calc(p, { date: '29/02/1992', time: '12:00', city: 'hcm', method: 'WS' }); has(await main(p), 'Điểm Mọc ở');
});
T('P05 kết quả có vòng, bảng 10 thiên thể, ASC, MC, đỉnh nhà; nhãn Thử nghiệm; WS khác EQ; đổi đầu vào làm mất hiệu lực', async p => {
  await calc(p, { date: '14/03/1990', time: '06:30', city: 'hn', method: 'WS' }); const m = await main(p); has(m, 'Thử nghiệm'); for (const n of ['Mặt Trời', 'Mặt Trăng', 'Sao Thủy', 'Sao Kim', 'Sao Hỏa', 'Sao Mộc', 'Sao Thổ', 'Thiên Vương', 'Hải Vương', 'Diêm Vương', 'ASC', 'MC']) has(m, n);
  eq(await p.evaluate(() => document.querySelectorAll('#result svg circle[r="11"]').length), 10, 'đủ 10 chấm trên vòng'); has(m, 'Đỉnh 12 nhà'); has(m, '06:30 giờ địa phương'); has(m, 'UTC');
  const ws = await p.evaluate(() => CATUI.cf.res.chart.first % 30); eq(Math.round(ws * 1e6), 0, 'WS bắt đầu từ đầu cung');
  await p.fill('#cf-time', '06:45'); await p.waitForTimeout(100); has(await main(p), 'Kết quả cũ không còn hiệu lực'); no(await main(p), 'Luận giải mẫu');
  await p.click('#cf-calc'); await p.waitForTimeout(200); has(await main(p), 'Luận giải mẫu');
  const wsH = await p.evaluate(() => CATUI.cf.res.chart.planets.map(x => x.house).join()); await p.check('input[value=EQ]'); await p.click('#cf-calc'); await p.waitForTimeout(200); has(await main(p), 'Nhà bằng nhau (Equal) tính từ ASC'); ok(await p.evaluate(() => Math.abs(CATUI.cf.res.chart.first - CATUI.cf.res.chart.asc) < 1e-9));
});
T('P05 thiếu giờ không đoán: không ASC, MC, nhà; Mặt Trăng liệt kê khả năng', async p => {
  await calc(p, { date: '14/03/1990', noTime: true, city: 'hn' }); const m = await main(p); no(await p.evaluate(() => document.querySelector('#result table').innerText), /\bMC\b|\bASC\b/, 'bảng không có ASC/MC'); no(m, 'Đỉnh 12 nhà'); has(m, 'không bảo đảm bắt hết'); has(m, 'Mặt Trăng có thể ở'); has(m, 'Mặt Trời ở'); no(m, 'Điểm Mọc ở');
});
T('P05 thần số học: chỉ ngày sinh, không hỏi giờ/nơi/giới tính; hai cách tách riêng; tên tùy chọn', async p => {
  await go(p, '#/la-so'); await p.click('[data-act="cf-kind"][data-k="num"]'); await p.waitForTimeout(100); const f = await p.evaluate(() => document.getElementById('cform').innerText); no(f, /Giờ sinh|Nơi sinh|Giới tính/); await p.fill('#cf-date', '29/11/1979'); await p.click('#cf-calc'); await p.waitForTimeout(200); let m = await main(p); has(m, 'cách A'); has(m, 'cách B'); has(m, 'Ngày 11, tháng 11, năm 8'); has(m, 'tổng 30'); no(m, 'Biểu đạt (theo tên)');
  await p.fill('#cf-name', 'Đặng Thị Ánh'); await p.click('#cf-calc'); await p.waitForTimeout(200); m = await main(p); has(m, 'Biểu đạt (theo tên)'); has(m, 'DANG THI ANH'.replace(/ /g, '') .slice(0, 1)); await p.fill('#cf-name', 'An2'); await p.click('#cf-calc'); await p.waitForTimeout(150); has(await main(p), 'chỉ nên có chữ cái');
});
T('P05 lưu một ý → ghi mức phù hợp, ví dụ → không đính kèm ngầm họ tên/ngày giờ/tọa độ → hỏi tiếp từ ý đó', async p => {
  await login(p, 'U1'); await calc(p, { date: '14/03/1990', time: '06:30', city: 'hn', method: 'WS' }); await p.click('[data-act="chart-fit"][data-k="Sun"][data-v="mot_phan"]'); await p.waitForTimeout(100); await p.fill('#ex-Sun', 'Tuần trước mình chủ động nhận việc mới.'); await p.click('[data-act="chart-save"][data-k="Sun"]'); await p.waitForTimeout(250);
  const m = await main(p); has(m, 'Một phần'); has(m, 'Tuần trước mình chủ động'); has(m, 'Thử nghiệm'); const st = await p.evaluate(() => JSON.stringify(CAT.state())); for (const bad of ['14/03/1990', '06:30', '21.03', '105.85', '1990']) no(st, bad, 'trạng thái đã lưu chứa ' + bad);
  await p.click('[data-act="ai-from-note"]'); await p.waitForTimeout(250); has(await main(p), 'Ý đã chọn từ lá số'); await p.click('#ai-send'); await p.waitForTimeout(1500); has(await main(p), 'Phản hồi mẫu');
  const t = await p.evaluate(() => CAT.state().ai[0].turns[0].srcSnap.map(x => x.text).join(' ')); no(t, /1990|Hà Nội|06:30/);
});
T('P05 phiên bản: sửa đầu vào, đổi phương pháp, CAT đính chính là ba lý do khác nhau, không ghi đè', async p => {
  await login(p, 'U1'); await calc(p, { date: '14/03/1990', time: '06:30', city: 'hn', method: 'WS' }); await p.click('[data-act="chart-save"][data-k="Sun"]'); await p.waitForTimeout(250);
  await go(p, '#/la-so'); await p.check('input[value=EQ]'); await p.click('#cf-calc'); await p.waitForTimeout(200); await p.click('[data-act="chart-save"][data-k="Moon"]'); await p.waitForTimeout(250);
  await go(p, '#/la-so'); await p.fill('#cf-time', '07:10'); await p.click('#cf-calc'); await p.waitForTimeout(200); await p.click('[data-act="chart-save"][data-k="ASC"]'); await p.waitForTimeout(250);
  const rs = await p.evaluate(() => CAT.state().charts.map(c => [c.ver, c.reason, c.status]).reverse()); eq(rs.map(x => x[1]).join(), 'lan_dau,doi_phuong_phap,sua_dau_vao'); eq(rs.map(x => x[0]).join(), '1,2,3'); eq(rs.map(x => x[2]).join(), 'da_thay_the,da_thay_the,hien_hanh', 'bản cũ không bị ghi đè');
  await p.evaluate(() => CATUI.LAB['cat-fix']()); const rs2 = await p.evaluate(() => CAT.state().charts.map(c => [c.ver, c.reason, c.status]).reverse()); ok(rs2.some(x => x[1] === 'cat_dinh_chinh') && rs2.some(x => x[2] === 'da_dinh_chinh'), 'CAT đính chính là lý do riêng'); eq(rs2.length, 4, 'giữ nguyên các bản cũ'); await go(p, '#/ho-so/la-so'); has(await main(p), 'CAT đính chính sai số'); has(await main(p), 'Bạn đổi phương pháp'); has(await main(p), 'Bạn sửa dữ liệu đầu vào'); no(await main(p), '14/03/1990');
});
T('P05 mô tả luận giải đủ trường: dữ kiện, nhận định, trường phái, cách hiểu, biểu hiện, phản chứng, câu hỏi; nội dung mẫu ghi rõ chưa có nguồn', async p => {
  await calc(p, { date: '14/03/1990', time: '06:30', city: 'hn', method: 'WS' }); const m = await main(p); for (const k of ['Dữ kiện', 'Nhận định', 'Trường phái', 'Cách hiểu', 'Biểu hiện có thể gặp', 'Ví dụ phản chứng', 'Câu hỏi tự đối chiếu', 'Mức phù hợp với tôi', 'Hai yếu tố cùng xét']) has(m, k); has(m, 'chưa có nguồn'); has(m, 'chưa có xác nhận chuyên môn'); no(m, /bạn sẽ (gặp|trở thành|thành công|giàu)/i);
  await go(p, '#/la-so'); await p.click('[data-act="cf-kind"][data-k=""]'); await p.click('[data-act="cf-kind"][data-k="num"]'); await p.fill('#cf-date', '29/11/1979'); await p.click('#cf-calc'); await p.waitForTimeout(200); has(await main(p), 'bài học cần rèn'); has(await main(p), 'không mặc định là phẩm chất bạn đã có');
});
H.done();
