// Ca prototype cho F-01 (Khám phá có nguồn) với dữ liệu giả. Chỉ kiểm giao diện giả lập trong Chrome, KHÔNG kiểm máy chủ.
const path = require('path');
const { chromium } = require(process.env.PLAYWRIGHT_PATH || '/opt/node-tools/node_modules/playwright');
const URL = 'file://' + path.resolve(__dirname, '..', 'index.html');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const R = []; const ok = (n, c, x = '') => R.push((c ? 'PASS ' : 'FAIL ') + n + (x ? ' | ' + x : ''));
  for (const [frame, w, h] of [['phone', 390, 844], ['desk', 1280, 900]]) {
    const T = frame + ': ';
    const p = await b.newPage({ viewport: { width: w, height: h } }); const errs = [];
    p.on('pageerror', (e) => errs.push(e.message)); p.on('dialog', (d) => d.accept());
    await p.goto(URL); await p.selectOption('#vp', frame === 'phone' ? '' : 'desk'); await p.selectOption('#who', 'guest');
    const go = async (x) => { await p.evaluate((y) => { location.hash = y; }, x); await p.waitForTimeout(120); };
    const txt = () => p.$eval('#m', (e) => e.innerText);
    await go('#explore'); let t = await txt();
    const titles = [...t.matchAll(/Chiêm tinh học: [^\n]+|Thần số học: [^\n]+/g)].map((m) => m[0]);
    ok(T + '#1 chỉ bài đã duyệt đủ dữ liệu (không có bản nháp a6)', titles.length === 5 && !/linh hồn/.test(t), titles.length + ' bài');
    ok(T + '#1 thứ tự: ngày giảm dần, trùng ngày theo tiêu đề', /Cung mọc[\s\S]*Mặt Trăng trong[\s\S]*Số chủ đạo[\s\S]*Sao Kim[\s\S]*Nhà 7/.test(t));
    ok(T + '#1 mỗi bài có ngày cập nhật và người duyệt', (t.match(/Cập nhật \d{4}-\d\d-\d\d/g) || []).length === 5 && (t.match(/Duyệt bởi/g) || []).length === 5);
    await p.screenshot({ path: path.resolve(__dirname, '..', 'screens', `f01-${frame}-explore.png`) });
    ok(T + '#1 bản nháp sửa sau không làm bài đang công bố biến mất', await p.evaluate(() => !!S0.articles[0].draft && pubArts().includes(S0.articles[0])) && !/chưa duyệt\)/.test(t));
    await go('#article/a1'); await p.click('text=Tham gia thảo luận'); await p.waitForTimeout(120); t = await txt();
    ok(T + '#2 bài Mặt Trăng -> chủ đề Mặt Trăng ở Song Ngư', /Mặt Trăng ở Song Ngư/.test(t) && !/Sao Kim/.test(t));
    await go('#article/a4'); await p.click('text=Tham gia thảo luận'); await p.waitForTimeout(120); t = await txt();
    ok(T + '#2 bài khác -> chủ đề khác (Sao Kim)', /Sao Kim nghịch hành/.test(t) && !/Song Ngư/.test(t));
    await go('#article/a3'); t = await txt(); ok(T + '#4 bài không liên kết: không có nút thảo luận', !/thảo luận/.test(t));
    await go('#article/a5'); t = await txt(); ok(T + '#4 chủ đề riêng: không có nút, không lộ tiêu đề', !/thảo luận/.test(t) && !/Bản riêng/.test(t));
    await p.evaluate(() => { S0.threads.t4.status = 'hidden'; }); await go('#article/a1'); t = await txt(); ok(T + '#4 chủ đề bị ẩn: không có nút', !/thảo luận/.test(t));
    await p.evaluate(() => { S0.threads.t4.status = 'published'; delete S0.threads.t1; }); await go('#article/a4'); t = await txt(); ok(T + '#4 chủ đề đã xóa/mất liên kết: không có nút', !/thảo luận/.test(t));
    await p.evaluate(() => { location.reload(); }); await p.waitForTimeout(300); await p.selectOption('#who', 'guest');
    ok(T + '#12 không có ô bình luận ở bài Khám phá', !(await p.evaluate(() => { location.hash = '#article/a1'; render(); return !!document.querySelector('#m textarea'); })));
    await go('#article/a2'); t = await txt(); ok(T + '#3 truy cập mới bài nối chủ đề Thành viên: lời mời đăng nhập', /Đăng nhập để tham gia thảo luận/.test(t));
    await p.click('text=Đăng nhập để tham gia thảo luận'); await p.waitForTimeout(120); t = await txt();
    ok(T + '#3 khách bấm: màn đăng nhập, chưa lộ nội dung', /Đăng nhập để tiếp tục/.test(t) && !/Số 7 thường/.test(t));
    await p.click('text=Đăng nhập (giả lập)'); await p.waitForTimeout(120); t = await txt();
    ok(T + '#3 sau đăng nhập: đúng chủ đề Số chủ đạo 7, không tự gửi gì', /Số chủ đạo 7/.test(t) && (await p.evaluate(() => S0.sentAI.length)) === 0);
    await p.selectOption('#who', 'guest');
    await go('#article/a1'); await p.evaluate(() => { S0.threads['t4'].scope = 'members'; }); await p.click('text=Tham gia thảo luận').catch(() => {}); await p.waitForTimeout(120); t = await txt();
    ok(T + '#5(a) sau khi chủ đề thu hẹp, nút cũ cho khách: Nội dung không khả dụng, KHÔNG có lời mời đăng nhập, không lộ tiêu đề hay phản hồi', /Nội dung không khả dụng/.test(t) && !/Đăng nhập để/.test(t) && !/Song Ngư|nhật ký cảm xúc|ghi lại cảm xúc/.test(t));
    const pg = {}; for (const id of ['zzz', 'a6']) { await go('#article/' + id); t = await txt(); pg[id] = t; ok(T + `#6 404 chung cho "${id}"`, /Không tìm thấy/.test(t) && !/không khả dụng/.test(t) && !/linh hồn/.test(t)); }
    ok(T + '#6 hai trang "không tồn tại" và "bản nháp" giống hệt nhau (không phân biệt được)', pg.zzz === pg.a6);
    await p.evaluate(() => { S0.articles.find((a) => a.id === 'a2').status = 'revoked'; }); await go('#article/a2'); t = await txt(); ok(T + '#6 bài thu hồi: 404 "Không tìm thấy" (không dùng S-28)', /Không tìm thấy/.test(t) && !/không khả dụng/.test(t));
    await p.evaluate(() => { S0.articles.forEach((a) => { a.status = 'draft'; }); }); await go('#explore'); t = await txt(); ok(T + '#8 danh sách rỗng: "Chưa có bài", không nút chết', /Chưa có bài/.test(t) && !/thảo luận/.test(t));
    await p.evaluate(() => { S0 = fresh(); }); await p.selectOption('#st', 'err'); await go('#explore'); t = await txt();
    ok(T + '#10 lỗi tải: báo lỗi và nút Thử lại', /Không tải được/.test(t) && /Thử lại/.test(t) && !/Cập nhật 2026/.test(t));
    await p.selectOption('#st', 'ok'); await p.click('text=Thử lại').catch(() => {}); await go('#explore'); t = await txt(); ok(T + '#10 thử lại thành công hiện danh sách', /Cập nhật 2026-12-10/.test(t));
    await go('#article/a1'); t = await txt();
    ok(T + '#11 trang bài có tiêu đề, bộ môn, nhãn duyệt, ít nhất một nguồn, ngày, người duyệt', /Mặt Trăng trong lá số/.test(t) && /Chiêm tinh học/.test(t) && /Kiến thức đã duyệt/.test(t) && /Giáo trình giả lập, chương 3/.test(t) && /Cập nhật 2026-12-10/.test(t) && /Người duyệt: Chuyên gia mẫu A/.test(t));
    ok(T + '#11 nhiều nguồn hiện đủ', /Bài viết mẫu về Mặt Trăng/.test(t));
    await go('#article/a4'); t = await txt(); ok(T + '#11 nguồn đã thay đổi: có cảnh báo', /Nguồn đã thay đổi/.test(t)); await p.screenshot({ path: path.resolve(__dirname, '..', 'screens', `f01-${frame}-article.png`) });
    ok(T + '#11 không tự xuất bản bản thiếu nguồn/người duyệt', await p.evaluate(() => { const r = publishArticle('a6'); return !r.ok && r.miss.includes('nguồn') && r.miss.includes('người duyệt') && S0.articles.find((a) => a.id === 'a6').status === 'draft'; }));
    await p.selectOption('#who', 'member'); await go('#article/a1'); t = await txt(); ok(T + 'thành viên cũng thấy nguồn và nút thảo luận', /Giáo trình giả lập/.test(t) && /Tham gia thảo luận/.test(t));
    ok(T + 'không lỗi script', errs.length === 0, errs.join(';')); await p.close();
  }
  console.log(R.join('\n')); await b.close();
})();
