/* CAT Studio · vai Chuyên gia và vai Điều phối (A1). Chỉ vào được khi đã chuyển vai trong Khu thử nghiệm. */
(function (root) {
  'use strict';
  const C = root.CAT, UI = root.CATUI, D = C.D, B = C.B, esc = UI.esc, H = B.H;
  const S = () => C.state(), EX = ['chuyen-gia'], DP = ['dieu-phoi'];
  const EID = 'E1';
  const cName = id => C.nameOf(id);
  const SESS = { da_xac_nhan: 'Đã xác nhận', da_dien_ra: 'Buổi đã diễn ra', da_ban_giao: 'Đã bàn giao', can_kiem_tra: 'Cần kiểm tra', ket_thuc_khong_ban_giao: 'Kết thúc không bàn giao' };

  UI.route('cg/yeu-cau', EX, () => {
    const l = S().requests.filter(r => r.expert === EID);
    const need = l.filter(r => ['cho_phan_hoi', 'lam_ro'].includes(r.status) || (r.status === 'cho_phan_hoi'));
    const card = r => '<a class="card tile" href="#/cg/yeu-cau/' + r.id + '"><div class="row between"><b>' + esc(cName(r.client)) + ' · ' + esc(C.pkgOf(EID, r.pkg).name) + '</b>' + UI.stChip(r) + '</div><p class="sm">' + esc(r.topic) + ' · phản hồi trước ' + B.fmtShort(r.respondDue) + '</p></a>';
    return '<h1 id="h1" tabindex="-1">Yêu cầu của khách</h1>' + UI.note('Bạn là <b>chuyên gia ' + esc(cName(EID)) + '</b> (vai thử). Yêu cầu của khách <b>chưa tạo nghĩa vụ</b> cho bạn cho tới khi hai bên đồng thuận lịch.', 'pub') +
      (l.length ? '<h2>Cần bạn</h2>' + (need.length ? need.map(card).join('') : '<p class="mut">Không có yêu cầu nào đang chờ bạn.</p>') + '<h2>Khác</h2>' + (l.filter(r => !need.includes(r)).map(card).join('') || '<p class="mut">Không có.</p>') : UI.empty('Chưa có yêu cầu nào. Khi khách gửi yêu cầu, bạn sẽ thấy ở đây. Khu thử nghiệm có thể tạo yêu cầu mẫu.'));
  });
  UI.route('cg/yeu-cau/:id', EX, (rt, id) => {
    const r = S().requests.find(x => x.id === id && x.expert === EID); if (!r) return UI.neutral();
    const pk = C.pkgOf(EID, r.pkg), open = ['cho_phan_hoi', 'lam_ro', 'de_nghi', 'de_nghi_het_han'].includes(r.status), offers = S().offers.filter(o => o.req === id), cur = offers.filter(o => o.current && o.status === 'mo')[0];
    let act = '';
    if (open) {
      const free = C.freeSlotsFor(EID, r.pkg), prep = C.prepOf(EID, r.pkg), chosen = (C.draft('offer:' + id) || []);
      const days = {}; free.forEach(s => { const k = B.fmtDate(s); (days[k] = days[k] || []).push(s); });
      act = '<section class="card"><h2>Gửi đề nghị lịch</h2>' + (free.length ? '<p class="sm">Chọn tối đa 3 giờ. Cần ' + prep / 60 + ' giờ chuẩn bị. Giờ đã có lịch, thiếu thời gian chuẩn bị hoặc hết suất trả bài ngày đó không hiện.</p>' + Object.keys(days).slice(0, 4).map(k => '<p><b>' + k + '</b></p><div class="row">' + days[k].map(s => '<label class="slot" style="margin:2px"><input type="checkbox" name="oslot" value="' + s + '"' + (chosen.includes(s) ? ' checked' : '') + '> ' + B.fmtTime(s) + '</label>').join('') + '</div>').join('') +
        UI.field('of-scope', 'Phạm vi và đầu ra (ngắn)', pk.summary, { ta: 1 }) + UI.field('of-note', 'Lời nhắn cho khách (tùy chọn)', '', { ta: 1 }) + '<div class="err-t" id="of-err" role="alert"></div><button class="btn acc" data-act="of-send" data-id="' + id + '">Gửi đề nghị' + (cur ? ' (bản ' + (cur.ver + 1) + ')' : '') + '</button>' : UI.note('Không còn giờ khả dụng trong 7 ngày tới với lịch, thời gian chuẩn bị và hạn mức hiện tại. Bạn có thể đổi cài đặt hoặc từ chối.', 'warn')) +
        '<h3 style="margin-top:16px">Hoặc</h3><div class="row"><button class="btn sec" data-act="of-clarify-open">Hỏi làm rõ (một lượt)</button><button class="btn danger" data-act="of-reject-open">Từ chối</button></div>' +
        (UI.exClar ? '<div class="card">' + UI.field('of-cq', 'Câu hỏi làm rõ', '', { ta: 1, hint: 'Chỉ để hiểu nhu cầu, chưa phải nhận việc.' }) + '<button class="btn sm2" data-act="of-clarify" data-id="' + id + '">Gửi câu hỏi</button></div>' : '') +
        (UI.exRej ? '<div class="card"><label for="of-rr">Lý do (khách thấy dạng trung tính)</label><select id="of-rr"><option value="khong_phu_hop">Không phù hợp phạm vi</option><option value="het_suc">Hiện chưa đủ sức nhận</option></select><button class="btn sm2 danger" data-act="of-reject" data-id="' + id + '">Xác nhận từ chối</button></div>' : '') + '</section>';
    }
    return '<p><a href="#/cg/yeu-cau">← Yêu cầu</a></p><div class="row between"><h1 id="h1" tabindex="-1">' + esc(cName(r.client)) + ' · ' + esc(pk.name) + '</h1>' + UI.stChip(r) + '</div>' +
      '<div class="card"><h3>Khách mô tả</h3><p>' + esc(r.need) + '</p><p class="sm">Chủ đề ' + esc(r.topic) + ' · bản ' + r.needVer + ' · ' + (r.share ? 'khách đồng ý chia sẻ hồ sơ cơ bản' : 'khách không chia sẻ hồ sơ (vẫn hợp lệ)') + '</p>' + (r.clarifyA ? '<p><b>Khách trả lời làm rõ:</b> ' + esc(r.clarifyA) + '</p>' : '') + '</div>' + act + '<h2>Diễn biến</h2><ol class="timeline">' + (r.events || []).map(e => '<li><b>' + UI.fmtTs(e.ts) + '</b> · ' + esc(e.text) + '</li>').join('') + '</ol>';
  });
  UI.acts['of-clarify-open'] = () => { UI.exClar = !UI.exClar; UI.render(true); };
  UI.acts['of-reject-open'] = () => { UI.exRej = !UI.exRej; UI.render(true); };
  document.addEventListener('change', e => { if (e.target.name === 'oslot') { const sel = [...document.querySelectorAll('input[name=oslot]:checked')]; if (sel.length > 3) { e.target.checked = false; UI.toast('Chỉ chọn tối đa 3 giờ.'); return; } C.draft('offer:' + location.hash.split('/').pop(), sel.map(x => +x.value)); } });
  UI.acts['of-send'] = d => {
    const sel = [...document.querySelectorAll('input[name=oslot]:checked')].map(x => +x.value), err = document.getElementById('of-err');
    const res = C.sendOffer(EID, d.id, sel, UI.v('of-note'), UI.v('of-scope')); if (res.err) { err.textContent = res.err; return; }
    C.draft('offer:' + d.id, null); UI.toast('Đã gửi đề nghị. Khách có tối đa 12 giờ để xem.'); UI.render();
  };
  UI.acts['of-clarify'] = d => { const t = UI.v('of-cq'); if (t.trim().length < 3) return; const r = C.askClarify(EID, d.id, t); if (r.err) UI.toast(r.err); UI.exClar = false; UI.render(true); };
  UI.acts['of-reject'] = d => { C.reject(EID, d.id, UI.v('of-rr')); UI.exRej = false; UI.toast('Đã từ chối. Không có lịch hay nghĩa vụ nào được tạo.'); UI.render(true); };

  UI.route('cg/lich', EX, () => {
    const l = S().bookings.filter(b => b.expert === EID);
    return '<h1 id="h1" tabindex="-1">Lịch của bạn</h1>' + (l.length ? l.map(b => {
      const hs = B.handoverState(b.handover, C.now()), after = ['da_dien_ra', 'da_ban_giao'].includes(b.status);
      return '<section class="card"><div class="row between"><b>' + esc(cName(b.client)) + ' · ' + esc(b.pkg.name) + '</b>' + UI.chip(SESS[b.status], b.status === 'da_xac_nhan' ? 'ok' : 'warn') + '</div><p>' + B.fmt(b.start) + '</p><p class="sm">Hạn bàn giao ' + B.fmt(b.handover.due) + '</p>' +
        (after ? '<h3>Bàn giao</h3>' + b.handover.required.map(k => { const dl = b.handover.delivered[k]; return '<div class="row between"><span>' + esc(k) + ': ' + (!dl ? 'chưa gửi' : dl.ok ? 'đã gửi' : dl.wrong ? 'gửi nhầm người' : 'tệp lỗi') + '</span>' + (dl && dl.ok ? '' : '<span class="row">' + UI.btn('Gửi đúng', 'dl', { b: b.id, k, m: 'ok' }, 'sm2') + UI.btn('Mô phỏng tệp lỗi', 'dl', { b: b.id, k, m: 'broken' }, 'sm2 sec') + UI.btn('Mô phỏng gửi nhầm', 'dl', { b: b.id, k, m: 'wrong' }, 'sm2 sec') + '</span>') + '</div>'; }).join('') : '') +
        (b.status === 'da_dien_ra' ? '<p>' + UI.btn('Không bàn giao được…', 'end-nh', { b: b.id }, 'sm2 sec') + '</p>' : '') + (b.status === 'can_kiem_tra' ? '<div class="note warn">Khách phản đối buổi này. Lịch ở trạng thái Cần kiểm tra; điều phối xem xét thủ công.</div>' : '') + (b.status === 'ket_thuc_khong_ban_giao' ? '<div class="note">Đã kết thúc không bàn giao. Lý do: ' + esc(b.endReason) + '</div>' : '') +
        (b.follow && !b.follow.a ? '<div class="note warn"><b>Khách hỏi làm rõ:</b> ' + esc(b.follow.q) + '<textarea id="fa-' + b.id + '"></textarea><button class="btn sm2" data-act="follow-ans" data-b="' + b.id + '">Trả lời</button></div>' : b.follow ? '<p class="sm">Đã trả lời làm rõ.</p>' : '') + '</section>';
    }).join('') : UI.empty('Chưa có lịch nào được xác nhận.'));
  });
  UI.acts['end-nh'] = d => UI.confirm('Kết thúc không bàn giao', '<p>Dùng khi thiếu căn cứ hoặc người dùng đã thu hồi quyền chia sẻ. Lịch sẽ không được ghi là “Đã bàn giao” và người dùng được báo kèm lý do.</p><label for="en-r">Lý do</label><select id="en-r">' + Object.keys(C.END_REASONS).map(k => '<option value="' + k + '">' + esc(C.END_REASONS[k]) + '</option>').join('') + '</select><label for="en-n">Ghi chú thêm (không bắt buộc)</label><textarea id="en-n"></textarea>', 'Kết thúc không bàn giao', () => { const r = C.endNoHandover(EID, d.b, UI.v('en-r'), UI.v('en-n')); UI.toast(r.err || 'Đã kết thúc không bàn giao và báo người dùng.'); UI.render(true); }, true);
  UI.acts.dl = d => { C.deliver(d.b, d.k, d.m !== 'broken', d.m === 'wrong'); UI.render(true); };
  UI.acts['follow-ans'] = d => { const b = S().bookings.find(x => x.id === d.b); b.follow.a = UI.v('fa-' + d.b).trim() || '(đã trả lời)'; C.notify(b.client, 'Chuyên gia đã trả lời làm rõ', '#/lich-hen/' + b.req, 'fa-' + b.id); C.save(); UI.render(true); };
  UI.route('cg/vu-viec', EX, () => {
    const l = S().cases.filter(k => k.assignee === EID);
    return '<h1 id="h1" tabindex="-1">Vụ việc được giao</h1>' + (l.length ? l.map(k => { const b = S().bookings.find(x => x.id === k.booking); const miss = b.handover.required.filter(i => !(b.handover.delivered[i] && b.handover.delivered[i].ok));
      return '<section class="card"><div class="row between"><b>Vụ ' + esc(k.id) + ' · ' + esc(k.type) + '</b>' + UI.chip(k.status, 'warn') + '</div><p>' + esc(k.text) + '</p><p class="sm">Mục còn thiếu: ' + (miss.join(', ') || 'không') + '</p>' + (miss.length ? UI.btn('Bổ sung các mục còn thiếu', 'supp', { k: k.id }) : (k.status === 'da_bo_sung' ? '<p class="sm">Đã bổ sung. Chờ khách xác nhận, chuyên gia không tự đóng vụ.</p>' : '')) + '</section>'; }).join('') : UI.empty('Chưa có vụ việc nào được giao cho bạn.'));
  });
  UI.acts.supp = d => { const k = S().cases.find(x => x.id === d.k), b = S().bookings.find(x => x.id === k.booking); if (['can_kiem_tra', 'ket_thuc_khong_ban_giao'].includes(b.status)) { UI.toast('Lịch này đang Cần kiểm tra hoặc đã kết thúc không bàn giao nên chưa gửi bổ sung.'); return; } b.handover.required.forEach(i => { if (!(b.handover.delivered[i] && b.handover.delivered[i].ok)) C.deliver(b.id, i, true, false); }); k.status = 'da_bo_sung'; C.ev(k, EID, 'Chuyên gia đã bổ sung các mục còn thiếu. Chờ khách xác nhận.'); C.notify(k.client, 'Chuyên gia đã bổ sung bàn giao', '#/lich-hen/' + k.booking, 'supp-' + k.id); C.save(); UI.render(true); };
  UI.route('cg/cai-dat', EX, () => {
    const ex = S().expert[EID];
    return '<h1 id="h1" tabindex="-1">Cài đặt nhận lịch</h1>' + UI.note('Đổi cài đặt <b>không đổi</b> lịch đã chốt. Chỉ áp cho đề nghị và lịch mới.', 'pub') + '<div class="card"><label><input type="checkbox" id="st-active"' + (ex.active ? ' checked' : '') + ' data-act="st-active"> Đang nhận yêu cầu mới</label>' +
      '<h3>Thời gian chuẩn bị theo gói (phút)</h3>' + D.EXPERTS[EID].pkgs.map(p => '<label for="pr-' + p.id + '">' + esc(p.name) + '</label><input type="number" id="pr-' + p.id + '" value="' + C.prepOf(EID, p.id) + '" min="0" step="30" data-act="st-prep" data-p="' + p.id + '">').join('') +
      '<label for="st-cap">Trần số đầu ra mỗi ngày phải giao</label><input type="number" id="st-cap" min="1" max="10" value="' + ex.capPerDay + '" data-act="st-cap"><label for="st-gap">Khoảng trống giữa hai buổi</label><select id="st-gap" data-act="st-gap"><option value="0"' + (ex.gapMin === 0 ? ' selected' : '') + '>0 phút (mặc định)</option><option value="15"' + (ex.gapMin === 15 ? ' selected' : '') + '>15 phút (tôi chủ động chọn)</option></select><p class="sm">Thời gian báo trước (chuẩn bị) tách khỏi khoảng trống giữa hai buổi.</p></div>';
  });
  document.addEventListener('change', e => { const a = e.target.dataset && e.target.dataset.act; if (!a || !a.startsWith('st-')) return; const ex = S().expert[EID];
    if (a === 'st-active') ex.active = e.target.checked; if (a === 'st-prep') ex.prep[e.target.dataset.p] = Math.max(0, +e.target.value || 0); if (a === 'st-cap') ex.capPerDay = Math.max(1, +e.target.value || 1); if (a === 'st-gap') ex.gapMin = +e.target.value; C.save(); UI.toast('Đã lưu cài đặt. Lịch đã chốt không đổi.'); });
  UI.route('cg/thong-bao', EX, () => UI.notifPage('cg/thong-bao'));

  /* ---------- Điều phối A1 ---------- */
  const CT = { thieu: 'Nhận thiếu mục', hong: 'Tệp hỏng', sai: 'Gửi nhầm hoặc sai nội dung', khac: 'Khác' };
  UI.route('dp', DP, () => {
    S().notifs.forEach(n => { if (n.to === 'A1') n.read = true; });
    const l = S().cases.filter(k => k.status !== 'dong'), c = S().coord;
    return '<h1 id="h1" tabindex="-1">Hàng việc điều phối</h1>' + UI.note('<b>Điều phối không thể:</b> nhận lịch thay chuyên gia, xác nhận tiền thủ công, hoàn tiền, ép tạo lịch, xem hồ sơ riêng của khách, tự đóng vụ liên quan chính mình.', 'warn') +
      (l.length ? l.map(k => { const unowned = !k.owner, over = unowned && C.now() > C.rootCaseDue(k);
        return '<a class="card tile" href="#/dp/' + k.id + '"><div class="row between"><b>Vụ ' + esc(k.id) + ' · ' + esc(CT[k.type]) + '</b>' + UI.chip(unowned ? (c.noBackup ? 'Chờ phân công' : 'Chưa ai nhận') : k.status, unowned ? 'warn' : 'ok') + '</div><p class="sm">Mở ' + UI.rel(k.openedAt) + (unowned ? ' · mốc chuyển cấp ' + B.fmtShort(C.rootCaseDue(k)) + (over ? ' (đã quá)' : '') : '') + '</p></a>'; }).join('') : UI.empty('Hàng việc trống. Khi khách báo vấn đề bàn giao, vụ việc hiện ở đây.'));
  });
  UI.route('dp/:id', DP, (rt, id) => {
    const k = S().cases.find(x => x.id === id); if (!k) return UI.neutral(); const b = S().bookings.find(x => x.id === k.booking), co = S().coord, over = !k.owner && C.now() > C.rootCaseDue(k);
    if (co.conflict) return '<p><a href="#/dp">← Hàng việc</a></p><h1 id="h1" tabindex="-1">Vụ ' + esc(k.id) + '</h1>' + UI.note('<b>Bạn có liên quan tới vụ này</b> nên không thể đọc nội dung hay tự xử lý. Chỉ có thể chuyển cấp.', 'err') + (k.escalated ? '<p class="chip ok">Đã chuyển cấp</p>' : UI.btn('Chuyển cấp', 'dp-esc', { k: id }));
    return '<p><a href="#/dp">← Hàng việc</a></p><div class="row between"><h1 id="h1" tabindex="-1">Vụ ' + esc(k.id) + ' · ' + esc(CT[k.type]) + '</h1>' + UI.chip(k.status, 'warn') + '</div>' +
      '<div class="card"><p>Lịch: ' + B.fmt(b.start) + ' · gói ' + esc(b.pkg.name) + '</p><p>Hạn bàn giao: ' + B.fmt(b.handover.due) + '</p><p class="sm">Điều phối chỉ thấy mã và mốc tối thiểu. Không có hồ sơ riêng hay nội dung tư vấn.</p></div>' +
      (k.owner ? '<p>Người nhận: <b>' + esc(cName(k.owner)) + '</b>' + (k.assignee ? ' · đã chuyển cho ' + esc(cName(k.assignee)) : '') + (k.nextUpdate ? ' · cập nhật tiếp theo ' + B.fmt(k.nextUpdate) : '') + '</p>' : (co.noBackup ? UI.note('<b>Chờ phân công.</b> Không có người thay. Mốc chuyển cấp ' + B.fmt(C.rootCaseDue(k)) + '. Phần không vận hành được bị chặn nhận mới.', 'warn') : '')) +
      '<div class="row">' + (!k.owner ? UI.btn('Nhận việc', 'dp-take', { k: id }) : '') + (k.owner && !k.assignee ? UI.btn('Chuyển cho chuyên gia đủ thẩm quyền', 'dp-assign', { k: id }) : '') + (k.owner ? UI.btn('Ghi cập nhật tiếp theo (+2 giờ)', 'dp-next', { k: id }, 'sec') + UI.btn('Thông báo tình trạng cho khách', 'dp-notify', { k: id }, 'sec') : '') + ((k.owner || over) && !k.escalated ? UI.btn('Chuyển cấp', 'dp-esc', { k: id }, 'sec') : '') + '</div>' +
      '<h2>Diễn biến</h2><ol class="timeline">' + k.events.map(e => '<li><b>' + UI.fmtTs(e.ts) + '</b> · ' + esc(e.text) + '</li>').join('') + '</ol>';
  });
  const cs = id => S().cases.find(x => x.id === id);
  UI.acts['dp-take'] = d => { const k = cs(d.k); k.owner = 'A1'; k.status = 'dang_xu_ly'; C.ev(k, 'A1', 'Điều phối nhận việc.'); C.save(); UI.render(true); };
  UI.acts['dp-assign'] = d => { const k = cs(d.k); const ex = k.expert || 'E1'; k.assignee = ex; C.ev(k, 'A1', 'Chuyển cho chuyên gia ' + cName(ex) + ' (người có lịch hẹn này) để bổ sung. Điều phối không tự bàn giao thay.'); C.notify(ex, 'Có vụ việc được giao', '#/cg/vu-viec', 'asg-' + k.id); C.save(); UI.render(true); };
  UI.acts['dp-next'] = d => { const k = cs(d.k); k.nextUpdate = C.now() + 2 * H; C.ev(k, 'A1', 'Ghi lần cập nhật tiếp theo: ' + B.fmt(k.nextUpdate)); C.save(); UI.render(true); };
  UI.acts['dp-notify'] = d => { const k = cs(d.k); C.notify(k.client, 'Vụ việc của bạn đang được xử lý', '#/lich-hen/' + k.booking, 'st-' + k.id + '-' + (k.events.length)); C.ev(k, 'A1', 'Thông báo tình trạng cho khách.'); C.save(); UI.render(true); };
  UI.acts['dp-esc'] = d => { const k = cs(d.k); k.escalated = true; C.ev(k, 'A1', 'Chuyển cấp.'); C.save(); UI.toast('Đã chuyển cấp.'); UI.render(true); };
})(self);
