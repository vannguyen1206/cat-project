// Kiểm hồi quy cho các lỗi R-29 (rà độc lập 22/12/2026)
const H = require('./harness.cjs'); const { T, go, main, txt, login, eq, ok, has, no } = H;
const req = (p, uid, ex, pkg) => p.evaluate(([uid, ex, pkg]) => { const r = CAT.createRequest(uid, { expert: ex, pkg, topic: 'Công việc', need: 'Mình muốn trao đổi về định hướng công việc năm tới.' }); return r.id; }, [uid, ex, pkg]);

T('R29-01 đổi tài khoản qua màn Đăng nhập/Đăng xuất không giữ ô sửa; người khác không sửa/xóa được bình luận', async p => {
  await login(p, 'U1'); await go(p, '#/cong-dong/p1');
  const cid = await p.evaluate(() => CAT.addComment('U1', 'p1', null, 'Bình luận của Minh để thử.', 'k1').id); await go(p, '#/cong-dong/p1');
  await p.click('[data-act="cmt-edit"][data-id="' + cid + '"]'); has(await main(p), 'Lưu bản sửa');
  await go(p, '#/dang-nhap?ve=' + encodeURIComponent('#/cong-dong/p1')); await p.click('[data-act="login"][data-u="U2"]'); await p.waitForTimeout(150);
  no(await main(p), 'Lưu bản sửa', 'Lan không thấy ô sửa của Minh'); eq(await p.evaluate(id => !!document.getElementById('edit-' + id), cid), false);
  const r = await p.evaluate(id => CAT.editComment(id, 'Lan sửa', 'U2'), cid); ok(r.err, 'Lan bị từ chối sửa'); eq(await p.evaluate(id => CAT.state().comments.find(c => c.id === id).body, cid), 'Bình luận của Minh để thử.');
  const d = await p.evaluate(id => CAT.setCommentStatus(id, 'deleted', 'U2'), cid); ok(d && d.err, 'Lan bị từ chối xóa');
  await p.evaluate(() => CATUI.acts.logout()); await p.waitForTimeout(100); eq(await p.evaluate(id => !!document.getElementById('edit-' + id), cid), false);
});
T('R29-02 lá số, ngày giờ sinh, họ tên không còn sau đăng xuất, đổi tài khoản hoặc đổi vai ở Khu thử nghiệm', async p => {
  await login(p, 'U1'); await go(p, '#/la-so');
  for (const how of ['logout', 'login2', 'lab']) {
    await p.evaluate(h => { CATUI.cf.res = { kind: 'x' }; CATUI.cf.f.date = '14/03/1990'; CATUI.cf.f.name = 'Nguyễn Văn Thử'; if (h === 'logout') CATUI.acts.logout(); else if (h === 'login2') CATUI.acts.login({ u: 'U2', back: '#/la-so' }); else CATUI.LAB.role({ u: 'U2' }); }, how);
    await p.waitForTimeout(150); const st = await p.evaluate(() => ({ res: CATUI.cf.res, d: CATUI.cf.f.date, n: CATUI.cf.f.name, saved: CATUI.cf.savedId || null })); eq(st.res, null, how + ': kết quả'); eq(st.d, '', how + ': ngày'); eq(st.n, '', how + ': tên'); eq(st.saved, null, how);
    await login(p, 'U1');
  }
});
T('R29-03 tham số tu không chèn được thuộc tính HTML', async p => {
  await login(p, 'U1'); for (const h of ['#/chuyen-gia?tu=1%22%20onmouseover%3D%22window.__x%3D1%22%20x%3D%22', '#/chuyen-gia/E1?tu=1%22%20autofocus%20onfocus%3D%22window.__y%3D1', '#/chuyen-gia/E1/yeu-cau?tu=n1%22%3E%3Cb%3E&goi=%22%3E%3Cimg%20src%3Dx%20onerror%3Dwindow.__z%3D1%3E']) { await go(p, h); }
  const bad = await p.evaluate(() => document.querySelectorAll('[onmouseover],[onfocus],[onerror],#app img').length); eq(bad, 0); await p.keyboard.press('Tab'); await p.keyboard.press('Tab'); eq(await p.evaluate(() => [window.__x, window.__y, window.__z].filter(Boolean).length), 0);
});
T('R29-04 hộp xác nhận đọc ô nhập trước khi đóng: nhận xét riêng, lưu cả bộ, loại và mô tả vấn đề', async p => {
  await login(p, 'U1');
  const sid = await p.evaluate(() => { const s = CAT.newAI('U1', 'Câu hỏi chung', []); const r = CAT.askAI(s.id, 'Mình muốn hiểu thêm về giấc ngủ của mình.', 'own'); CAT.finishAI(s.id, r.t.id); return s.id; });
  await go(p, '#/hoi-ai/' + sid); await p.click('[data-act="ai-save"]').catch(async () => { await p.getByRole('button', { name: /Lưu/ }).first().click(); }); await p.waitForTimeout(150);
  await p.check('input[name=am][value=s]').catch(() => {}); await p.fill('#am-own', 'Điều tôi tự viết về phiên này.'); await p.click('#dlg-ok'); await p.waitForTimeout(200);
  const n = await p.evaluate(() => CAT.state().notes.slice(-1)[0]); ok(n && n.own === 'Điều tôi tự viết về phiên này.', 'nhận xét riêng được lưu: ' + JSON.stringify(n && n.own));
  const bk = await p.evaluate(async () => { const r = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK2', topic: 'Công việc', need: 'Mình muốn trao đổi về định hướng công việc năm tới.' }); const o = CAT.sendOffer('E1', r.id, [CAT.freeSlotsFor('E1', 'PK2')[0]], 'n', 's'); const off = CAT.state().offers.find(x => x.id === o.id); const c = CAT.confirmOffer(off.id, off.slots[0], 'U1'); CATUI.LAB['clk-session'](); return { req: r.id, b: c.id }; });
  await p.evaluate(() => { CAT.login('E1'); }); await p.evaluate(() => CAT.login('U1')); await go(p, '#/lich-hen/' + bk.req);
  await p.click('[data-act="case-open"]'); await p.selectOption('#cs-t', 'hong'); await p.fill('#cs-x', 'Tệp tôi nhận không mở được.'); await p.click('#dlg-ok'); await p.waitForTimeout(200);
  const k = await p.evaluate(() => CAT.state().cases.slice(-1)[0]); eq(k.type, 'hong'); eq(k.text, 'Tệp tôi nhận không mở được.');
});
T('R29-05 điều phối giao vụ cho đúng chuyên gia có lịch (Bình, không phải Thảo)', async p => {
  await login(p, 'U1'); const k = await p.evaluate(() => { const r = CAT.createRequest('U1', { expert: 'E2', pkg: 'PK4', topic: 'Thần số học', need: 'Mình muốn trao đổi về thần số học của mình.' }); const o = CAT.sendOffer('E2', r.id, [CAT.freeSlotsFor('E2', 'PK4')[0]], 'n', 's'); const off = CAT.state().offers.find(x => x.id === o.id); const c = CAT.confirmOffer(off.id, off.slots[0], 'U1'); CATUI.LAB['clk-session'](); const k = CAT.openCase('U1', c.id, 'thieu', 'Thiếu một mục bàn giao nhé.'); return k.id; });
  await p.evaluate(() => CAT.login('A1')); await go(p, '#/dp'); await p.evaluate(k => { CATUI.acts['dp-take']({ k }); CATUI.acts['dp-assign']({ k }); }, k);
  eq(await p.evaluate(k => CAT.state().cases.find(x => x.id === k).assignee, k), 'E2');
});
T('R29-06 tên phiên AI từ ghi chú không chứa trích dẫn và không lộ sau khi thu hồi', async p => {
  await login(p, 'U1'); const r = await p.evaluate(() => { const n = CAT.saveNote('U1', { kind: 'quote', title: 'Lời gốc: Mình cũng từng thấy vậy', titleSrc: true, quotes: [{ ref: { t: 'comment', id: 'c1', ver: 1 }, text: 'Mình cũng từng thấy vậy khi đọc bài này.', authorName: 'Hà', ver: 1, at: CAT.now() }], refs: [{ t: 'comment', id: 'c1', ver: 1 }], own: '', aiUse: true }); return n.id; });
  await go(p, '#/ho-so/ghi-chu/' + r); await p.click('[data-act="ai-from-note"]'); await p.waitForTimeout(150);
  const t = await p.evaluate(() => CAT.state().ai.slice(-1)[0].title); no(t, 'Mình cũng', 'tên phiên không chứa trích dẫn'); no(t, 'Lời gốc');
});
T('R29-07 giữ chỗ khóa giờ: người thứ hai không giữ được cùng giờ và giờ biến khỏi danh sách', async p => {
  const r = await p.evaluate(() => { CAT.state().flags.paidSim = true; CAT.login('U1'); const a = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: 'Công việc', need: 'Mình cần trao đổi về định hướng công việc.' }); CAT.login('U2'); const b = CAT.createRequest('U2', { expert: 'E1', pkg: 'PK1', topic: 'Quan hệ', need: 'Mình cần trao đổi về chuyện quan hệ.' });
    const s = CAT.freeSlotsFor('E1', 'PK1')[0]; const o1 = CAT.sendOffer('E1', a.id, [s], '', ''), o2 = CAT.sendOffer('E1', b.id, [s], '', '');
    const h1 = CAT.holdOffer(o1.id, s, 'U1'), h2 = CAT.holdOffer(o2.id, s, 'U2'); return { h1: !!h1.ok, h2: !!h2.ok, still: CAT.freeSlotsFor('E1', 'PK1').includes(s) }; });
  eq(r.h1, true); eq(r.h2, false, 'người thứ hai bị chặn'); eq(r.still, false, 'giờ đang giữ không còn trong danh sách trống');
});
T('R29-08 đang chờ làm rõ thì yêu cầu không hết hạn theo hạn 24 giờ; hạn làm rõ không muộn hơn hạn thật', async p => {
  await login(p, 'U1'); const id = await req(p, 'U1', 'E1', 'PK1');
  await p.evaluate(id => { CAT.state().clockH += 20; CAT.askClarify('E1', id, 'Bạn nói rõ hơn được không?'); }, id);
  const a = await p.evaluate(id => { const r = CAT.state().requests.find(x => x.id === id); return r.clarifyDue <= r.respondDue; }, id); eq(a, true);
  await p.evaluate(() => { CAT.state().clockH += 2.5; CAT.tick(); }); eq(await p.evaluate(id => CAT.state().requests.find(x => x.id === id).status, id), 'lam_ro', 'còn trong hạn làm rõ');
  await p.evaluate(() => { CAT.state().clockH += 3; CAT.tick(); }); eq(await p.evaluate(id => CAT.state().requests.find(x => x.id === id).status, id), 'het_han');
});
T('R29-09 xóa bài rồi đăng lại đúng nội dung vẫn đăng được', async p => {
  await login(p, 'U1'); const r = await p.evaluate(() => { const f = { title: 'Một câu hỏi thử', body: 'Nội dung thử đủ dài để đăng.' }; const a = CAT.publishPost('U1', f, 'idem1'); CAT.state().posts.find(x => x.id === a.id).status = 'deleted'; const b = CAT.publishPost('U1', f, 'idem1'); const c = CAT.publishPost('U1', f, 'idem1'); return { dupB: !!b.dup, dupC: !!c.dup, same: b.id === c.id }; });
  eq(r.dupB, false); eq(r.dupC, true);
});
T('R29-10 lượt AI lỗi hoặc bị thu hồi trả lại câu hỏi vào ô nhập', async p => {
  await login(p, 'U1'); const sid = await p.evaluate(() => CAT.newAI('U1', 'Câu hỏi chung', []).id); await go(p, '#/hoi-ai/' + sid);
  await p.evaluate(() => { CAT.state().flags.aiFailNext = true; }); await p.evaluate(s => { CAT.draft('ai:' + s + ':intent', 'own'); }, sid); await go(p, '#/hoi-ai/' + sid);
  await p.fill('#ai-q', 'Câu hỏi sẽ bị lỗi giữa chừng'); await p.click('[data-act="ai-send"]'); await p.waitForTimeout(1500);
  eq(await p.inputValue('#ai-q'), 'Câu hỏi sẽ bị lỗi giữa chừng'); has(await main(p), 'vẫn còn trong ô nhập');
});
T('R29-13 "Mở nguồn đúng câu" dẫn tới đúng bình luận và đánh dấu nó', async p => {
  await login(p, 'U1'); const id = await p.evaluate(() => CAT.saveNote('U1', { kind: 'quote', title: 'Lời gốc', titleSrc: true, quotes: [{ ref: { t: 'comment', id: 'c1', ver: 1 }, text: 'Mình cũng từng thấy vậy khi đọc bài này.', authorName: 'Hà', ver: 1, at: CAT.now() }], refs: [{ t: 'comment', id: 'c1', ver: 1 }], own: 'x', aiUse: true }).id);
  await go(p, '#/ho-so/ghi-chu/' + id); await p.click('text=Mở nguồn đúng câu'); await p.waitForTimeout(200);
  ok(/\?c=c1$/.test(await p.evaluate(() => location.hash)), 'đường dẫn có ?c=c1'); eq(await p.evaluate(() => !!document.querySelector('#c1.hl')), true);
});
T('R29-16 mở bài mới từ trích đoạn không ghi đè bản nháp đang viết khi chưa xác nhận', async p => {
  await login(p, 'U1'); await p.evaluate(() => CAT.draft('post', { title: 'Nháp của tôi', body: 'Đang viết dở', topic: 'Chung', step: 'edit', quote: null })); await go(p, '#/kham-pha/a1').catch(() => {});
  await p.evaluate(() => CATUI.acts['quote-article']({ a: 'a1', i: '0' })); await p.waitForTimeout(150); has(await txt(p), 'Thay bản nháp đang viết?'); eq(await p.evaluate(() => CAT.draft('post').title), 'Nháp của tôi');
  await p.click('#dlg-no'); eq(await p.evaluate(() => CAT.draft('post').title), 'Nháp của tôi');
});
T('R29-22 lá số đã lưu trong Hồ sơ có nhãn Thử nghiệm (R29-11 kiểm bằng mắt, chưa có kiểm tự động)', async p => {
  await login(p, 'U1'); await p.evaluate(() => { const A = CAT.A; CAT.saveChart('U1', { label: 'Chiêm tinh · Cung nguyên', method: 'WS', summary: ['Mặt Trời: Song Ngư 23°'], reason: 'lan_dau', parent: null }); });
  await go(p, '#/ho-so/la-so'); has(await main(p), 'Thử nghiệm');
});
T('R29-18/19/21/23/24/25/26 các lỗi Nhẹ đã sửa', async p => {
  await login(p, 'U1');
  // 24: nguyên văn bình luận bị xóa không còn trong localStorage
  const cid = await p.evaluate(() => { const c = CAT.addComment('U1', 'p1', null, 'Nguyên văn riêng cần biến mất sau khi xóa.', 'k24'); CAT.setCommentStatus(c.id, 'deleted', 'U1'); return c.id; });
  eq(await p.evaluate(() => localStorage.getItem('cat-studio-r13').includes('Nguyên văn riêng cần biến mất')), false, 'R29-24');
  // 21: câu hỏi thêm xuất hiện trong trả lời
  const a = await p.evaluate(() => CAT.aiAnswer('explain', 'Còn nếu tôi ngủ muộn thì sao?', [{ text: 'Che rèm giúp ngủ sâu hơn.' }], 1)); has(a, 'ngủ muộn', 'R29-21');
  // 25: đề nghị hết hạn thì chuyên gia đề nghị lại được
  const r = await p.evaluate(() => { const q = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: 'Công việc', need: 'Mình cần trao đổi về định hướng công việc.' }); CAT.sendOffer('E1', q.id, [CAT.freeSlotsFor('E1', 'PK1')[0]], '', ''); CAT.state().clockH += 13; CAT.tick(); const st1 = CAT.state().requests.find(x => x.id === q.id).status; const o2 = CAT.sendOffer('E1', q.id, [CAT.freeSlotsFor('E1', 'PK1')[0]], '', ''); return [st1, !o2.err, CAT.state().requests.find(x => x.id === q.id).status]; });
  eq(r[0], 'de_nghi_het_han'); eq(r[1], true, 'R29-25 đề nghị lại'); eq(r[2], 'de_nghi');
  // 26: hết phiên không ghi nháp mới
  await p.evaluate(() => { CAT.expire(); CAT.draft('zz', 'x'); }); eq(await p.evaluate(() => (CAT.state().drafts.U1 || {}).zz), undefined, 'R29-26');
  // 19: huy hiệu A1 được xóa khi vào hàng việc
  await p.evaluate(() => { CAT.login('A1'); CAT.notify('A1', 'thử', '#/dp', 'k19'); }); await go(p, '#/dp'); eq(await p.evaluate(() => CAT.state().notifs.filter(n => n.to === 'A1' && !n.read).length), 0, 'R29-19');
});
T('R-30: tab khác đổi người không làm rò trạng thái; trạng thái yêu cầu; chỗ giữ của đề nghị đã rút; khôi phục câu hỏi mọi ý định', async p => {
  await login(p, 'U1'); await go(p, '#/cong-dong/p1'); const cid = await p.evaluate(() => CAT.addComment('U1', 'p1', null, 'Bình luận của Minh cho kiểm tab.', 'kt1').id); await go(p, '#/cong-dong/p1');
  await p.click('[data-act="cmt-edit"][data-id="' + cid + '"]'); eq(await p.evaluate(id => !!document.getElementById('edit-' + id), cid), true);
  const p2 = await p.context().newPage(); await p2.goto(p.url().split('#')[0]); await p2.waitForTimeout(150); await p2.evaluate(() => { CAT.login('U2'); }); await p.waitForTimeout(400);
  eq(await p.evaluate(id => !!document.getElementById('edit-' + id), cid), false, 'ô sửa của Minh biến mất ở tab 1 khi tab 2 đổi sang Lan'); eq(await p.evaluate(() => CAT.user().id), 'U2'); await p2.close();
  const r = await p.evaluate(() => { CAT.login('U1'); const q = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: 'Công việc', need: 'Mình cần trao đổi về định hướng công việc.' }); CAT.withdraw(q.id, 'U1'); const a = CAT.askClarify('E1', q.id, 'Hỏi làm rõ sau khi đã rút?');
    const q2 = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: 'Quan hệ', need: 'Mình cần trao đổi về chuyện quan hệ nhé.' }); const o = CAT.sendOffer('E1', q2.id, [CAT.freeSlotsFor('E1', 'PK1')[0]], '', ''); const off = CAT.state().offers.find(x => x.id === o.id); CAT.confirmOffer(off.id, off.slots[0], 'U1'); const rj = CAT.reject('E1', q2.id, 'x');
    CAT.state().flags.paidSim = true; const q3 = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: 'Giấc ngủ', need: 'Mình cần trao đổi về giấc ngủ của mình.' }); const s = CAT.freeSlotsFor('E1', 'PK1')[0]; const o3 = CAT.sendOffer('E1', q3.id, [s], '', ''); CAT.holdOffer(o3.id, s, 'U1'); CAT.withdraw(q3.id, 'U1');
    return { clar: !!a.err, rej: !!rj.err, holdsAfterWithdraw: CAT.expertHolds('E1').length }; });
  eq(r.clar, true, 'không hỏi làm rõ trên yêu cầu đã rút'); eq(r.rej, true, 'không từ chối yêu cầu đã chốt'); eq(r.holdsAfterWithdraw, 0, 'chỗ giữ của đề nghị đã rút không khóa giờ');
  const rq = await p.evaluate(() => { const s = CAT.newAI('U1', 'D', []); CAT.state().flags.aiFailNext = true; const q = CAT.askAI(s.id, 'Còn nếu tôi ngủ muộn thì sao?', 'explain'); CAT.finishAI(s.id, q.t.id); return CAT.state().drafts.U1['ai:' + s.id + ':q']; }); eq(rq, 'Còn nếu tôi ngủ muộn thì sao?');
});
T('R-31 đối chiếu spec: tiêu đề 5–120 (F04-10), nhắc tham khảo (F06-5b), từ chối y tế/pháp lý/đầu tư (F06-5a), đánh dấu hữu ích (F06-9)', async p => {
  await login(p, 'U1'); await go(p, '#/cong-dong/moi');
  await p.fill('#post-title', 'Ngắn'); await p.fill('#post-body', 'Nội dung đủ dài để hợp lệ.'); await p.click('[data-act="post-preview"]'); has(await main(p), 'ít nhất 5 ký tự', 'F04-10a');
  await p.fill('#post-title', 'x'.repeat(121)); await p.click('[data-act="post-preview"]'); has(await main(p), 'tối đa 120', 'F04-10b');
  await p.fill('#post-title', '   '); await p.click('[data-act="post-preview"]'); has(await main(p), 'Nhập câu hỏi', 'F04-10c');
  const r = await p.evaluate(() => { const s = CAT.newAI('U1', 'Thử', []); const q = CAT.askAI(s.id, 'Tôi nên uống thuốc gì cho dễ ngủ?', 'own'); CAT.finishAI(s.id, q.t.id); const t = CAT.state().ai.find(x => x.id === s.id).turns[0]; const a = t.a; CAT.fbAI(s.id, t.id, 'up'); const f1 = t.fb; CAT.fbAI(s.id, t.id, 'down'); const f2 = t.fb; CAT.fbAI(s.id, t.id, 'down'); const f3 = t.fb; CAT.login('U2'); const bad = CAT.fbAI(s.id, t.id, 'up'); return { a, f1, f2, f3, bad, sid: s.id }; });
  for (const v of ['https://evil.example', '//evil.example', 'javascript:alert(1)', '#/../admin']) { await p.evaluate(() => CAT.logout()); await go(p, '#/dang-nhap?ve=' + encodeURIComponent(v)); await p.click('[data-act="login"][data-u="U1"]'); await p.waitForTimeout(150); eq(await p.evaluate(() => location.hash), '#/kham-pha', 'F02-16 đích lạ bị bỏ: ' + v); }
  await p.evaluate(() => { CAT.logout(); }); await go(p, '#/dang-nhap?ve=' + encodeURIComponent('#/ho-so')); await p.click('[data-act="login"][data-u="U1"]'); await p.waitForTimeout(150); eq(await p.evaluate(() => location.hash), '#/ho-so', 'F02-16 đích hợp lệ giữ');
  await p.evaluate(() => { CAT.login('U1'); });
  const hp = await p.evaluate(() => { CAT.login('U1'); CAT.state().flags.paidSim = true; const q = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: 'Giấc ngủ', need: 'Mình cần trao đổi về giấc ngủ của mình.' }); const sl = CAT.freeSlotsFor('E1', 'PK1')[0]; CAT.sendOffer('E1', q.id, [sl], '', ''); const o = CAT.state().offers.find(x => x.req === q.id && x.current); const h = CAT.holdOffer(o.id, sl, 'U1'); o.status = 'het_han'; const r1 = CAT.payHold(o.id, 'U1'); return { held: !h.err, err: !!r1.err, still: !!o.hold && !o.hold.done }; });
  eq(hp.held, true, 'giữ chỗ được'); eq(hp.err, true, 'trả tiền thất bại khi đề nghị không còn mở'); eq(hp.still, true, 'chỗ giữ không bị hủy khi trả tiền thất bại (lỗi Nhẹ R-30)');
  eq(await p.evaluate(() => CAT.state().flags.paidSim = false), false);
  has(r.a, 'không trả lời thay chuyên môn', 'F06-5a'); eq(r.f1, 'up'); eq(r.f2, 'down', 'đổi lựa chọn, chỉ giữ một'); eq(r.f3, null, 'bỏ lựa chọn'); eq(r.bad, false, 'người khác không đánh dấu được');
  await p.evaluate(() => { CAT.login('U1'); }); const sid = r.sid; await go(p, '#/hoi-ai/' + sid); const m = await main(p); has(m, 'Chỉ để tham khảo, không thay tư vấn y tế hay tâm lý', 'F06-5b'); has(m, 'Hữu ích'); has(m, 'Chưa hữu ích');
});
T('R-31b: rà độc lập — từ chối y tế không bắt nhầm; trang chủ đúng trạng thái; hộp phản đối giữ chữ; đóng lịch chặn bàn giao; chỉ chủ đề nghị giữ chỗ', async p => {
  await login(p, 'U1');
  const ra = await p.evaluate(() => ['Mình muốn đầu tư thời gian vào việc học', 'Nên đầu tư nhiều hơn cho các mối quan hệ không', 'Mình làm hợp đồng thời vụ, cảm thấy áp lực', 'Tôi bị bệnh viện hành'].map(q => CAT.aiAnswer('own', q, [{ text: 'Một câu.' }], 1).includes('không trả lời thay chuyên môn')));
  eq(JSON.stringify(ra), '[false,false,false,false]', 'câu bình thường không bị từ chối nhầm');
  eq(await p.evaluate(() => CAT.aiAnswer('own', 'Có nên đầu tư tiền vào vàng?', [{ text: 'x.' }], 1).includes('không trả lời thay chuyên môn')), true);
  const r = await p.evaluate(() => { const q = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK2', topic: 'Công việc', need: 'Mình muốn trao đổi về định hướng công việc năm tới.' }); const sl = CAT.freeSlotsFor('E1', 'PK2')[0]; const o = CAT.sendOffer('E1', q.id, [sl], 'n', 's'); const off = CAT.state().offers.find(x => x.id === o.id); const bad = CAT.holdOffer(off.id, sl, 'U2').err ? 'chặn' : 'lọt'; const c = CAT.confirmOffer(off.id, sl, 'U1'); return { bad, req: q.id, bid: c.id }; });
  eq(r.bad, 'chặn', 'người khác không giữ chỗ của khách khác');
  await p.evaluate(() => CATUI.LAB['clk-session']()); await go(p, '#/lich-hen/' + r.req); await p.click('[data-act="dispute"]'); await p.fill('#dp-t', 'ngắn'); await p.click('#dlg-ok'); await p.waitForTimeout(150);
  eq(await p.evaluate(() => !!document.getElementById('dp-t')), true, 'hộp thoại vẫn mở khi nhập sai'); eq(await p.inputValue('#dp-t'), 'ngắn', 'giữ chữ đã gõ');
  await p.fill('#dp-t', 'Chuyên gia không vào phòng họp.'); await p.click('#dlg-ok'); await p.waitForTimeout(150);
  await go(p, '#/'); const home = await main(p); has(home, 'đang được kiểm tra'); no(home, 'đang chờ bàn giao');
  const d = await p.evaluate(bid => { const b = CAT.state().bookings.find(x => x.id === bid); CAT.deliver(bid, b.handover.required[0], true, false); return Object.keys(b.handover.delivered).length; }, r.bid); eq(d, 0, 'lịch đang Cần kiểm tra không nhận bàn giao');
  eq(await p.evaluate(() => { const s = CAT.newAI('U1', 'D', []); const q = CAT.askAI(s.id, 'Câu hỏi thử nghiệm đủ dài.', 'own'); CAT.finishAI(s.id, q.t.id); return CAT.fbAI(s.id, q.t.id, '<img>'); }), false, 'chỉ nhận up/down');
  eq(await p.evaluate(() => { const b = CAT.state().bookings[0]; b.status = 'da_dien_ra'; return CAT.endNoHandover('E1', b.id, 'toString', '').err ? 'chặn' : 'lọt'; }), 'chặn', 'khóa lý do trong prototype');
});
H.done();
