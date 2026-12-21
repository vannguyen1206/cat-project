// Chạy ca F01 của CAT_Test_Data_01 trên BẢN MẪU (giao diện giả lập). Không phải máy chủ, không chứng minh ca [B] hay kiểm HTML/API thật.
// Kết quả ghi theo mã TESTDATA/F01-xx. Chạy: node f01-testdata.cjs [đường dẫn fixtures.json]
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const fx = JSON.parse(fs.readFileSync(process.argv[2] || path.resolve(__dirname, '../../docs/test-data/CAT_Test_Data_01/fixtures.json'), 'utf8'));
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const out = []; const rec = (id, c, note) => { out.push({ id, ok: c, note }); console.log((c ? 'PASS ' : 'FAIL ') + 'TESTDATA/' + id + ' ' + note); };
  for (const [name, vp] of [['phone', { width: 390, height: 844 }], ['desk', { width: 1280, height: 800 }]]) {
    const p = await b.newPage({ viewport: vp }); const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto('file://' + path.resolve(__dirname, '../index.html'));
    const load = () => p.evaluate((fx) => {
      const src = Object.fromEntries(fx.sources.map((s) => [s.id, s]));
      S0.articles = fx.articles.map((a) => ({ id: a.code, t: a.title, disc: a.discipline, updated: a.updated, approver: a.reviewer || '', status: a.status === 'approved' ? 'published' : a.status, link: a.thread, sources: a.sources.map((i) => ({ n: src[i].name, v: src[i].version })) }));
      S0.threads = {}; fx.threads.forEach((t) => { S0.threads[t.id] = { id: t.id, title: t.title, author: t.scope === 'private' ? 'Lan' : 'Hà', scope: t.scope, status: t.status, text: 'Nội dung ' + t.title, replies: t.replies.map((r, i) => ({ id: 'r' + i, by: 'x', role: 'Thành viên', scope: r.scope, text: r.text, quote: true })) }; });
      S0.links = {}; render();
    }, fx);
    const who = (w) => p.selectOption('#who', w);
    const go = async (h) => { await p.evaluate((x) => { location.hash = x; }, h); await p.waitForTimeout(80); }, txt = () => p.evaluate(() => document.querySelector('#m').innerText), html = () => p.evaluate(() => document.querySelector('#m').innerHTML);
    const T = (id) => id + ' [' + name + '] ';
    await load(); await who('guest'); await go('#explore'); let t = await txt();
    rec(T('F01-01'), ['Mặt Trăng và cảm xúc', 'Số chủ đạo là gì?', 'Cung Mọc', 'Hệ nhà', 'Một câu hỏi tự quan sát'].every((x) => t.includes(x)) && !/DRAFT_ONLY|REVOKED_ONLY|INACTIVE_ONLY/.test(t), 'khách thấy đúng 5 bài đã duyệt, không thấy nháp/thu hồi/ngừng');
    await go('#article/kb-001'); t = await txt(); rec(T('F01-02'), /Mặt Trăng và cảm xúc/.test(t) && /Người duyệt giả lập/.test(t) && /2026-12-18/.test(t) && /Tài liệu giả lập 1/.test(t) && /Tài liệu giả lập 2/.test(t), 'tiêu đề, người duyệt, ngày, hai nguồn');
    // 03: nút -> chủ đề 1
    await p.click('text=Tham gia thảo luận'); await p.waitForTimeout(100); t = await txt(); rec(T('F01-03'), /Quan sát cảm xúc/.test(t) && /R_PUBLIC_1/.test(t) && !/R_MEMBER_ONLY_1/.test(t), 'khách vào chủ đề 1 chỉ thấy R_PUBLIC_1 (không kiểm API/số đếm thật)');
    // 04
    await load(); await go('#article/kb-002'); await p.click('text=Đăng nhập để tham gia thảo luận'); await p.waitForTimeout(100); t = await txt();
    rec(T('F01-04'), /Đăng nhập/.test(t) && !/T_MEMBER_ONLY_2|R_MEMBER_ONLY_2/.test(t) && (await p.evaluate(() => S0.sentAI.length)) === 0, 'khách + chủ đề Thành viên không đổi -> lời mời đăng nhập, không lộ, không tự gửi');
    await p.click('text=Đăng nhập (giả lập)'); await p.waitForTimeout(150); t = await txt();
    rec(T('F01-04b'), /T_MEMBER_ONLY_2/.test(t) && (await p.evaluate(() => S0.sentAI.length)) === 0, 'đăng nhập từ chính nút đó -> vào đúng chủ đề 2 (khách→thành viên, không cần phiếu), không tự gửi');
    // 05: hiện nút Internet rồi thu hẹp xuống members
    await load(); await p.evaluate(() => { S0.threads['00000000-0000-4000-8000-000000000002'].scope = 'internet'; render(); }); await go('#article/kb-002'); const h5 = await p.evaluate(() => document.querySelector('#m a.b[href^="#discuss/"]').getAttribute('href'));
    await p.evaluate(() => { S0.threads['00000000-0000-4000-8000-000000000002'].scope = 'members'; }); await go(h5); t = await txt();
    rec(T('F01-05'), /Nội dung không khả dụng/.test(t) && !/Đăng nhập để/.test(t) && !/T_MEMBER_ONLY_2/.test(t), 'khách bấm nút cũ sau thu hẹp -> S-28, không mời đăng nhập');
    // 06 member
    await load(); await p.evaluate(() => { S0.threads['00000000-0000-4000-8000-000000000001'].scope = 'internet'; render(); }); await who('member'); await go('#article/kb-001'); const h6 = await p.evaluate(() => document.querySelector('#m a.b[href^="#discuss/"]').getAttribute('href'));
    await p.evaluate(() => { S0.threads['00000000-0000-4000-8000-000000000001'].scope = 'members'; }); await go(h6); t = await txt();
    rec(T('F01-06'), /Nội dung không khả dụng/.test(t), 'thành viên bấm nút cũ sau thu hẹp -> S-28 dù có thể đọc sau tải lại');
    // 07 đổi liên kết
    await load(); await who('guest'); await go('#article/kb-001'); const h7 = await p.evaluate(() => document.querySelector('#m a.b[href^="#discuss/"]').getAttribute('href'));
    await p.evaluate(() => { S0.articles.find((a) => a.id === 'kb-001').link = '00000000-0000-4000-8000-000000000002'; }); await go(h7); t = await txt();
    rec(T('F01-07'), /Nội dung không khả dụng/.test(t) && !/T_MEMBER_ONLY_2/.test(t), 'bài đổi liên kết sau khi hiển thị -> S-28, không chuyển sang chủ đề thay thế');
    // token giả / thiếu (xử lý an toàn)
    await go('#discuss/forged'); t = await txt(); rec(T('F01-05+x'), /Nội dung không khả dụng/.test(t), 'mã liên kết giả hoặc thiếu -> an toàn (S-28), không cấp quyền (ca bổ sung của Agent, không thuộc bộ dữ liệu)');
    await go('#discuss/'); t = await txt(); rec(T('F01-05+y'), /Nội dung không khả dụng/.test(t), 'mã liên kết rỗng -> an toàn (ca bổ sung của Agent)');
    await load(); await who('guest'); await go('#article/kb-002'); const hz = await p.evaluate(() => document.querySelector('#m a.b[href^="#discuss/"]').getAttribute('href')); await who('member'); await go(hz); t = await txt();
    rec(T('F01-05+z'), /T_MEMBER_ONLY_2/.test(t), 'người xem đổi khách→thành viên, chủ đề không đổi -> vào chủ đề theo quyền hiện hành (không cần phiếu; ca bổ sung của Agent, #17)');
    // 08
    await load(); await who('guest'); let ok8 = true; for (const c of ['kb-003', 'kb-004', 'kb-005']) { await go('#article/' + c); const h = await html(); if (/href="#discuss\//.test(h)) ok8 = false; } rec(T('F01-08'), ok8, 'không nút thảo luận ở kb-003, 004, 005');
    // 09
    const pages = []; for (const c of ['kb-006', 'kb-007', 'kb-008', 'kb-999']) { await go('#article/' + c); pages.push(await txt()); } rec(T('F01-09'), pages.every((x) => x === pages[0]) && /Không tìm thấy/.test(pages[0]) && !/DRAFT_ONLY|REVOKED_ONLY|INACTIVE_ONLY/.test(pages.join('')), 'bốn đường dẫn cùng một trang "Không tìm thấy" (chưa kiểm mã HTTP 404 thật)');
    // 10
    await load(); await go('#article/kb-002'); await p.click('text=Hỏi AI về bài này'); await p.waitForTimeout(100); t = await txt(); const hh = await p.evaluate(() => location.hash);
    rec(T('F01-10'), /Đăng nhập/.test(t) && (await p.evaluate(() => S0.sentAI.length)) === 0, 'khách hỏi AI -> đăng nhập, không tự gửi (bản mẫu luôn hiện nút; chưa kiểm đích /article/kb-002 ở lớp thật)');
    // 11
    await load(); await p.evaluate(() => { S0.articles = []; render(); }); await go('#explore'); t = await txt(); rec(T('F01-11'), /Chưa có bài/.test(t), 'danh sách rỗng -> "Chưa có bài"');
    // 14
    await load(); const r14 = await p.evaluate(() => { const a = S0.articles.find((x) => x.id === 'kb-006'); a.sources = []; a.approver = 'Mẫu'; const r = publishArticle('kb-006'); return { r, pub: pubArts().some((x) => x.id === 'kb-006') }; });
    rec(T('F01-14'), r14.r.ok === false && !r14.pub, 'xuất bản thiếu nguồn bị từ chối, không vào danh sách (bản mẫu publishArticle, không phải lệnh kb:import)');
    // 16
    await load(); await who('guest'); await go('#article/kb-002'); const h16 = await p.evaluate(() => document.querySelector('#m a.b[href^="#discuss/"]').getAttribute('href')); await who('member'); await go(h16); await p.waitForTimeout(80);
    await p.evaluate(() => { S0.threads['00000000-0000-4000-8000-000000000002'].scope = 'private'; }); await who('member'); await go('#thread/00000000-0000-4000-8000-000000000002'); t = await txt();
    rec(T('F01-16'), /Nội dung không khả dụng/.test(t) && !/T_MEMBER_ONLY_2|R_MEMBER_ONLY_2/.test(t), 'đăng nhập xong mà chủ đề đã Chỉ mình tôi -> chặn, không lộ (thành viên khác)');
    rec(T('no-script-error'), errs.length === 0, 'không lỗi script');
    await p.close();
  }
  await b.close(); fs.writeFileSync(path.resolve(__dirname, '../screens/f01-testdata-ket-qua.json'), JSON.stringify(out, null, 1));
  const bad = out.filter((x) => !x.ok).length; console.log(bad ? 'CÓ LỖI ' + bad : 'TẤT CẢ ĐẠT'); process.exit(bad ? 1 : 0);
})();
