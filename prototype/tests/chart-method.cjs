// Ca bản mẫu lá số theo phương pháp (CH-02). Dữ liệu giả. Chạy: NODE_PATH=... node chart-method.cjs
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  let bad = 0; const ok = (n, c) => { console.log((c ? 'PASS ' : 'FAIL ') + n); if (!c) bad++; };
  for (const [name, vp] of [['phone', { width: 390, height: 844 }], ['desk', { width: 1280, height: 800 }]]) {
    const p = await b.newPage({ viewport: vp }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('file://' + path.resolve(__dirname, '../index.html')); await p.selectOption('#who', 'member');
    const T = name + ': ', go = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(80); }, txt = () => p.evaluate(() => document.querySelector('#m').innerText);
    await go('#disc/Chiêm tinh học'); let t = await txt();
    ok(T + 'LS-01 form Chiêm tinh hỏi giờ, nơi sinh, không hỏi họ tên', /Giờ sinh/.test(t) && /Nơi sinh/.test(t) && !/Họ tên khai sinh/.test(t));
    await p.click('text=Tiếp tục'); await p.waitForTimeout(80); t = await txt();
    ok(T + 'LS-06 đủ giờ: hỏi chia nhà, chưa tạo kết quả', /Bạn muốn chia nhà theo cách nào/.test(t) && (await p.evaluate(() => (S0.charts || []).length)) === 0);
    await p.click('text=Xác nhận'); t = await txt();
    ok(T + 'LS-06 chưa chọn mà bấm Xác nhận: không tạo', /chưa tạo kết quả/.test(t) && (await p.evaluate(() => (S0.charts||[]).length)) === 0);
    await p.check('input[value="help"]'); await p.click('text=Xác nhận'); t = await txt();
    ok(T + 'LS-06 "giúp tôi chọn": có gợi ý và lý do, vẫn chưa tạo', /Gợi ý/.test(t) && /không nói cách nào chính xác hơn/.test(t) && (await p.evaluate(() => (S0.charts||[]).length)) === 0);
    await p.check('input[value="astro.whole_sign"]'); await p.click('button:has-text("Xác nhận")'); await p.waitForTimeout(80);
    const A = await p.evaluate(() => S0.charts[0]); t = await txt();
    ok(T + 'LS-02 bản 1 Whole Sign có mã cr-000001, bảng vị trí', A && A.code === 'cr-000001' && /Whole Sign/.test(t) && /Mặt Trăng/.test(t));
    const moon1 = await p.evaluate(() => houseOf(40, 'astro.whole_sign')); const sun1 = await p.evaluate(() => houseOf(22, 'astro.whole_sign')); const jup1 = await p.evaluate(() => houseOf(117, 'astro.whole_sign'));
    await p.evaluate(() => { useResult('cr-000001', 'bài t9'); });
    await p.click('text=Đổi phương pháp'); await p.waitForTimeout(80); await p.check('input[value="astro.equal"]'); await p.click('button:has-text("Xác nhận")'); await p.waitForTimeout(80); t = await txt();
    const moon2 = await p.evaluate(() => houseOf(40, 'astro.equal')); const jup2 = await p.evaluate(() => houseOf(117, 'astro.equal'));
    ok(T + 'LS-02 bản 2 Equal có mã mới cr-000002, cùng dữ liệu đầu vào', /cr-000002/.test(t) && /Equal/.test(t) && (await p.evaluate(() => S0.charts[1].input === S0.charts[0].input)));
    ok(T + 'LS-02 hành tinh đổi nhà (Mặt Trăng 2→1) còn Sao Mộc giữ nhà 4, vị trí trên hoàng đạo giữ nguyên', moon1 === 2 && moon2 === 1 && jup1 === 4 && jup2 === 4 && sun1 === 1 && /10° Kim Ngưu/.test(t));
    ok(T + 'LS-07 bản mới riêng; bài cũ vẫn trỏ cr-000001, bản 2 chưa có mục dùng', await p.evaluate(() => S0.charts[0].refs.includes('bài t9') && S0.charts[1].refs.length === 0));
    await go('#result/cr-000001'); t = await txt();
    ok(T + 'LS-12 mở lại bản cũ: đúng phương pháp đã dùng và cảnh báo có mục dùng', /Whole Sign/.test(t) && /1 mục/.test(t));
    await go('#versions'); t = await txt(); ok(T + 'S-11 danh sách hai bản, mỗi bản đúng phương pháp', /cr-000001/.test(t) && /cr-000002/.test(t) && /Whole Sign/.test(t) && /Equal/.test(t));
    // thiếu giờ
    await p.evaluate(() => { S0.charts = []; S0.chartSeq = 0; }); await go('#chart'); await p.check('input[name=tm][value=unknown]'); await p.click('text=Tiếp tục'); await p.waitForTimeout(80); t = await txt();
    ok(T + 'LS-03 không nhớ giờ: không hỏi hệ nhà, không vẽ nhà, nêu phần bất định', /không tính/.test(t) && !/Bạn muốn chia nhà/.test(t) && !/<svg/.test(await p.evaluate(() => document.querySelector('#m').innerHTML)));
    ok(T + 'LS-03 không có phương pháp nhà giả (ghi "Chưa tính nhà")', /Chưa tính nhà/.test(t));
    await go('#chart'); await p.check('input[name=tm][value=range]'); await p.click('text=Tiếp tục'); await p.waitForTimeout(80); t = await txt();
    ok(T + 'LS-03 khoảng giờ cắt ranh giới: nêu cả hai khả năng, khác với "không nhớ"', /cả hai khả năng/.test(t));
    await go('#chart'); await p.check('input[name=tm][value=exact]'); t = await txt(); ok(T + 'LS-03 00:00 là một mức "chính xác", nhãn riêng', /kể cả 00:00/.test(t));
    // Thần số học
    await go('#disc/Thần số học'); t = await txt(); ok(T + 'LS-05 Thần số học: không hỏi giờ/nơi sinh, hiện tên gốc và bản chuẩn hóa', !/Giờ sinh/.test(t) && !/Nơi sinh/.test(t) && /NGUYEN DINH LAN/.test(t) && /Nguyễn Đình Lan/.test(t));
    await p.click('text=Tiếp tục'); await p.waitForTimeout(80); t = await txt(); ok(T + 'LS-06 một phương pháp: "CAT hiện hỗ trợ", không danh sách giả', /CAT hiện hỗ trợ/.test(t) && !(await p.locator('input[type=radio]').count()));
    await p.click('text=Xác nhận và tạo kết quả'); await p.waitForTimeout(80); t = await txt(); ok(T + 'LS-05 có số theo ngày ngay; chỉ số theo tên báo chưa tính được', /Số chủ đạo/.test(t) && /chưa tính được/.test(t));
    await p.selectOption('#who', 'guest'); await go('#result/cr-000001'); t = await txt(); ok(T + 'LS-11 khách không xem được kết quả riêng, yêu cầu đăng nhập', /Đăng nhập/.test(t) && !/Mặt Trăng|Số chủ đạo/.test(t));
    ok(T + 'không lỗi script', errs.length === 0);
    await p.close();
  }
  await b.close(); console.log(bad ? 'CÓ LỖI' : 'TẤT CẢ ĐẠT'); process.exit(bad ? 1 : 0);
})();
