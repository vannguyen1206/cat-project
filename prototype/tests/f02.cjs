// Kiểm BẢN MẪU F-02 bản 3 (giao diện giả lập, dữ liệu giả). Không phải máy chủ: không chứng minh phần mềm thật đạt.
// Mã ca: F02-<số điều kiện><chữ>, ví dụ F02-9b kiểm điều kiện #9 của đặc tả. Mức: GD = qua giao diện, HAM = gọi hàm giả trong trang.
// Chạy: NODE_PATH=$(npm root -g) node f02.cjs   (Chrome: CHROME_PATH hoặc /usr/bin/google-chrome)
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const URL = process.env.F02_URL || 'file://' + path.resolve(__dirname, '../f02.html'); const SHOT = process.env.F02_OUT || path.resolve(__dirname, '../screens');
const TH = (n) => '00000000-0000-4000-8000-00000000000' + n;
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const out = []; let FR = '';
  const rec = (id, ok, level, note) => { out.push({ id, frame: FR, ok: !!ok, level, note }); console.log((ok ? 'PASS ' : 'FAIL ') + id + ' [' + FR + '] (' + level + ') ' + note); };
  for (const [name, vp] of [['phone', { width: 390, height: 844 }], ['desk', { width: 1280, height: 800 }]]) {
    FR = name; let ctx = await b.newContext({ viewport: vp }); const errs = [];
    const seed = () => { S.accounts['minh@example.test'] = { pw: 'Mat-khau-mau-2', name: 'Minh', status: 'active', policy: '2026-12' }; S.accounts['lan@example.test'] = { pw: 'Mat-khau-mau-1', name: 'Lan', status: 'active', policy: '2026-12' }; S.accounts['khoa@example.test'] = { pw: 'Mat-khau-mau-3', name: 'Khoa', status: 'locked', policy: '2026-12' };
      S.grants['lan@example.test'] = [{ id: 'bk-001', label: 'Buổi 2026-12-22 với Chuyên gia mẫu A', state: 'active' }]; S.posts['lan@example.test'] = [{ id: 'p1', title: 'Câu hỏi về Mặt Trăng', scope: 'internet' }]; save(); };
    const mk = async (c) => { if (!c) { await ctx.close(); ctx = await b.newContext({ viewport: vp }); } const p = await (c || ctx).newPage(); p.on('pageerror', (e) => errs.push(e.message)); await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.goto(URL); await p.evaluate(seed); return p; };
    const go = async (p, h) => { await p.evaluate((x) => { if (location.hash === x) render(); else location.hash = x; }, h); await p.waitForTimeout(70); };
    const txt = (p) => p.evaluate(() => document.querySelector('#m').innerText); const hash = (p) => p.evaluate(() => location.hash);
    const login = async (p, em, pw) => { try { await p.waitForSelector('#em', { timeout: 5000 }); } catch (e) { console.log('LOGINFAIL', await p.evaluate(() => location.hash + ' | ' + document.querySelector('#m').innerText.slice(0, 200))); throw e; } await p.fill('#em', em); await p.fill('#pw', pw); await p.click('#dologin'); await p.waitForTimeout(90); };
    const cnt = (p) => p.evaluate(() => ({ ai: S.sentAI.length, notes: S.notes.length, rep: S.replies.length, help: S.helpful.length, bk: S.bookings.length, q: S.quota }));
    const zero = (c) => c.ai === 0 && c.notes === 0 && c.rep === 0 && c.help === 0 && c.bk === 0 && c.q === 10;
    const regUI = async (p, em, nm) => { await go(p, '#register'); await p.fill('#r-em', em); await p.fill('#r-name', nm || 'Thử'); await p.check('#r-age'); await p.check('#r-pol'); await p.click('#dreg'); await p.waitForTimeout(70); return p.locator('#checkmail').innerText().catch(() => ''); };
    const GROUPS_OK = (x) => ['Ngày giờ sinh', 'Họ tên khai sinh', 'Lá số', 'Ghi chú', 'Lịch sử trao đổi AI', 'Tâm sự'].every((g) => x.includes(g));
    let p, t;

    // ===== #1, #5: đăng ký, xác nhận, đặt mật khẩu, đăng nhập, về đích (qua giao diện)
    p = await mk(); await go(p, '#article/kb-002'); await p.click('#btn-discuss'); await p.waitForTimeout(90);
    rec('F02-1a', (await p.locator('#s27').count()) === 1 && /không tự gửi/.test(await txt(p)), 'GD', 'khách bấm nút chủ đề Thành viên -> S-27 có dòng "không tự gửi"');
    await p.click('#toreg'); await p.waitForTimeout(60);
    rec('F02-1b', (await p.locator('#r-age').isChecked()) === false && (await p.locator('#r-pol').isChecked()) === false && (await p.locator('#r-pw').count()) === 0, 'GD', 'hai ô 18 tuổi và chính sách không đánh dấu sẵn; form đăng ký không có ô mật khẩu');
    await p.fill('#r-em', 'moi@example.test'); await p.fill('#r-name', 'Mới'); await p.check('#r-age'); await p.check('#r-pol'); await p.click('#dreg'); await p.waitForTimeout(70);
    let st = await p.evaluate(() => ({ a: S.accounts['moi@example.test'], n: S.mails.filter((m) => m.to === 'moi@example.test').length, tx: document.querySelector('#m').innerText }));
    rec('F02-1c', st.a && st.a.status === 'unconfirmed' && st.n === 1 && /Kiểm tra email/.test(st.tx), 'GD', 'tạo tài khoản chưa xác nhận, 1 thư xác nhận, màn "Kiểm tra email"');
    await go(p, '#login'); await login(p, 'moi@example.test', 'bat-ky-mat-khau-1'); const e1 = await p.locator('#lerr').innerText();
    rec('F02-1d', /chưa đúng/.test(e1) && (await p.evaluate(() => !getSess())), 'GD', 'chưa xác nhận: không đăng nhập được, cùng thông báo chung với sai mật khẩu');
    const tk = await p.evaluate(() => S.mails.find((m) => m.kind === 'confirm' && m.to === 'moi@example.test').tk); await go(p, '#confirm/' + tk);
    await p.fill('#cp', 'ngan'); await p.click('#docp'); const weak = await p.locator('#cpmsg').innerText(); const stillOk = await p.evaluate((k) => tkOk(k, 'confirm') && S.accounts['moi@example.test'].status === 'unconfirmed', tk);
    rec('F02-5a', /10 ký tự/.test(weak) && stillOk, 'GD', 'mật khẩu 4 ký tự khi xác nhận: không kích hoạt, liên kết vẫn dùng được');
    await p.fill('#cp', 'moi@example.test'); await p.click('#docp'); rec('F02-5b', (await p.evaluate(() => S.accounts['moi@example.test'].status)) === 'unconfirmed', 'GD', 'mật khẩu trùng email: bị chặn');
    await p.fill('#cp', 'Mat-khau-mau-9'); await p.click('#docp'); const cons = await p.locator('#cpmsg').innerText(); rec('F02-5e', /18 tuổi/.test(cons) && (await p.evaluate(() => S.accounts['moi@example.test'].status)) === 'unconfirmed', 'GD', 'không tự khai 18 tuổi và đồng ý chính sách lại ở bước xác nhận: không kích hoạt (người đăng ký hộ không thay được chủ email)'); await p.check('#c-age'); await p.check('#c-pol'); await p.click('#docp'); await p.waitForTimeout(60); rec('F02-5f', await p.evaluate(() => { const a = S.accounts['moi@example.test']; return a.declaredBy === 'owner' && a.age18At === a.confirmedAt && a.policyAt === a.confirmedAt; }), 'HAM', 'lời khai 18 tuổi và chính sách được ghi lúc chủ email xác nhận, không phải lúc đăng ký');
    rec('F02-5c', /Email đã được xác nhận/.test(await txt(p)) && (await p.evaluate(() => { const a = S.accounts['moi@example.test']; return a.status === 'active' && a.policy === '2026-12' && a.age18 === true && !!a.confirmedAt && !getSess(); })), 'GD', 'đặt mật khẩu hợp lệ: hoạt động, ghi ngày xác nhận, chính sách 2026-12, 18 tuổi; KHÔNG tự đăng nhập');
    await p.click('#goin'); await login(p, 'moi@example.test', 'Mat-khau-mau-9'); t = await txt(p); const c1 = await cnt(p);
    rec('F02-1e', (await hash(p)) === '#thread/' + TH(2) && /R_MEMBERS_T2/.test(t) && zero(c1), 'GD', 'đăng ký, xác nhận, đăng nhập: về đúng chủ đề 2, không tự làm gì, lượt AI 10');
    await p.screenshot({ path: SHOT + '/f02-' + name + '-chu-de.png' });
    rec('F02-5d', !(await p.evaluate((k) => tkOk(k, 'confirm'), tk)), 'HAM', 'liên kết xác nhận dùng một lần');

    // ===== #2, #3: kiểm tra đăng ký
    p = await mk(); const rv = await p.evaluate(() => { const base = { email: 'a@example.test', name: 'An', age: true, policy: true }; const k = (o) => Object.keys(validate(Object.assign({}, base, o))).join(',');
      return { ok: k({}), name1: k({ name: 'A' }), name2: k({ name: 'An' }), name40: k({ name: 'x'.repeat(40) }), name41: k({ name: 'x'.repeat(41) }), mail: k({ email: 'lan@' }), age: k({ age: false }), pol: k({ policy: false }) }; });
    rec('F02-2a', rv.ok === '' && rv.name2 === '' && rv.name40 === '' && rv.name1 === 'name' && rv.name41 === 'name' && rv.mail === 'email' && rv.age === 'age' && rv.pol === 'policy', 'HAM', 'biên tên 1/2/40/41; email sai; thiếu 18+; thiếu chính sách');
    await go(p, '#register'); await p.fill('#r-em', 'lan2@'); await p.fill('#r-name', ''); await p.click('#dreg'); await p.waitForTimeout(60);
    const keys = await p.$$eval('[data-err]', (e) => e.map((x) => x.dataset.err)); const n0 = await p.evaluate(() => Object.keys(S.accounts).length + S.mails.length);
    rec('F02-2b', ['email', 'name', 'age', 'policy'].every((k) => keys.includes(k)) && (await p.inputValue('#r-em')) === 'lan2@' && n0 === 3, 'GD', 'báo đúng 4 trường, giữ email, không tạo tài khoản, không gửi thư');
    await p.screenshot({ path: SHOT + '/f02-' + name + '-dang-ky-loi.png', fullPage: true });
    await p.fill('#r-em', 'tre@example.test'); await p.fill('#r-name', 'Bé'); await p.check('#r-pol'); await p.click('#dreg'); await p.waitForTimeout(60); t = await txt(p);
    rec('F02-3a', /từ 18 tuổi trở lên/.test(t) && /chưa xác minh/.test(t) && (await p.evaluate(() => !S.accounts['tre@example.test'] && S.mails.length === 0)), 'GD', 'không đánh dấu 18 tuổi: chặn, không lưu bản ghi, nói rõ là tự khai');

    // ===== #4: email đã có
    p = await mk(); const nA = await regUI(p, 'chua-co@example.test'); await p.evaluate(() => P.adv(61000)); const nB = await regUI(p, 'lan@example.test'); await p.evaluate(() => P.adv(61000)); const nC = await regUI(p, 'chua-co@example.test', 'Tên khác');
    const k4 = await p.evaluate(() => ({ n: Object.keys(S.accounts).length, kinds: S.mails.map((m) => m.kind + ':' + m.to), nm: S.accounts['chua-co@example.test'].name }));
    rec('F02-4a', nA === nB && nB === nC && /Nếu email này dùng được/.test(nA), 'GD', 'ba màn (email mới, đã xác nhận, chưa xác nhận đăng ký lại) giống hệt nhau');
    rec('F02-4b', k4.n === 4 && k4.kinds.includes('exists:lan@example.test') && k4.nm === 'Thử' && k4.kinds.filter((x) => x === 'confirm:chua-co@example.test').length === 2, 'HAM', 'email đã xác nhận: không tài khoản thứ hai, thư "đã có tài khoản"; email chưa xác nhận: dữ liệu chờ giữ nguyên, tên không đổi, thư xác nhận mới');
    rec('F02-4c', await p.evaluate(() => { const ts = S.mails.filter((m) => m.kind === 'confirm' && m.to === 'chua-co@example.test'); return !tkOk(ts[0].tk, 'confirm') && tkOk(ts[1].tk, 'confirm'); }), 'HAM', 'liên kết xác nhận cũ vô hiệu khi có liên kết mới');
    rec('F02-4d', await p.evaluate(() => { const a = S.accounts['chua-co@example.test']; const ts = S.mails.filter((m) => m.kind === 'confirm'); const k = ts[ts.length - 1].tk; return confirmWith(k, 'Mat-khau-cua-toi', true, true, 'Chủ thật') === 'ok' && a.pw === 'Mat-khau-cua-toi'; }), 'HAM', 'mật khẩu do người bấm liên kết đặt ở bước xác nhận (kẻ đăng ký trước không đặt được mật khẩu)');

    // ===== #6, #7: hạn liên kết, gửi lại
    p = await mk(); const R = (em) => p.evaluate((em) => { register({ email: em, name: 'Thử', age: true, policy: true }); return S.mails.filter((m) => m.to === em).pop().tk; }, em);
    let k1 = await R('h1@example.test'); await p.evaluate(() => P.adv(DAY - 60000)); const ok1 = await p.evaluate((k) => tkOk(k, 'confirm'), k1);
    let k2 = await R('h2@example.test'); await p.evaluate(() => P.adv(DAY + 60000)); const ok2 = await p.evaluate((k) => tkOk(k, 'confirm'), k2); const ok4 = await p.evaluate(() => tkOk('tkkhongco', 'confirm'));
    rec('F02-6a', ok1 === true && ok2 === false && ok4 === false, 'HAM', 'liên kết xác nhận: 23g59 dùng được; 24g01 hết hạn; mã sai bị từ chối');
    await go(p, '#confirm/' + k2); rec('F02-6b', (await p.locator('#badlink').count()) === 1 && (await p.locator('#em2').count()) === 1, 'GD', 'liên kết hết hạn: "Liên kết không dùng được" kèm ô nhận liên kết mới');
    p = await mk(); await regUI(p, 'g1@example.test'); const seq = await p.evaluate(() => { const o = []; o.push(resend('g1@example.test')); for (let i = 0; i < 4; i++) { P.adv(61000); o.push(resend('g1@example.test')); } P.adv(61000); o.push(resend('g1@example.test')); return { o, mails: S.mails.filter((m) => m.to === 'g1@example.test' && m.kind === 'confirm').length }; });
    rec('F02-7a', seq.o[0] === 'wait' && seq.o.slice(1, 5).every((x) => x === 'ok') && seq.o[5] === 'day' && seq.mails === 5, 'HAM', 'gửi lại: trong 60 giây bị từ chối; tối đa 5 thư trong 24 giờ trượt (thư đăng ký đầu tính 1); lần thứ 6 bị từ chối: ' + seq.o.join(','));
    const rep = await p.evaluate(() => { const em = 'g2@example.test'; for (let i = 0; i < 8; i++) { register({ email: em, name: 'Thử', age: true, policy: true }); P.adv(61000); } return S.mails.filter((m) => m.to === em && m.kind === 'confirm').length; });
    rec('F02-7b', rep === 5, 'HAM', 'đăng ký lặp cùng email 8 lần: chỉ 5 thư xác nhận trong 24 giờ');
    const fg = await p.evaluate(() => { const em = 'lan@example.test'; for (let i = 0; i < 8; i++) { doForgotFn(em); P.adv(61000); } return S.mails.filter((m) => m.to === em && m.kind === 'reset').length; });
    rec('F02-7c', fg === 5, 'HAM', 'quên mật khẩu 8 lần: chỉ 5 thư đặt lại trong 24 giờ');
    await p.evaluate(() => P.adv(25 * H)); rec('F02-7d', (await p.evaluate(() => canSend('g1@example.test'))) === 'ok', 'HAM', 'sau 24 giờ giới hạn gửi lại được giải phóng');

    // ===== #8, #9: đăng nhập
    p = await mk(); const L = []; for (const [em, pw] of [['minh@example.test', 'sai-mat-khau-1'], ['khong-co@example.test', 'Mat-khau-mau-2'], ['khoa@example.test', 'Mat-khau-mau-3']]) { await go(p, '#login'); await login(p, em, pw); L.push(await p.locator('#lerr').innerText()); }
    await p.evaluate(() => { S.accounts['cho@example.test'] = { name: 'Chờ', status: 'unconfirmed', pw: null, created: S.now }; S.accounts['xoa@example.test'] = { name: 'Xóa', status: 'deleted', pw: 'Mat-khau-mau-4' }; }); for (const [em, pw] of [['cho@example.test', 'x'], ['xoa@example.test', 'Mat-khau-mau-4']]) { await go(p, '#login'); await login(p, em, pw); L.push(await p.locator('#lerr').innerText()); }
    rec('F02-8a', L.every((x) => x === L[0]) && /chưa đúng/.test(L[0]), 'GD', 'sai mật khẩu, email lạ, khóa, chưa xác nhận, đã xóa: cùng một thông báo');
    await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-8b', (await hash(p)) === '#explore' && (await p.evaluate(() => !!getSess())), 'GD', 'đăng nhập đúng không có đích -> Khám phá, có phiên');
    p = await mk(); const f9 = await p.evaluate(() => { const r = []; for (let i = 0; i < 5; i++) r.push(login('minh@example.test', 'sai').err); r.push(login('minh@example.test', 'Mat-khau-mau-2').err); return r; });
    const g9 = await p.evaluate(() => { for (let i = 0; i < 5; i++) login('ghost@example.test', 'x'); return login('ghost@example.test', 'x').err; }); const g9b = await p.evaluate(() => { for (let i = 0; i < 5; i++) login('lan@example.test', 'x'); return login('lan@example.test', 'x').err; });
    rec('F02-9a', f9.slice(0, 5).every((x) => /chưa đúng/.test(x)) && /chờ 15 phút/.test(f9[5]) && g9 === g9b, 'HAM', 'sai 5 lần: lần 6 bị chờ kể cả đúng mật khẩu; thông báo chờ giống nhau cho email có và không có tài khoản');
    rec('F02-9b', await p.evaluate(() => S.mails.filter((m) => m.kind === 'lockwarn' && m.to === 'minh@example.test').length === 1 && !S.mails.some((m) => m.to === 'ghost@example.test')), 'HAM', 'chủ tài khoản nhận 1 thư cảnh báo; email không có tài khoản không nhận thư');
    await p.evaluate(() => { doForgotFn('minh@example.test'); }); const rtk = await p.evaluate(() => S.mails.filter((m) => m.kind === 'reset').pop().tk); await go(p, '#reset/' + rtk); await p.fill('#np', 'Mat-khau-moi-77'); await p.click('#doreset'); await p.waitForTimeout(60);
    await login(p, 'minh@example.test', 'Mat-khau-moi-77'); rec('F02-9c', await p.evaluate(() => !!getSess()), 'GD', 'bị chờ vẫn vào được sau khi đặt lại mật khẩu bằng liên kết email (không bị khóa vô hạn)');
    p = await mk(); await p.evaluate(() => { for (let i = 0; i < 5; i++) login('minh@example.test', 'sai'); P.adv(15 * MIN + 1000); }); rec('F02-9d', (await p.evaluate(() => login('minh@example.test', 'Mat-khau-mau-2').ok)) === true, 'HAM', 'sau 15 phút đăng nhập đúng được');

    // ===== #10: đăng xuất
    p = await mk(); await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); await go(p, '#privacy'); await p.click('#btnlogout'); await p.waitForTimeout(60);
    rec('F02-10a', (await p.evaluate(() => !getSess() && S.draft === null && S.intent === null)) && (await hash(p)) === '#explore', 'GD', 'đăng xuất: hết phiên, xóa chữ và đích chờ, về Khám phá');
    await go(p, '#privacy'); rec('F02-10b', (await p.locator('[data-p]').count()) === 0 && (await p.locator('#s27').count()) === 1, 'GD', 'mở lại trang riêng sau đăng xuất: không có nội dung riêng (nút Quay lại thật và Cache-Control: [S], chưa kiểm)');

    // ===== #11: quên mật khẩu
    p = await mk(); await p.evaluate(() => { S.accounts['cho2@example.test'] = { name: 'Chờ', status: 'unconfirmed', pw: null, created: S.now }; });
    const F = []; for (const em of ['minh@example.test', 'khong-co@example.test', 'cho2@example.test']) { await go(p, '#forgot'); await p.fill('#fe', em); await p.click('#dof'); F.push(await p.locator('#fmsg').innerText()); }
    rec('F02-11a', F.every((x) => x === F[0]) && /Nếu email có tài khoản/.test(F[0]), 'GD', 'quên mật khẩu: cùng phản hồi cho email có, không có, chưa xác nhận');
    const kinds = await p.evaluate(() => S.mails.map((m) => m.kind + ':' + m.to)); rec('F02-11b', kinds.includes('reset:minh@example.test') && kinds.includes('confirm:cho2@example.test') && !kinds.some((x) => /khong-co/.test(x)), 'HAM', 'tài khoản hoạt động nhận thư đặt lại; chưa xác nhận nhận thư xác nhận; email lạ không nhận thư');
    const rt = await p.evaluate(() => S.mails.find((m) => m.kind === 'reset').tk); await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); const had = await p.evaluate(() => !!getSess());
    await go(p, '#reset/' + rt); await p.fill('#np', 'ngan'); await p.click('#doreset'); const weak2 = await p.locator('#rsmsg').innerText(); await p.fill('#np', 'Mat-khau-moi-1'); await p.click('#doreset'); await p.waitForTimeout(60);
    rec('F02-11c', had && /10 ký tự/.test(weak2) && (await p.evaluate(() => !getSess() && S.accounts['minh@example.test'].pw === 'Mat-khau-moi-1' && S.mails.some((m) => m.kind === 'pwchanged' && m.to === 'minh@example.test'))) && (await hash(p)) === '#login', 'GD', 'đặt mật khẩu mới: chặn ngắn; xong thì phiên của tài khoản kết thúc, có thư "mật khẩu đã đổi", phải đăng nhập lại');
    await go(p, '#reset/' + rt); rec('F02-11d', (await p.locator('#badlink').count()) === 1, 'GD', 'liên kết đã dùng: không dùng được');
    await p.evaluate(() => { P.adv(61000); doForgotFn('lan@example.test'); }); const o1 = await p.evaluate(() => S.mails.filter((m) => m.kind === 'reset' && m.to === 'lan@example.test').pop().tk); await p.evaluate(() => { P.adv(61000); doForgotFn('lan@example.test'); });
    rec('F02-11e', await p.evaluate((x) => !tkOk(x, 'reset'), o1), 'HAM', 'yêu cầu mới vô hiệu yêu cầu cũ');
    const o2 = await p.evaluate(() => S.mails.filter((m) => m.kind === 'reset' && m.to === 'lan@example.test').pop().tk); await p.evaluate(() => P.adv(61 * MIN)); rec('F02-11f', await p.evaluate((x) => !tkOk(x, 'reset'), o2), 'HAM', 'liên kết đặt lại quá 60 phút hết hạn');

    // ===== #12: hủy giữa chừng
    p = await mk(); await go(p, '#forgot'); await p.fill('#fe', 'lan@example.test'); await p.click('#dof'); await go(p, '#login'); await login(p, 'lan@example.test', 'Mat-khau-mau-1'); rec('F02-12a', await p.evaluate(() => !!getSess()), 'GD', 'bỏ giữa chừng quên mật khẩu: mật khẩu cũ vẫn dùng được');
    p = await mk(); await go(p, '#register'); await p.fill('#r-em', 'huy@example.test'); await go(p, '#explore'); rec('F02-12b', (await p.evaluate(() => Object.keys(S.accounts).length + S.mails.length)) === 3, 'GD', 'hủy ở S-02 trước khi gửi: không tạo bản ghi, không gửi thư');
    await regUI(p, 'huy@example.test'); await go(p, '#explore'); await p.evaluate(() => P.adv(61000)); await regUI(p, 'huy@example.test'); rec('F02-12c', (await p.evaluate(() => Object.keys(S.accounts).filter((e) => e === 'huy@example.test').length)) === 1, 'GD', 'bỏ ở bước xác nhận rồi đăng ký lại: vẫn một tài khoản chờ');

    // ===== #13, #14: khách đọc, cổng
    p = await mk(); await go(p, '#thread/' + TH(1)); const g1 = await p.evaluate(() => ({ t: document.querySelector('#m').innerText, c: document.querySelector('#count').innerText }));
    rec('F02-13a', g1.c === '1 phản hồi' && /R_INTERNET/.test(g1.t) && !/R_MEMBERS_ONLY/.test(g1.t), 'GD', 'khách mở chủ đề Internet: số phản hồi = 1, không có chữ phản hồi Thành viên (bản mẫu giả; thật: F-03)');
    await go(p, '#thread/' + TH(2)); const g2 = await txt(p); rec('F02-13b', /Đăng nhập để xem chủ đề/.test(g2) && !/Số chủ đạo trong quan hệ|R_MEMBERS_T2/.test(g2), 'GD', 'khách mở thẳng chủ đề Thành viên: chỉ lời mời đăng nhập, không tiêu đề');
    await go(p, '#thread/' + TH(3)); const g3 = await txt(p); rec('F02-13c', /không khả dụng/.test(g3) && !/Nhật ký riêng/.test(g3), 'GD', 'khách mở chủ đề Chỉ mình tôi: S-28, không tiêu đề');
    await go(p, '#thread/' + TH(9)); const gx = await txt(p); rec('F02-13d', /không khả dụng/.test(gx) && gx === g3, 'GD', 'mã chủ đề không tồn tại ra cùng S-28 như Chỉ mình tôi (khách không phân biệt được)');
    await go(p, '#community'); t = await txt(p); rec('F02-13e', /Mặt Trăng ở Song Ngư[\s\S]*1 phản hồi/.test(t) && !/Số chủ đạo trong quan hệ|Nhật ký riêng|Bài cũ/.test(t), 'GD', 'danh sách Cộng đồng cho khách: chỉ Internet, số đếm 1');
    await go(p, '#expert/ex-001'); const ex = await p.evaluate(() => document.body.innerText); rec('F02-13f', /Tư vấn 60 phút/.test(ex) && !/secret-a@example\.test/.test(ex), 'GD', 'hồ sơ chuyên gia cho khách: có gói; không email riêng (bản mẫu chỉ có trường này; thật: F-10)');
    await go(p, '#expert/ex-002'); const ex2 = await txt(p); await go(p, '#article/kb-999'); const nf1 = await txt(p); await go(p, '#experts'); const lst = await txt(p);
    rec('F02-14a', ex2 === nf1 && /Không tìm thấy/.test(ex2) && !/mẫu B/.test(lst), 'GD', 'chuyên gia tạm ngưng: không trong danh sách, đường dẫn cũ ra cùng trang "Không tìm thấy" như mã không có (cùng hàm dựng trang: bằng chứng yếu, thật: F-10)');
    await go(p, '#thread/' + TH(2)); await p.screenshot({ path: SHOT + '/f02-' + name + '-khach-chu-de-thanh-vien.png' });

    // ===== #15: các hành động -> đích, không tự làm
    const cases = [['ai', '#article/kb-001', '#btn-ai', '#article/kb-001'], ['discuss', '#article/kb-002', '#btn-discuss', '#thread/' + TH(2)], ['reply', '#thread/' + TH(1), '#btn-reply', '#thread/' + TH(1)], ['helpful', '#thread/' + TH(1), '[data-r=r1] [data-act=helpful]', '#thread/' + TH(1)], ['note', '#thread/' + TH(1), '[data-r=r1] [data-act=note]', '#thread/' + TH(1)], ['book', '#expert/ex-001', '[data-pk=pk-001] button', '#expert/ex-001/pk-001'], ['newpost', '#community', '#btn-newpost', '#newpost']];
    for (const [k, from, btn, to] of cases) { p = await mk(); await go(p, from); await p.click(btn); await p.waitForTimeout(90); const seen = (await p.locator('#s27').count()) === 1; await login(p, 'minh@example.test', 'Mat-khau-mau-2'); const c = await cnt(p);
      rec('F02-15-' + k, seen && (await hash(p)) === to && zero(c), 'GD', 'nút "' + k + '" -> S-27 -> về ' + to + '; không gửi AI, không lưu, không đăng, không hữu ích, không đặt lịch, lượt AI 10'); }
    for (const tab of ['#profile', '#ask']) { p = await mk(); await go(p, tab); const seen = (await p.locator('#s27').count()) === 1; await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-15-tab' + tab.slice(1), seen && (await hash(p)) === tab && zero(await cnt(p)), 'GD', 'tab ' + tab + ' bấm lúc là khách -> đăng nhập -> về đúng tab'); }
    for (const [lab, h] of [['thread-members', '#thread/' + TH(2)], ['privacy', '#privacy'], ['compose', '#compose']]) { p = await mk(); await go(p, h); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-15-truc-tiep-' + lab, (await hash(p)) === h && zero(await cnt(p)), 'GD', 'khách mở thẳng ' + lab + ' rồi đăng nhập -> về đúng trang đó'); }

    // ===== #16: `next` và đích không hợp lệ
    for (const bad of ['https://evil.example', '//evil.example', 'javascript:alert(1)', '/thread/../admin', '/\\evil.example', '%2F%2Fevil.example', '///evil.example', 'https:evil.example', '#thread/ABC', '#article/kb-1', '#expert/ex-1/pk-1']) {
      p = await mk(); await go(p, '#login?next=' + encodeURIComponent(bad)); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-16a-' + bad.slice(0, 16), (await hash(p)) === '#explore' && !/evil/.test(p.url()), 'GD', 'next=' + bad + ' bị bỏ qua -> Khám phá');
    }
    p = await mk(); await go(p, '#article/kb-001'); await p.click('#btn-ai'); await p.waitForTimeout(80); await p.evaluate(() => { location.hash = '#login?next=' + encodeURIComponent('https://evil.example'); }); await p.waitForTimeout(80); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-16b', (await hash(p)) === '#article/kb-001', 'GD', 'có đích hệ thống cấp + next độc hại: đích hệ thống cấp thắng, next bị bỏ (đích mặc định F-01 #3 = chính bài)');
    p = await mk(); await go(p, '#article/kb-002'); await p.click('#btnlogin'); await p.waitForTimeout(80); await p.evaluate(() => { location.hash = '#login?next=' + encodeURIComponent('https://evil.example'); }); await p.waitForTimeout(80); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-16d', (await hash(p)) === '#article/kb-002', 'GD', 'mở đăng nhập từ trang bài (F-01 #3) kèm next độc hại: next bị bỏ, đích mặc định = chính bài đang xem');
    rec('F02-16c', await p.evaluate(() => ['#article/kb-001', '#article/kb-123', '#thread/' + U(1), '#expert/ex-001', '#expert/ex-001/pk-002', '#privacy'].every((x) => safeNext(x) === x) && ['#article/kb-1', '#article/kb-001x', '#thread/t1', '#expert/ex-1', '#expert/ex-001/pk-1', '#admin', 'https://x', null, ''].every((x) => safeNext(x) === null)), 'HAM', 'định dạng mã đích: kb-+≥3 số; UUID; ex-+≥3 số; pk-+≥3 số; sai định dạng bị bỏ');

    // ===== #17, #18: đổi quyền hoặc đích giữa chừng
    const during = async (mut, code) => { const q = await mk(); await go(q, '#article/' + code); await q.click('#btn-discuss'); await q.waitForTimeout(90); if (mut) await q.evaluate(mut); await login(q, 'minh@example.test', 'Mat-khau-mau-2'); return q; };
    p = await during(null, 'kb-002'); t = await txt(p); rec('F02-17a', (await hash(p)) === '#thread/' + TH(2) && /R_MEMBERS_T2/.test(t), 'GD', 'F01-04: chủ đề Thành viên chưa đổi -> đăng nhập xong vào đúng chủ đề');
    p = await during(() => { S.threads[U(2)].scope = 'private'; }, 'kb-002'); t = await txt(p); rec('F02-17b', /không khả dụng/.test(t) && (await p.locator('#s27').count()) === 0 && !/Số chủ đạo trong quan hệ|R_MEMBERS_T2/.test(t), 'GD', 'Thành viên -> Chỉ mình tôi trong lúc đăng nhập: S-28, không mời đăng nhập lần nữa, không lộ');
    p = await during(() => { S.threads[U(2)].scope = 'internet'; }, 'kb-002'); t = await txt(p); rec('F02-17c', /không khả dụng/.test(t) && !/R_MEMBERS_T2/.test(t), 'GD', 'Thành viên -> Internet (mở rộng) trong lúc đăng nhập: cũng S-28 (phạm vi khác lúc dựng trang)');
    p = await mk(); await go(p, '#article/kb-001'); const hI = await p.getAttribute('#btn-discuss', 'href'); await p.evaluate(() => { S.threads[U(1)].scope = 'members'; }); await go(p, hI); t = await txt(p);
    rec('F02-17d', /không khả dụng/.test(t) && !/Mặt Trăng ở Song Ngư|R_INTERNET|R_MEMBERS_ONLY/.test(t), 'GD', 'F01-05: Internet -> Thành viên sau khi dựng trang: nút cũ của khách -> S-28, không mở, không lộ');
    p = await mk(); await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); await go(p, '#article/kb-002'); const hM = await p.getAttribute('#btn-discuss', 'href'); await p.evaluate(() => { S.threads[U(2)].scope = 'private'; }); await go(p, hM); rec('F02-17e', /không khả dụng/.test(await txt(p)), 'GD', 'thành viên bấm nút cũ sau khi chủ đề thành Chỉ mình tôi: S-28 (cùng kết quả như khách)');
    p = await mk(); await go(p, '#article/kb-001'); await p.click('#btn-ai'); await p.waitForTimeout(80); await p.evaluate(() => { S.articles['kb-001'].status = 'withdrawn'; }); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-18a', /Không tìm thấy/.test(await txt(p)), 'GD', 'bài rút trong lúc đăng nhập -> "Không tìm thấy" (404 chung)');
    p = await during(() => P.replace(), 'kb-002'); t = await txt(p); rec('F02-18b', /không khả dụng/.test(t) && !/Chủ đề thay thế/.test(t), 'GD', 'chủ đề bị thay bằng chủ đề khác -> S-28, không tự chuyển sang chủ đề mới');
    p = await mk(); await go(p, '#expert/ex-001'); await p.click('[data-pk=pk-001] button'); await p.waitForTimeout(80); await p.evaluate(() => P.suspend()); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-18c', /Không tìm thấy/.test(await txt(p)) && (await cnt(p)).bk === 0, 'GD', 'chuyên gia tạm ngưng trong lúc đăng nhập -> "Không tìm thấy", không lịch');
    p = await mk(); await go(p, '#expert/ex-001'); await p.click('[data-pk=pk-001] button'); await p.waitForTimeout(80); await p.evaluate(() => P.dropPkg()); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); const w4 = await txt(p); rec('F02-18d', /Tư vấn 30 phút/.test(w4) && !/Tư vấn 60 phút/.test(w4) && (await cnt(p)).bk === 0, 'GD', 'gói bị gỡ: trang chuyên gia không còn gói đó, không tạo lịch');

    // ===== #19: liên kết thảo luận sai, hết hạn, tham số thêm, lỗi tra cứu
    p = await mk(); await go(p, '#discuss/tkzzzzzzzz'); t = await txt(p); rec('F02-19a', /không khả dụng/.test(t) && (await p.locator('#s27').count()) === 0, 'GD', 'liên kết giả: S-28 ngay, không mời đăng nhập, không mở chủ đề');
    p = await mk(); await go(p, '#article/kb-002'); const hh = await p.getAttribute('#btn-discuss', 'href'); await go(p, hh + '?threadId=' + TH(3) + '&renderedScope=internet&scope=internet'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-19b', (await hash(p)) === '#thread/' + TH(2), 'GD', 'tham số tự thêm threadId/renderedScope/scope bị bỏ qua; vào đúng chủ đề 2, không phải chủ đề 3');
    p = await mk(); await go(p, '#article/kb-002'); const hh2 = await p.getAttribute('#btn-discuss', 'href'); await p.evaluate(() => P.adv(25 * H)); await go(p, hh2); rec('F02-19c', /không khả dụng/.test(await txt(p)), 'GD', 'liên kết quá 24 giờ: S-28');
    p = await mk(); await go(p, '#article/kb-002'); await p.click('#btn-discuss'); await p.waitForTimeout(80); await p.evaluate(() => P.lookup()); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); t = await txt(p);
    rec('F02-19d', /Không kiểm tra được lúc này/.test(t) && (await hash(p)).startsWith('#discuss/') && !/R_MEMBERS_T2|Số chủ đạo trong/.test(t), 'GD', 'tra cứu lỗi sau đăng nhập: không chuyển, báo thử lại, không đoán quyền');

    // ===== #20: đổi tài khoản
    const draft = async (who, pw) => { const q = await mk(); await go(q, '#login'); await login(q, who, pw); await go(q, '#compose'); await q.fill('#note', 'x'.repeat(300)); await q.evaluate(() => P.expire()); await q.click('#savenote'); await q.waitForTimeout(70); return q; };
    p = await draft('minh@example.test', 'Mat-khau-mau-2'); await login(p, 'lan@example.test', 'Mat-khau-mau-1'); const sw = await p.evaluate(() => ({ h: location.hash, d: S.draft, m: document.querySelector('#msg') && document.querySelector('#msg').innerText, tx: document.body.innerText }));
    rec('F02-20a', sw.h === '#explore' && sw.d === null && /tài khoản khác/.test(sw.m || '') && !/x{50}/.test(sw.tx), 'GD', 'đăng nhập bằng tài khoản khác: chữ bị xóa, về Khám phá kèm thông báo, không chuyển cho tài khoản mới');
    p = await mk(); await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); await p.evaluate(() => { grantG('chart'); }); await p.click('#btnlogout'); await go(p, '#login'); await login(p, 'lan@example.test', 'Mat-khau-mau-1'); await go(p, '#privacy');
    rec('F02-20b', (await p.locator('[data-st=ai-chart]').innerText()) === 'Chưa cho phép', 'GD', 'quyền AI của Minh không sang Lan');
    p = await mk(); await go(p, '#thread/' + TH(1)); await p.click('[data-r=r1] [data-act=note]'); await login(p, 'lan@example.test', 'Mat-khau-mau-1'); rec('F02-20c', (await hash(p)) === '#thread/' + TH(1) && (await cnt(p)).notes === 0, 'GD', 'đích chung (chủ đề) đi tiếp theo quyền của người đăng nhập; không tự lưu');

    // ===== #21: vòng đời đích
    p = await mk(); await go(p, '#article/kb-002'); await p.click('#btn-discuss'); await p.waitForTimeout(80); await p.click('#toreg'); await p.waitForTimeout(60); await p.fill('#r-em', 'tab@example.test'); await p.fill('#r-name', 'Tab'); await p.check('#r-age'); await p.check('#r-pol'); await p.click('#dreg'); await p.waitForTimeout(80);
    const p2 = await ctx.newPage(); p2.on('pageerror', (e) => errs.push(e.message)); await p2.goto(URL + '#inbox'); await p2.waitForSelector('[data-mail=confirm] a', { timeout: 10000 }); await p2.click('[data-mail=confirm] a'); await p2.waitForTimeout(80); await p2.fill('#cp', 'Mat-khau-the-moi'); await p2.check('#c-age'); await p2.check('#c-pol'); await p2.click('#docp'); await p2.waitForTimeout(60); await p2.click('#goin'); await login(p2, 'tab@example.test', 'Mat-khau-the-moi');
    rec('F02-21a', (await hash(p2)) === '#thread/' + TH(2) && /R_MEMBERS_T2/.test(await txt(p2)), 'GD', 'liên kết xác nhận mở ở THẺ MỚI cùng trình duyệt: đăng nhập xong vẫn về đúng chủ đề'); await p2.close();
    const ctx2 = await b.newContext({ viewport: vp }); const p3 = await mk(ctx2); await go(p3, '#login'); await login(p3, 'lan@example.test', 'Mat-khau-mau-1'); rec('F02-21b', (await hash(p3)) === '#explore', 'GD', 'trình duyệt khác (không có đích đã giữ): về Khám phá'); await ctx2.close();
    p = await mk(); await go(p, '#thread/' + TH(1)); await p.click('#btn-reply'); await p.waitForTimeout(80); await p.evaluate(() => P.adv(25 * H)); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-21c', (await hash(p)) === '#explore', 'GD', 'đích quá 24 giờ: về Khám phá, không báo lỗi');

    // ===== #22..#26: quyền theo mục đích
    p = await mk(); await go(p, '#login'); await login(p, 'lan@example.test', 'Mat-khau-mau-1'); await go(p, '#privacy'); t = await txt(p);
    const gtags = await p.$$eval('[data-st]', (e) => e.map((x) => x.innerText)); const ledgerEmpty = await p.evaluate(() => Object.keys(S.consent['lan@example.test'].ai).length === 0 && S.consent['lan@example.test'].cross.state === 'none');
    rec('F02-22a', gtags.length === 7 && gtags.every((x) => x === 'Chưa cho phép') && ledgerEmpty && !/kho tri thức/i.test(t) && /đồng ý Chính sách bản 2026-12/.test(t) && /không cho phép dùng dữ liệu/.test(t), 'GD', 'sau đăng ký: 6 nhóm AI và Đối chiếu đều "Chưa cho phép", sổ quyền rỗng, không "kho tri thức", chữ nói rõ chính sách không bật quyền');
    rec('F02-22b', (await p.locator('[data-p=expert]').count()) === 1 && (await p.locator('[data-p=community]').count()) === 1 && (await p.locator('[data-p=community] [data-st]').count()) === 0 && (await p.locator('[data-p=expert] [data-st]').count()) === 0, 'GD', 'S-24 có 4 phần; "Chia sẻ chuyên gia" và "Công khai" không mang nhãn "Chưa cho phép" chung (theo buổi, theo nội dung)');
    rec('F02-23a', ['Dữ liệu nào', 'Ai nhận', 'Dùng để làm gì', 'Trong bao lâu', 'Thu hồi thế nào', 'Thu hồi thì sao', 'Nếu từ chối', 'Văn bản'].every((x) => t.includes(x)) && /nhà cung cấp AI bên ngoài/i.test(t) && /sinh lại hoặc xóa/.test(t) && GROUPS_OK(t), 'GD', 'thẻ AI đủ 8 mục; nêu nhà cung cấp AI bên ngoài; hệ quả "sinh lại hoặc xóa"; đủ 6 nhóm dữ liệu');
    await p.click('[data-act=grant-ai-chart]'); await p.waitForTimeout(40); const tg = await p.$$eval('[data-st]', (e) => Object.fromEntries(e.map((x) => [x.dataset.st, x.innerText])));
    rec('F02-23b', tg['ai-chart'] === 'Đang cho phép' && tg['ai-birth'] === 'Chưa cho phép' && tg['ai-notes'] === 'Chưa cho phép' && tg.cross === 'Chưa cho phép', 'GD', 'cho phép nhóm "Lá số" không bật nhóm AI khác hay Đối chiếu');
    await p.screenshot({ path: SHOT + '/f02-' + name + '-quyen-rieng-tu.png', fullPage: true });
    rec('F02-34b', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'GD', 'S-24 không tràn ngang');
    await go(p, '#askai/kb-001'); await p.fill('#q', 'Mặt Trăng của tôi?'); await p.check('#chart'); await p.click('#send'); const r1 = await p.locator('#aires').innerText();
    await go(p, '#privacy'); await p.click('[data-act=revoke-ai-chart]'); await p.waitForTimeout(40); const tr = await p.locator('[data-st=ai-chart]').innerText();
    await go(p, '#askai/kb-001'); await p.fill('#q', 'Mặt Trăng của tôi?'); await p.check('#chart'); await p.click('#send'); const r2 = await p.locator('#aires').innerText();
    rec('F02-24a', /kèm lá số/.test(r1) && /không kèm lá số/.test(r2) && /thu hồi/.test(tr) && (await p.locator('#aiask').count()) === 1 && (await p.locator('#aino').count()) === 1, 'GD+HAM', 'thu hồi nhóm Lá số rồi gửi lại cùng nội dung: lá số không được gửi (hàm giả); hỏi lại quyền tại chỗ, có "không cho phép, tiếp tục không dùng dữ liệu" (T-20; cổng thật: F-06)');
    await go(p, '#privacy'); await p.click('[data-act=grant-ai-chart]'); await p.evaluate(() => P.newText()); await p.waitForTimeout(40); const tn = await p.locator('[data-st=ai-chart]').innerText(); const te = await p.locator('[data-st=cross]').innerText(); const blocked = await p.evaluate(() => sendAI('x', ['chart']).groups.length === 0);
    rec('F02-24b', tn === 'Cần đồng ý lại' && te === 'Chưa cho phép' && blocked, 'GD+HAM', 'văn bản AI đổi phiên bản -> "Cần đồng ý lại", nhóm không được gửi, mục khác không đổi');
    p = await mk(); await go(p, '#login'); await login(p, 'lan@example.test', 'Mat-khau-mau-1'); await go(p, '#privacy'); await p.click('[data-act=revoke-grant-bk-001]'); await p.waitForTimeout(50); await p.click('[data-act=narrow-p1]'); await p.waitForTimeout(50); const s1 = await p.locator('[data-scope=p1]').innerText(); await p.click('[data-act=narrow-p1]'); await p.waitForTimeout(50);
    rec('F02-25a', (await p.locator('[data-empty=expert]').count()) === 1 && s1 === 'Thành viên CAT' && (await p.locator('[data-empty=community]').count()) === 1 && (await p.evaluate(() => S.posts['lan@example.test'][0].scope)) === 'private' && /sao chép ngoài Internet không thu lại được/.test(await txt(p)), 'GD', 'thu hồi một buổi chia sẻ; thu hẹp bài Internet -> Thành viên -> Chỉ mình tôi; chữ nói rõ bản sao ngoài không thu lại được');
    p = await mk(); await go(p, '#login'); await login(p, 'lan@example.test', 'Mat-khau-mau-1'); await go(p, '#privacy'); const lg = await p.locator('[data-legacy-item]').innerText(); await go(p, '#community'); const cm = await txt(p); await go(p, '#thread/' + TH(5));
    rec('F02-26a', /Chỉ mình tôi/.test(lg) && !/Bài cũ trường public/.test(cm) && /không khả dụng/.test(await txt(p)), 'GD', 'nội dung cũ trường public: coi là Chỉ mình tôi, không hiện ở Cộng đồng, không mở được');

    // ===== #27, #28: hết phiên khi soạn; hai tab
    p = await draft('minh@example.test', 'Mat-khau-mau-2'); t = await txt(p); const ls = await p.evaluate(() => JSON.stringify(Object.assign({}, localStorage)));
    rec('F02-27a', /Phiên đã hết hạn/.test(t) && !/x{20}/.test(t) && (await cnt(p)).notes === 0 && (await p.evaluate(() => S.draft && S.draft.text.length === 300)) && !/x{50}/.test(ls), 'GD', 'hết phiên khi soạn 300 ký tự rồi Lưu: không lưu, S-27 "Phiên đã hết hạn", chữ KHÔNG hiện ở màn hết phiên, không nằm trong bộ nhớ trình duyệt');
    await p.screenshot({ path: SHOT + '/f02-' + name + '-het-phien.png' });
    await login(p, 'minh@example.test', 'Mat-khau-mau-2'); const rv1 = await p.evaluate(() => ({ h: location.hash, n: document.querySelector('#note').value.length, saved: S.notes.length })); rec('F02-27b', rv1.h === '#compose' && rv1.n === 300 && rv1.saved === 0, 'GD', 'đăng nhập lại cùng tài khoản: về chỗ soạn, đủ 300 ký tự, chưa lưu');
    p = await draft('minh@example.test', 'Mat-khau-mau-2'); const pn = await ctx.newPage(); await pn.goto(URL); await pn.waitForTimeout(80); rec('F02-27c', await pn.evaluate(() => S.draft === null && !/x{50}/.test(JSON.stringify(Object.assign({}, localStorage)))), 'GD', 'mở trang mới (như đóng tab rồi vào lại): không còn chữ, không có chữ trong bộ nhớ trình duyệt'); await pn.close();
    p = await mk(); await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); const q2 = await ctx.newPage(); q2.on('pageerror', (e) => errs.push(e.message)); await q2.goto(URL + '#compose'); await q2.waitForTimeout(80); const had2 = await q2.evaluate(() => !!document.querySelector('#note'));
    await p.click('#btnlogout'); await p.waitForTimeout(60); await q2.fill('#note', 'riêng tư'); await q2.click('#savenote'); await q2.waitForTimeout(80);
    rec('F02-28a', had2 && (await q2.evaluate(() => S.notes.length === 0 && location.hash === '#continue')), 'GD', 'đăng xuất ở tab 1: tab 2 bấm Lưu bị chặn bằng S-27, không lưu (phiên dùng chung qua localStorage của bản mẫu; thật: [S])'); await q2.close();

    // ===== #29, #30: phiên, tài khoản chờ
    p = await mk(); await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); await p.evaluate(() => P.adv(23 * H)); const a1 = await p.evaluate(() => !!me()); await p.evaluate(() => P.adv(25 * H)); const a2 = await p.evaluate(() => !!me());
    rec('F02-29a', a1 === true && a2 === false, 'HAM', 'phiên: 23 giờ không hoạt động còn; 25 giờ hết');
    p = await mk(); await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); const days = await p.evaluate(() => { const o = []; for (let i = 0; i < 8; i++) { P.adv(23 * H); o.push(!!me()); } return o; });
    rec('F02-29b', days.slice(0, 7).every(Boolean) && days[7] === false, 'HAM', 'dùng đều mỗi 23 giờ: còn tới 161 giờ, hết ở 184 giờ (tối đa 7 ngày = 168 giờ kể từ lúc đăng nhập)');
    p = await mk(); await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); const s0 = await p.evaluate(() => JSON.stringify(getSess())); await go(p, '#login'); rec('F02-29c', (await hash(p)) === '#explore' && (await p.evaluate(() => JSON.stringify(getSess()))) === s0, 'GD', 'mở đăng nhập khi đã có phiên: về Khám phá, không tạo phiên thứ hai');
    p = await mk(); await regUI(p, 'cho3@example.test'); await p.evaluate(() => P.adv(7 * DAY - 2 * MIN)); const e7 = await p.evaluate(() => !!S.accounts['cho3@example.test']); await p.evaluate(() => P.adv(4 * MIN)); const e8 = await p.evaluate(() => !!S.accounts['cho3@example.test']);
    rec('F02-30a', e7 === true && e8 === false, 'HAM', 'tài khoản chưa xác nhận: còn ở 6 ngày 23 giờ 58; mất sau 7 ngày kể từ lần đăng ký đầu tiên');
    p = await mk(); await regUI(p, 'cho4@example.test'); await p.evaluate(() => P.adv(6 * DAY)); await regUI(p, 'cho4@example.test'); await p.evaluate(() => P.adv(DAY + 2 * MIN)); rec('F02-30b', (await p.evaluate(() => !!S.accounts['cho4@example.test'])) === false, 'HAM', 'đăng ký lặp ở ngày 6 không kéo dài hạn: mất ở 7 ngày 2 phút kể từ lần đầu');
    p = await mk(); await go(p, '#register'); const rs = []; for (const em of ['minh@example.test', 'moi2@example.test', 'moi2@example.test']) { await regUI(p, em); rs.push(await p.locator('#checkmail').innerText().catch(() => '')); } rec('F02-7e', rs.every((x) => x === rs[0] && x.length > 5), 'GD', 'màn Kiểm tra email giống hệt cho email hoạt động, mới, và đăng ký lặp (bộ đếm thư dùng chung)');

    // ===== #31: lỗi mạng, lỗi gửi email
    p = await mk(); await p.evaluate(() => P.net()); await go(p, '#register'); await p.fill('#r-em', 'net@example.test'); await p.fill('#r-name', 'Mạng'); await p.check('#r-age'); await p.check('#r-pol'); await p.click('#dreg'); await p.waitForTimeout(60);
    rec('F02-31a', /Chưa gửi được/.test(await p.locator('#neterr').innerText()) && (await p.inputValue('#r-em')) === 'net@example.test' && (await p.evaluate(() => !S.accounts['net@example.test'])), 'GD', 'lỗi mạng khi đăng ký: báo thử lại, giữ email, không tạo tài khoản');
    await go(p, '#login'); await login(p, 'minh@example.test', 'Mat-khau-mau-2'); rec('F02-31b', /Chưa gửi được/.test(await p.locator('#lerr').innerText()) && (await p.evaluate(() => !getSess())), 'GD', 'lỗi mạng khi đăng nhập: báo thử lại, không vào');
    await go(p, '#forgot'); await p.fill('#fe', 'minh@example.test'); await p.click('#dof'); rec('F02-31c', /Chưa gửi được/.test(await p.locator('#ferr').innerText()), 'GD', 'lỗi mạng khi quên mật khẩu: báo thử lại'); await p.evaluate(() => P.net());
    await p.evaluate(() => P.mailFail()); const nm = await regUI(p, 'mailloi@example.test');
    rec('F02-31d', /Nếu email này dùng được/.test(nm) && (await p.evaluate(() => S.accounts['mailloi@example.test'].status === 'unconfirmed' && S.mails.some((m) => m.to === 'mailloi@example.test' && m.failed))), 'GD', 'gửi email lỗi: màn vẫn trung tính (không lộ), tài khoản chờ vẫn có, thư lỗi được ghi nhận');
    await p.evaluate(() => { P.mailFail(); P.adv(61000); }); rec('F02-31e', await p.evaluate(() => { resend('mailloi@example.test'); return S.mails.some((m) => m.to === 'mailloi@example.test' && m.kind === 'confirm' && m.tk); }), 'HAM', 'sau khi hết lỗi, "Gửi lại" gửi được thư xác nhận');

    // ===== #33: các mẫu thư
    p = await mk(); await p.evaluate(() => { register({ email: 'a1@example.test', name: 'An', age: true, policy: true }); P.adv(61000); register({ email: 'lan@example.test', name: 'An', age: true, policy: true }); doForgotFn('minh@example.test'); const k = S.mails.find((m) => m.kind === 'reset').tk; resetTk(k, 'Mat-khau-moi-33'); for (let i = 0; i < 5; i++) login('lan@example.test', 'x'); });
    const subj = await p.evaluate(() => Object.fromEntries(S.mails.map((m) => [m.kind, m.subject]))); await go(p, '#inbox'); t = await txt(p);
    rec('F02-33a', Object.keys(subj).sort().join() === 'confirm,exists,lockwarn,pwchanged,reset' && !/Mat-khau/.test(t) && Object.values(subj).every((s) => s && s.length < 60), 'GD', 'năm loại thư (xác nhận, đã có tài khoản, đặt lại, đã đổi mật khẩu, cảnh báo sai nhiều lần) có tiêu đề chung, không chứa mật khẩu hay dữ liệu riêng');

    // ===== #34: bố cục
    p = await mk(); const lay = []; for (const h of ['#register', '#login', '#continue', '#article/kb-002', '#expert/ex-001', '#inbox']) { await go(p, h); lay.push(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)); }
    await go(p, '#register'); await p.click('#dreg'); const errBox = await p.$$eval('[data-err]', (els) => els.every((e) => { const r = e.getBoundingClientRect(); return r.left >= 0 && r.right <= window.innerWidth && r.width > 0; }));
    rec('F02-34a', lay.every(Boolean) && errBox, 'GD', 'không tràn ngang ở 6 màn; thông báo lỗi nằm trong khung nhìn (chỉ kiểm vị trí, không kiểm "đọc được" hay "không bị che")');
    await regUI(p, 'bo-cuc@example.test'); await p.screenshot({ path: SHOT + '/f02-' + name + '-kiem-tra-email.png', fullPage: true }); rec('F02-34c', await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), 'GD', 'màn "Kiểm tra email" không tràn ngang');
    rec('F02-0-script', errs.length === 0, 'GD', 'không lỗi script' + (errs.length ? ': ' + errs.join('|') : ''));
    await ctx.close();
  }
  await b.close();
  const bad = out.filter((x) => !x.ok).length; const per = out.length / 2;
  const lines = out.map((x) => (x.ok ? 'PASS ' : 'FAIL ') + x.id + ' [' + x.frame + '] (' + x.level + ') ' + x.note);
  fs.writeFileSync(path.resolve(SHOT, 'f02-ket-qua.txt'), 'Kết quả chạy bản mẫu F-02 bản 3 (giao diện giả lập, dữ liệu giả). KHÔNG chứng minh phần mềm thật.\nMức: GD = qua giao diện; HAM = gọi hàm giả trong trang.\nNgày: 2026-12-20. ' + per + ' ca x 2 khung (điện thoại 390 px, máy tính 1280 px) = ' + out.length + ' lần chạy; lỗi: ' + bad + '. Chỉ các ca F02-34 phụ thuộc khung nhìn.\n' + lines.join('\n') + '\n');
  fs.writeFileSync(path.resolve(SHOT, 'f02-ket-qua.json'), JSON.stringify(out, null, 1));
  console.log(bad ? 'CÓ LỖI ' + bad + '/' + out.length : 'TẤT CẢ ĐẠT ' + out.length + ' lần chạy (' + per + ' ca x 2 khung)'); process.exit(bad ? 1 : 0);
})();
