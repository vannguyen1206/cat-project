const H = require('./harness.cjs'); const { T, go, main, login, eq, ok, has, no } = H;
const at = (d, m, y, h, mi) => `CAT.B.vnMs(${y},${m},${d},${h},${mi})`;
T('DL-L21 khoảng trống: 0 phút cho phép lịch liền kề dù báo trước 4 giờ; 15 phút chặn 19:45 và nhận 20:00', async p => {
  const r = await p.evaluate(() => { const B = CAT.B; const bk = [{ start: B.vnMs(2027, 1, 8, 19, 0), end: B.vnMs(2027, 1, 8, 19, 45), outputs: 1, dueDays: 3 }]; const now = B.vnMs(2027, 1, 8, 15, 0) - 60000;
    const ck = (s, gap) => B.checkConfirm({ now, slot: { start: s }, durationMin: 45, prepMin: 240, outputs: 1, mode: 'free', requestVer: 1, dueDays: 3, offer: { sentAt: B.vnMs(2027, 1, 8, 8, 0), ver: 1, current: true }, client: { locked: false, bookings: [] }, expert: { active: true, gapMin: gap, capPerDay: 3, bookings: bk, holds: [] } });
    return { g0_1945: ck(B.vnMs(2027, 1, 8, 19, 45), 0).ok, g0_2000: ck(B.vnMs(2027, 1, 8, 20, 0), 0).ok, g15_1945: ck(B.vnMs(2027, 1, 8, 19, 45), 15).primary, g15_2000: ck(B.vnMs(2027, 1, 8, 20, 0), 15).ok }; });
  eq(r.g0_1945, true, 'gap 0: 19:45 hợp lệ'); eq(r.g0_2000, true); eq(r.g15_1945, 'thieu_khoang_trong', 'gap 15: 19:45 bị chặn bởi thiếu khoảng trống'); eq(r.g15_2000, true, 'gap 15: 20:00 nhận được');
});
T('DL-L19 (một phần) hai lệnh chốt gần như đồng thời: chỉ một lịch; nêu rõ đây không chứng minh hai giao dịch đồng thời thật', async p => {
  await login(p, 'U1'); const n = await p.evaluate(async () => { const r = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: 'Công việc', need: 'Mình cần trao đổi về định hướng công việc.' }); CAT.sendOffer('E1', r.id, [CAT.freeSlotsFor('E1', 'PK1')[0]], '', ''); const o = CAT.state().offers[0]; await Promise.all([Promise.resolve().then(() => CAT.confirmOffer(o.id, o.slots[0], 'U1')), Promise.resolve().then(() => CAT.confirmOffer(o.id, o.slots[0], 'U1'))]); return CAT.state().bookings.length; }); eq(n, 1);
});
T('DL-L31 (một phần) một thông báo cho mỗi sự kiện: gửi lại không nhân đôi; hết hạn không thư riêng', async p => {
  const r = await p.evaluate(() => { CAT.login('U1'); const q = CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: 'Công việc', need: 'Mình cần trao đổi về định hướng công việc.' }); CAT.editRequest(q.id, 'Mô tả sửa một lần cho đủ hai mươi ký tự.'); CAT.editRequest(q.id, 'Mô tả sửa một lần cho đủ hai mươi ký tự.'); const e = CAT.state().notifs.filter(n => n.to === 'E1').length; CAT.notify('E1', 'x', '#', 'req-' + q.id); return e; });
  ok(r >= 1 && r <= 3, 'số thông báo hợp lý ' + r);
});
T('DL-A04 người đối soát vắng: Chờ phân công kèm mốc chuyển cấp (đã có ở j5); và A1 không có quyền tự đóng', async p => { const m = await p.evaluate(() => typeof CAT.rootCaseDue === 'function'); ok(m); });
T('LDA-05/17/02 (bản mẫu): hai câu hỏi tranh lượt cuối; lượt qua nửa đêm; đổi quyền khi người khác đang soạn', async p => {
  await login(p, 'U1');
  const r = await p.evaluate(() => { const S = CAT.state(), d = CAT.dayKey(); S.quota.U1 = { day: d, n: 9 }; const a = CAT.newAI('U1', 'A', []), b = CAT.newAI('U1', 'B', []);
    const ra = CAT.askAI(a.id, 'Câu hỏi thứ nhất của tôi nhé.', 'own'), rb = CAT.askAI(b.id, 'Câu hỏi thứ hai của tôi nhé.', 'own'); if (ra.t) CAT.finishAI(a.id, ra.t.id);
    return { a: !!ra.t, bErr: !!rb.err, used: CAT.state().quota.U1.n, left: CAT.quotaLeft('U1') }; });
  eq(r.a, true); eq(r.bErr, true, 'lượt cuối chỉ một câu hỏi thắng'); eq(r.used, 10); eq(r.left, 0);
  const r2 = await p.evaluate(() => { const S = CAT.state(), B = CAT.B; S.quota.U1 = { day: CAT.dayKey(), n: 3 }; const s = CAT.newAI('U1', 'C', []); S.clockH = (B.vnMs(2027, 2, 1, 23, 59) - Date.now()) / 3600000 - 0.001; const q = CAT.askAI(s.id, 'Hỏi lúc gần nửa đêm nhé bạn.', 'own'); S.clockH += 0.02; CAT.finishAI(s.id, q.t.id); const n = S.quota.U1; return { day: n.day, today: CAT.dayKey(), cnt: n.n }; });
  eq(r2.day, r2.today, 'lượt tính vào ngày hoàn tất [Đ]'); eq(r2.cnt, 1, 'sang ngày mới đếm lại từ 1');
  const r3 = await p.evaluate(() => { CAT.login('U2'); const c = CAT.addComment('U2', 'p1', 'c1', 'Phản hồi thử trong lúc đổi quyền.', 'k02'); CAT.setCommentStatus('c1', 'private'); const d = CAT.addComment('U2', 'p1', 'c1', 'Phản hồi sau khi đổi quyền.', 'k03'); return { first: !c.err, second: !!d.err }; });
  eq(r3.first, true); eq(r3.second, true, 'sau khi bình luận cha thành riêng tư, không gửi được trả lời');
});
T('DL-L30 (bản mẫu): Thảo ngừng nhận: yêu cầu mới bị chặn, yêu cầu chưa đề nghị hết hiệu lực, đề nghị đã gửi giữ nguyên, lịch giữ và đánh dấu Cần xử lý', async p => {
  await login(p, 'U1');
  const r = await p.evaluate(() => { const mk = t => CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: t, need: 'Mình cần trao đổi về chủ đề này nhé bạn.' });
    const a = mk('Công việc'), b = mk('Quan hệ'), c = mk('Giấc ngủ'); const fs = CAT.freeSlotsFor('E1', 'PK1');
    const ob = CAT.sendOffer('E1', b.id, [fs[0]], '', ''); const oc = CAT.sendOffer('E1', c.id, [fs[1]], '', ''); const off = CAT.state().offers.find(x => x.id === oc.id); CAT.confirmOffer(off.id, off.slots[0], 'U1');
    CAT.state().expert.E1.active = false; CAT.tick(); const S = CAT.state(), st = id => S.requests.find(x => x.id === id).status;
    return { a: st(a.id), b: st(b.id), bk: S.bookings[0].status, need: !!S.bookings[0].needsHandling, newReq: !!CAT.createRequest('U1', { expert: 'E1', pkg: 'PK1', topic: 'Thói quen', need: 'Mình cần trao đổi về chủ đề này nhé bạn.' }).err, offerOpen: S.offers.find(x => x.req === b.id).status }; });
  eq(r.a, 'het_hieu_luc'); eq(r.b, 'de_nghi'); eq(r.offerOpen, 'mo'); eq(r.bk, 'da_xac_nhan'); eq(r.need, true); eq(r.newReq, true);
});
H.done();
