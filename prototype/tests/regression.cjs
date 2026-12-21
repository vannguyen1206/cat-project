// Ca hồi quy prototype P-01..P-05 + đặt lịch. Chạy: node regression.cjs  (cần Playwright và Chrome; CHROME_PATH tùy chọn)
// Chỉ gọi hàm JavaScript của bản mẫu với trạng thái giả và kiểm giao diện trong Chrome. KHÔNG kiểm máy chủ thật.
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || '/opt/node-tools/node_modules/playwright');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
const SHOTS = path.resolve(__dirname, '..', 'screens', 'regression');
require('fs').mkdirSync(SHOTS, { recursive: true });
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const R = []; const ok = (n, c, x = '') => R.push((c ? 'PASS ' : 'FAIL ') + n + (x ? ' | ' + x : ''));
  for (const [frame, w, h] of [['phone', 390, 844], ['desk', 1280, 900]]) {
    const T = frame + ': ';
    const p = await b.newPage({ viewport: { width: w, height: h } }); const errs = [];
    p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => d.accept());
    const fresh = async () => { await p.goto(URL); await p.selectOption('#vp', frame === 'phone' ? '' : 'desk'); };
    const go = async (hh) => { await p.evaluate((x) => { location.hash = x; }, hh); await p.waitForTimeout(120); };
    const txt = () => p.$eval('#m', (e) => e.innerText);
    const who = (v) => p.selectOption('#who', v);
    const shot = (n) => p.screenshot({ path: path.join(SHOTS, `${frame}-${n}.png`) });
    // P-01
    await fresh(); await who('guest'); await go('#article/zzz'); let t = await txt();
    ok(T + 'P-01 mã bài không tồn tại: không khả dụng, không trả bài khác', /Không tìm thấy/.test(t) && !/Mặt Trăng trong lá số|Số chủ đạo là gì|Cung mọc/.test(t)); await shot('P01');
    // P-02
    await fresh(); await who('guest'); await go('#article/a2'); const used0 = await p.evaluate(() => S0.used);
    await p.click('text=Hỏi AI về bài này'); await p.waitForTimeout(150); t = await txt();
    ok(T + 'P-02 khách bấm Hỏi AI: đòi đăng nhập', /Đăng nhập để tiếp tục/.test(t)); await shot('P02-login');
    await p.click('text=Đăng nhập (giả lập)'); await p.waitForTimeout(150); t = await txt();
    ok(T + 'P-02 sau đăng nhập về đúng bài a2, chưa gửi, chưa trừ lượt', /Số chủ đạo là gì/.test(await txt()) && (await p.evaluate(() => S0.sentAI.length)) === 0 && (await p.evaluate(() => S0.used)) === used0, await p.evaluate(() => location.hash));
    await fresh(); await who('guest'); await go('#article/a2'); await p.evaluate(() => { S0.articles.find((a) => a.id === 'a2').status = 'revoked'; });
    await p.evaluate(() => { document.querySelector('#m').innerHTML = V.article('a2'); }); t = await txt();
    ok(T + 'P-02 bài bị thu hồi: dừng, không hiện nút Hỏi AI', /Không tìm thấy/.test(t) && !/Hỏi AI về bài này/.test(t));
    // P-03
    await fresh(); await who('guest');
    await p.evaluate(() => { setScope('t1', 'members'); setScope('t1', 'internet'); });
    await go('#thread/t1'); t = await txt(); ok(T + 'P-03 bài mở lại Internet: khách không thấy phản hồi cũ r1', /Sao Kim/.test(t) && !/Mình thấy giai đoạn đó/.test(t));
    await go('#community'); t = await txt(); ok(T + 'P-03 số đếm cho khách = 0 phản hồi, không lộ đoạn trích', /0 phản hồi/.test(t) && !/Mình thấy giai đoạn/.test(t)); await shot('P03');
    await p.evaluate(() => { if (typeof reconfirmReply === 'function') reconfirmReply('t1', 'r1'); }); await go('#thread/t1'); t = await txt(); ok(T + 'P-03 sau khi chính người viết xác nhận lại, khách thấy r1', /Mình thấy giai đoạn đó/.test(t));
    // P-04
    await fresh(); await who('member'); await go('#thread/t1'); await p.click('text=Lưu thành ghi chú >> nth=0'); await p.waitForTimeout(120);
    await p.fill('input[placeholder*="ý riêng"]', 'Ý riêng của mình'); await p.keyboard.press('Tab');
    await p.evaluate(() => setScope('t1', 'private')); await go('#notes'); t = await txt();
    ok(T + 'P-04 mất quyền: không lộ tiêu đề, tác giả, nội dung', !/Sao Kim|Mai_K|Mình thấy giai đoạn/.test(t), t.replace(/\n/g, ' / ').slice(0, 160));
    ok(T + 'P-04 giữ phần tự viết hợp lệ', /Ý riêng của mình|Chưa có ghi chú|không còn khả dụng/.test(t) && (await p.evaluate(() => S0.notes[0] && S0.notes[0].own)) === 'Ý riêng của mình'); await shot('P04');
    await p.evaluate(() => { S0.pending = { nid: S0.notes[0].id, dest: 'post', own: true, quote: true }; }); await go('#follow');
    ok(T + 'P-04 màn gửi cuối không dựng phần trích khi mất quyền', !/Mình thấy giai đoạn/.test(await p.inputValue('#fw').catch(() => '')));
    // P-05
    await fresh(); await who('member'); await go('#thread/t1'); await p.click('text=Lưu thành ghi chú >> nth=0'); await p.waitForTimeout(100);
    await p.evaluate(() => { S0.used = 10; S0.pending = { nid: S0.notes[0].id, dest: 'ai', own: true, quote: true }; }); await go('#follow'); await p.click('button:has-text("Gửi") >> nth=0'); await p.waitForTimeout(150);
    ok(T + 'P-05 hết lượt: không gửi AI, giữ nháp', (await p.evaluate(() => S0.sentAI.length)) === 0 && (await p.evaluate(() => !!S0.pending)) && (await p.evaluate(() => S0.used)) === 10); await shot('P05-quota');
    await p.evaluate(() => { S0.used = 3; }); await p.selectOption('#st', 'budget'); await p.click('button:has-text("Gửi") >> nth=0').catch(() => {}); await p.waitForTimeout(100);
    await p.selectOption('#st', 'ok'); ok(T + 'P-05 hết ngân sách chung: không gửi', (await p.evaluate(() => S0.sentAI.length)) === 0);
    await go('#follow'); await p.evaluate(() => { S0.aiConsent = false; }); await go('#follow'); await p.click('button:has-text("Gửi") >> nth=0').catch(() => {});
    ok(T + 'P-05 mất quyền AI khi đang soạn: không gửi', (await p.evaluate(() => S0.sentAI.length)) === 0);
    await p.evaluate(() => { S0.aiConsent = true; S0.used = 3; }); await go('#follow');
    await p.evaluate(() => { const f = () => { try { doSend(); } catch (e) { window.__err = String(e); } }; f(); f(); });
    ok(T + 'P-05 gửi hai lần: chỉ một tin, trừ một lượt, không lỗi script', (await p.evaluate(() => S0.sentAI.length)) === 1 && (await p.evaluate(() => S0.used)) === 4 && !(await p.evaluate(() => window.__err)));
    // Đặt lịch
    await fresh(); await who('member'); await go('#book/A'); const chk = await p.$$eval('#m input[type=checkbox]', (e) => e.map((x) => x.checked));
    ok(T + 'Đặt lịch: không chọn sẵn lá số hay ghi chú', chk.length >= 2 && chk.every((c) => !c), JSON.stringify(chk)); await shot('book-default');
    await p.evaluate(() => { S0.experts.find((e) => e.id === 'A').active = false; }); await p.evaluate(() => doBook()); await p.waitForTimeout(100);
    ok(T + 'Đặt lịch: chuyên gia vừa ngưng thì không tạo lịch', (await p.evaluate(() => S0.bookings.filter((b) => b.slot !== '15/12 15:00').length)) === 0);
    ok(T + 'không lỗi script', errs.length === 0, errs.join(';')); await p.close();
  }
  console.log(R.join('\n')); await b.close();
})();
