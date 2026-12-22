/* CAT Studio · Khu thử nghiệm. Tách khỏi giao diện sản phẩm: đổi vai, đồng hồ, giả lập chuyên gia, tác động lên nguồn, lỗi, đặt lại. */
(function (root) {
  'use strict';
  const C = root.CAT, UI = root.CATUI, D = C.D, B = C.B, esc = UI.esc, H = B.H;
  const S = () => C.state(), doc = root.document;
  function dlg() { let d = doc.getElementById('lab'); if (!d) { d = doc.createElement('dialog'); d.id = 'lab'; d.setAttribute('aria-labelledby', 'lab-t'); doc.body.appendChild(d); d.addEventListener('click', e => { if(e.target.closest('#lab-close')){d.close();return} const el = e.target.closest('[data-lab]'); if (!el) return; const f = LAB[el.dataset.lab]; if (f) { f(el.dataset); fill(); }  }); } return d; }
  const b = (act, label, data, cls) => '<button type="button" class="btn sm2 ' + (cls || 'sec') + '" data-lab="' + act + '"' + Object.entries(data || {}).map(([k, v]) => ' data-' + k + '="' + esc(v) + '"').join('') + '>' + esc(label) + '</button>';
  function fill() {
    const s = S(), u = C.user(), d = dlg(), now = C.now();
    const reqs = s.requests.filter(r => ['cho_phan_hoi', 'lam_ro', 'de_nghi'].includes(r.status));
    const c1 = s.comments.find(c => c.id === 'c1');
    d.innerHTML = '<div class="lab"><div class="row between"><h2 id="lab-t">Khu thử nghiệm</h2><button type="button" class="btn sm2" id="lab-close">Đóng</button></div>' +
      '<p class="sm">Khu này <b>không thuộc giao diện sản phẩm</b>. Mọi thứ ở đây chỉ để thử và có nhãn giả lập. Không gửi thư, không gọi dịch vụ, không dùng dữ liệu thật.</p>' +
      '<h3>Vai thử (hiện: ' + (u ? esc(u.title) : 'chưa đăng nhập') + ')</h3><p class="sm">Đổi vai dùng chung sự kiện, mã và lịch sử. Mở nhiều tab sẽ dùng chung một phiên và một bộ dữ liệu: đổi vai ở tab này cũng đổi ở tab kia. Giao diện kiểm lại quyền và về trang chính của vai.</p><div class="row">' + [['U1', 'Khách Minh'], ['U2', 'Khách Lan'], ['E1', 'Chuyên gia Thảo'], ['A1', 'Điều phối Hà']].map(x => b('role', x[1], { u: x[0] }, u && u.id === x[0] ? '' : 'sec')).join('') + b('role', 'Khách vãng lai', { u: '' }) + '</div>' +
      '<h3>Đồng hồ thử</h3><p>Giờ thử: <b>' + B.fmt(now) + '</b> (lệch ' + s.clockH + ' giờ so với giờ máy)</p><div class="row">' + [1, 12, 24, 168].map(h => b('clock', '+' + (h >= 24 ? h / 24 + ' ngày' : h + ' giờ'), { h })).join('') + b('clock0', 'Về giờ máy') + b('clk-session', 'Tới sau buổi hẹn gần nhất 1 phút') + b('clk-due-1', 'Tới 1 phút trước hạn bàn giao') + b('clk-due', 'Tới đúng hạn bàn giao') + b('clk-due+1', 'Tới 1 phút sau hạn bàn giao') + '</div>' +
      '<h3>Chuyên gia mẫu phản hồi (giả lập)</h3>' + (reqs.length ? reqs.map(r => '<div class="card"><b>' + esc(r.id) + '</b> · ' + esc(C.nameOf(r.client)) + ' → ' + esc(D.EXPERTS[r.expert].name) + ' · ' + esc(r.status) + '<div class="row">' + b('sim-offer', 'Gửi đề nghị', { r: r.id }) + b('sim-clar', 'Hỏi làm rõ', { r: r.id }) + b('sim-rej', 'Từ chối', { r: r.id }) + '</div></div>').join('') : '<p class="mut">Chưa có yêu cầu mở. Tạo yêu cầu mẫu:</p>') + '<div class="row">' + b('sim-req', 'Tạo yêu cầu mẫu từ Lan tới Thảo') + b('sim-grab', 'Khách khác vừa chốt giờ đầu của đề nghị đang mở (tranh suất)') + '</div>' +
      '<h3>Trạng thái chuyên gia và tài khoản</h3><div class="row">' + b('ex-toggle', 'Thảo: ' + (s.expert.E1.active ? 'đang nhận → ngưng nhận' : 'đang ngưng → nhận lại')) + b('ex2-toggle', 'Bình: ' + (s.expert.E2.active ? 'ngưng nhận' : 'nhận lại')) + b('lock', 'Khóa tài khoản khách đang xem: ' + ((s.locked || {})[u && u.id] ? 'đang khóa → mở' : 'khóa')) + b('paid', 'Nhánh gói có phí (mô phỏng): ' + (s.flags.paidSim ? 'bật → tắt' : 'tắt → bật')) + '</div>' +
      '<h3>Tác động lên nguồn (bình luận “c1” của Hạ)</h3>' + (c1 ? '<p class="sm">Hiện: ' + esc(c1.status) + ' · bản ' + c1.ver + '</p>' : '') + '<div class="row">' + b('src-edit', 'Tác giả sửa (bản mới)') + b('src-del', 'Tác giả xóa') + b('src-viol', 'Gỡ vì vi phạm') + b('src-priv', 'Chuyển riêng tư') + b('src-revoke', 'Thu hồi quyền xem của tôi') + b('src-restore', 'Khôi phục bình luận (kiểm không sống lại ghi chú)') + b('art-edit', 'Sửa nội dung bài Khám phá a1') + '</div>' +
      '<h3>Lỗi và hạn mức</h3><div class="row">' + b('ai-fail', 'Lượt AI tới bị lỗi: ' + (s.flags.aiFailNext ? 'đang bật' : 'tắt')) + b('budget', 'Ngân sách tạm dừng: ' + (s.flags.budgetPaused ? 'đang bật → tắt' : 'tắt → bật')) + b('quota', 'Dùng hết 10 lượt hôm nay') + b('quota0', 'Đặt lại lượt hôm nay') + b('expire', 'Hết phiên đăng nhập') + '</div>' +
      '<h3>Điều phối</h3><div class="row">' + b('co-conf', 'Điều phối liên quan vụ: ' + (s.coord.conflict ? 'bật → tắt' : 'tắt → bật')) + b('co-back', 'Không có người thay: ' + (s.coord.noBackup ? 'bật → tắt' : 'tắt → bật')) + '</div>' +
      '<h3>Lá số</h3><div class="row">' + b('cat-fix', 'CAT đính chính sai số lá số mới nhất của tài khoản đang xem') + '</div>' +
      '<h3>Đặt lại</h3><p class="sm">Không bao giờ tự đặt lại khi đổi tab, vai hay tải lại.</p><div class="row">' + b('reset-me', 'Đặt lại dữ liệu của tài khoản đang xem', {}, 'danger') + b('reset-all', 'Đặt lại toàn bộ dữ liệu mẫu', {}, 'danger') + '</div></div>';
  }
  const LAB = {
    role(d) { const prev = S().session.uid; if (d.u) C.login(d.u); else C.logout(); location.hash = UI.home(); dlg().close(); UI.render(); UI.toast('Đã đổi vai. Giao diện đã kiểm lại quyền.'); },
    clock(d) { S().clockH += +d.h; C.save(); UI.render(true); },
    clock0() { S().clockH = 0; C.save(); UI.render(true); },
    'clk-session'() { const t = S().bookings.filter(x => x.status === 'da_xac_nhan').sort((a, c) => a.start - c.start)[0]; if (!t) return UI.toast('Chưa có lịch đã xác nhận.'); setNow(t.end + B.MIN); },
    'clk-due-1'() { const t = dueB(); if (t) setNow(t.handover.due - B.MIN); },
    'clk-due'() { const t = dueB(); if (t) setNow(t.handover.due); },
    'clk-due+1'() { const t = dueB(); if (t) setNow(t.handover.due + B.MIN); },
    'sim-offer'(d) { const r = S().requests.find(x => x.id === d.r), free = C.freeSlotsFor(r.expert, r.pkg).slice(0, 2); if (free.length < 1) return UI.toast('Chuyên gia không còn giờ khả dụng.'); const was = S().expert[r.expert].active; const res = C.sendOffer(r.expert, r.id, free.slice(0, 2), 'Phản hồi giả lập của chuyên gia mẫu.', C.pkgOf(r.expert, r.pkg).summary); if (res.err) return UI.toast(res.err); S().offers.find(o => o.id === res.id).sim = true; C.save(); UI.render(true); },
    'sim-clar'(d) { const r = S().requests.find(x => x.id === d.r); const res = C.askClarify(r.expert, r.id, 'Bạn muốn tập trung vào điều gì nhất trong buổi này? (giả lập)'); if (res.err) UI.toast(res.err); UI.render(true); },
    'sim-rej'(d) { const r = S().requests.find(x => x.id === d.r); C.reject(r.expert, r.id, 'khong_phu_hop'); UI.render(true); },
    'sim-req'() { const e = 'E1'; if (C.openRequest('U2', e, 'Quan hệ')) return UI.toast('Lan đã có yêu cầu mở.'); const res = C.createRequest('U2', { expert: e, pkg: 'PK1', topic: 'Quan hệ', need: 'Mình muốn hiểu vì sao hay mệt khi làm việc nhóm và nên thử gì trong tháng tới.', share: false }); UI.toast(res.err || 'Đã tạo yêu cầu mẫu của Lan.'); UI.render(true); },
    'sim-grab'() {
      const o = S().offers.find(x => x.current && x.status === 'mo'); if (!o) return UI.toast('Chưa có đề nghị đang mở.'); const sl = o.slots[0], p = o.pkg;
      S().bookings.push({ id: C.nid('b'), req: 'r-sim', offer: 'o-sim', offerVer: 1, client: 'U2', expert: o.expert, pkg: p, start: sl, end: sl + p.durationMin * B.MIN, status: 'da_xac_nhan', price: 0, confirmedAt: C.now(), basis: { sentAt: C.now(), common: C.now(), ver: 1 }, handover: { required: p.items.slice(), delivered: {}, due: sl + p.durationMin * B.MIN + p.dueDays * 24 * H }, sim: true }); C.save(); UI.toast('Một khách khác vừa chốt giờ ' + B.fmtShort(sl) + ' (giả lập).'); UI.render(true); },
    'ex-toggle'() { S().expert.E1.active = !S().expert.E1.active; C.save(); UI.render(true); },
    'ex2-toggle'() { S().expert.E2.active = !S().expert.E2.active; C.save(); UI.render(true); },
    lock() { const u = C.user(); if (!u) return; S().locked = S().locked || {}; S().locked[u.id] = !S().locked[u.id]; C.save(); UI.render(true); },
    paid() { S().flags.paidSim = !S().flags.paidSim; C.save(); UI.render(true); },
    'src-edit'() { C.editComment('c1', 'Mình đã sửa ý: ánh sáng phòng ngủ có thể quan trọng, nhưng giờ ngủ không đều cũng ảnh hưởng. Bạn thử ghi lại giờ ngủ trong hai tuần.'); UI.render(true); },
    'src-del'() { C.setCommentStatus('c1', 'deleted'); UI.render(true); },
    'src-viol'() { C.setCommentStatus('c1', 'removed'); UI.render(true); },
    'src-priv'() { C.setCommentStatus('c1', 'private'); UI.render(true); },
    'src-revoke'() { const u = C.user(); if (!u) return UI.toast('Đăng nhập một vai khách trước.'); C.revoke(u.id, 'comment', 'c1'); UI.render(true); },
    'src-restore'() { S().revoked = []; const c = S().comments.find(x => x.id === 'c1'); c.status = 'live'; C.save(); C.sweep(); UI.toast('Đã khôi phục bình luận. Phần đã che ở ghi chú và phiên AI không sống lại.'); UI.render(true); },
    'art-edit'() { const a = D.ARTICLES[0]; S().article.ver.a1 = (S().article.ver.a1 || 1) + 1; S().article.paras = S().article.paras || {}; C.save(); UI.toast('Bài a1 đã được sửa (bản ' + S().article.ver.a1 + '). Các đoạn trích bản cũ sẽ báo mất trích dẫn.'); UI.render(true); },
    'ai-fail'() { S().flags.aiFailNext = !S().flags.aiFailNext; C.save(); },
    budget() { S().flags.budgetPaused = !S().flags.budgetPaused; C.save(); UI.render(true); },
    quota() { const u = C.user(); if (u) S().quota[u.id] = { day: C.dayKey(), n: C.QUOTA }; C.save(); UI.render(true); },
    quota0() { const u = C.user(); if (u) delete S().quota[u.id]; C.save(); UI.render(true); },
    expire() { C.expire(); dlg().close(); UI.go('#/dang-nhap?ve=' + encodeURIComponent(location.hash)); UI.render(); },
    'co-conf'() { S().coord.conflict = !S().coord.conflict; C.save(); UI.render(true); },
    'co-back'() { S().coord.noBackup = !S().coord.noBackup; C.save(); UI.render(true); },
    'cat-fix'() { const u = C.user(); const c = u && S().charts.find(x => x.owner === u.id && x.status === 'hien_hanh'); if (!c) return UI.toast('Tài khoản này chưa có lá số đã lưu.'); c.status = 'da_dinh_chinh'; const n = C.saveChart(u.id, { label: c.label + ' (đính chính)', method: c.method, summary: c.summary.concat(['Đã đính chính sai số bởi CAT']), reason: 'cat_dinh_chinh', parent: null }); n.ver = c.ver + 1; n.parent = c.id; C.notify(u.id, 'CAT đã đính chính một lá số bạn lưu', '#/ho-so/la-so', 'fix-' + c.id); C.save(); UI.render(true); },
    'reset-me'() { const u = C.user(); if (!u) return UI.toast('Chưa đăng nhập vai nào.'); dlg().close(); UI.confirm('Đặt lại dữ liệu của ' + u.name + '?', '<p><b>Phạm vi:</b> xóa ghi chú, phiên Hỏi AI, lá số, yêu cầu, lịch, thông báo và bản nháp của riêng ' + esc(u.name) + '. Dữ liệu của tài khoản khác và nội dung công khai của người khác giữ nguyên.</p>', 'Đặt lại', () => { C.reset(u.id); UI.toast('Đã đặt lại dữ liệu của ' + u.name + '.'); UI.render(); }, true); },
    'reset-all'() { dlg().close(); UI.confirm('Đặt lại toàn bộ dữ liệu mẫu?', '<p><b>Phạm vi:</b> xóa mọi thứ trong bản thử này (mọi tài khoản, vai, đồng hồ thử) và nạp lại dữ liệu mẫu ban đầu. Không ảnh hưởng gì ngoài trình duyệt này.</p>', 'Đặt lại tất cả', () => { C.reset('all'); UI.resetWho(); location.hash = '#/kham-pha'; UI.toast('Đã đặt lại toàn bộ.'); UI.render(); }, true); }
  };
  function setNow(ms) { S().clockH = (ms - Date.now()) / H; C.save(); UI.render(true); }
  function dueB() { const t = S().bookings.filter(x => ['da_dien_ra', 'da_xac_nhan'].includes(x.status)).sort((a, c) => a.handover.due - c.handover.due)[0]; if (!t) UI.toast('Chưa có lịch đang chờ bàn giao.'); return t; }
  UI.acts['lab-open'] = () => { fill(); dlg().showModal(); };
  UI.LAB = LAB;
})(self);
