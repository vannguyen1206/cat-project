/* CAT Studio · Chuyên gia, yêu cầu đặt lịch, Lịch hẹn (khách). Thứ tự bắt buộc: yêu cầu → phản hồi → đồng thuận lịch → (mua nếu có). */
(function (root) {
  'use strict';
  const C = root.CAT, UI = root.CATUI, D = C.D, B = C.B, esc = UI.esc, ALL = UI.ALL, CUS = UI.CUS;
  const S = () => C.state(), me = () => C.user();
  const tuId = v => /^n\d+$/.test(v || '') ? v : null;
  const TOPICS = ['Công việc', 'Quan hệ', 'Thói quen', 'Giấc ngủ', 'Thần số học', 'Chung'];
  const ST = { het_hieu_luc: ['Hết hiệu lực vì chuyên gia ngừng nhận', 'warn'], cho_phan_hoi: ['Chờ chuyên gia phản hồi', 'warn'], lam_ro: ['Chuyên gia cần bạn làm rõ', 'warn'], de_nghi: ['Có đề nghị lịch, chờ bạn chọn', 'pub'], da_chot: ['Đã xác nhận lịch', 'ok'], tu_choi: ['Chuyên gia chưa nhận được yêu cầu', 'err'], het_han: ['Yêu cầu hết hạn', 'err'], de_nghi_het_han: ['Đề nghị hết hạn', 'err'], rut: ['Bạn đã rút yêu cầu', ''] };
  const stChip = r => { const x = ST[r.status] || [r.status, '']; return UI.chip(x[0], x[1]); };
  UI.stChip = stChip; UI.TOPICS = TOPICS;
  const SESS = { da_xac_nhan: 'Đã xác nhận', da_dien_ra: 'Buổi đã diễn ra, chờ bàn giao', da_ban_giao: 'Đã bàn giao', can_kiem_tra: 'Cần kiểm tra', ket_thuc_khong_ban_giao: 'Kết thúc không bàn giao' };

  UI.route('chuyen-gia', ALL, (r) => {
    const tu = tuId(r.q.get('tu'));
    return '<h1 id="h1" tabindex="-1">Chuyên gia</h1>' + (tu ? UI.note('Bạn đến từ một ghi chú riêng. <b>Không có gì từ ghi chú được gửi đi.</b> Ở bước gửi yêu cầu, bạn tự viết hoặc chọn đoạn muốn gửi và xem trước.', 'priv') : '') + UI.note('Cách đặt lịch: bạn gửi yêu cầu, chuyên gia xem rồi phản hồi (có thể đề nghị giờ khác), hai bên thống nhất giờ, rồi mới có lịch. <b>Không có nút mua trước.</b> Gói trong bản thử là 0 đồng.', 'pub') +
      '<div class="grid g2">' + Object.values(D.EXPERTS).map(e => '<a class="card tile" href="#/chuyen-gia/' + e.id + (tu ? '?tu=' + tu : '') + '"><h3>' + esc(e.name) + '</h3><p>' + esc(e.headline) + '</p><p class="sm">' + e.pkgs.length + ' gói · ' + (S().expert[e.id].active ? 'đang nhận yêu cầu' : 'tạm ngưng nhận yêu cầu') + '</p>' + UI.chip('Hồ sơ mẫu', 'sim') + '</a>').join('') + '</div>';
  });
  UI.route('chuyen-gia/:id', ALL, (r, id) => {
    const e = D.EXPERTS[id]; if (!e) return UI.neutral(); const tu = tuId(r.q.get('tu')), act = S().expert[id].active;
    return '<p><a href="#/chuyen-gia">← Chuyên gia</a></p><h1 id="h1" tabindex="-1">' + esc(e.name) + '</h1><p>' + esc(e.bio) + '</p>' + UI.chip('Hồ sơ mẫu, nội dung giả', 'sim') + (act ? '' : UI.note('Chuyên gia này tạm ngưng nhận yêu cầu mới.', 'warn')) +
      UI.note('Mỗi gói: gửi yêu cầu trước, chuyên gia phản hồi, hai bên thống nhất giờ. Gửi yêu cầu không tạo nghĩa vụ cho chuyên gia và chưa tạo lịch.', 'pub') +
      e.pkgs.map(p => '<article class="card"><h3>' + esc(p.name) + '</h3><p>' + esc(p.summary) + '</p><p class="sm">Buổi ' + p.durationMin + ' phút · ' + p.outputs + ' đầu ra · giao trong ' + p.dueDays + ' ngày · một lượt hỏi làm rõ trong ' + p.clarifyDays + ' ngày sau khi giao đủ · giá bản thử: 0 đồng</p><p>' + (act ? '<a class="btn" href="#/chuyen-gia/' + id + '/yeu-cau?goi=' + p.id + (tu ? '&tu=' + tu : '') + '">Gửi yêu cầu cho gói này</a>' : '<button class="btn" disabled>Chưa nhận yêu cầu</button>') + '</p></article>').join('');
  });
  // các lối mua tắt: không có bước mua trước đồng thuận
  ['mua', 'mua/:p', 'chuyen-gia/:e/mua', 'chuyen-gia/:e/goi/:p/mua', 'thanh-toan'].forEach(p => UI.route(p, ALL, () => '<div class="card narrow"><h1 id="h1" tabindex="-1">Chưa có bước mua trước</h1><p>CAT chỉ mở bước xác nhận gói <b>sau khi</b> bạn và chuyên gia đã thống nhất giờ. Hãy gửi yêu cầu để bắt đầu.</p>' + UI.a('Chọn chuyên gia và gửi yêu cầu', '#/chuyen-gia') + '</div>'));

  const reqDraft = eid => C.draft('req:' + eid) || {};
  UI.route('chuyen-gia/:id/yeu-cau', CUS, (r, id) => {
    const e = D.EXPERTS[id]; if (!e) return UI.neutral(); const u = me();
    const dr = reqDraft(id), goi = (e.pkgs.some(p => p.id === (dr.pkg || r.q.get('goi'))) ? (dr.pkg || r.q.get('goi')) : e.pkgs[0].id), tu = tuId(r.q.get('tu'));
    if (!S().expert[id].active) return '<div class="card"><h1 id="h1" tabindex="-1">Chuyên gia chưa nhận yêu cầu</h1><p>Chuyên gia này tạm ngưng nhận yêu cầu mới.</p>' + UI.a('Xem chuyên gia khác', '#/chuyen-gia') + '</div>';
    const open = C.openRequest(u.id, id, dr.topic || TOPICS[0]);
    const pre = dr.step === 'preview', note = tu ? S().notes.find(n => n.id === tu && n.owner === u.id) : null;
    if (pre) return '<h1 id="h1" tabindex="-1">Xem trước yêu cầu</h1>' + UI.note('<b>Đây là toàn bộ nội dung chuyên gia sẽ nhận.</b> Chưa gửi. Chưa có lịch, chưa có thanh toán.', 'pub') + '<div class="card"><p><b>Gói:</b> ' + esc(C.pkgOf(id, goi).name) + ' · ' + esc(dr.topic) + '</p><p>' + esc(dr.need).replace(/\n/g, '<br>') + '</p><p class="sm">Hồ sơ: ' + (dr.share ? 'bạn đồng ý chia sẻ phần hồ sơ cơ bản' : 'không chia sẻ') + '. Ghi chú, lá số và hội thoại AI không được gửi.</p></div>' +
      '<div class="row"><button class="btn acc" data-act="req-send" data-e="' + id + '">Gửi yêu cầu</button><button class="btn sec" data-act="req-back" data-e="' + id + '">Sửa lại</button></div>';
    return '<p><a href="#/chuyen-gia/' + id + '">← ' + esc(e.name) + '</a></p><h1 id="h1" tabindex="-1">Gửi yêu cầu cho ' + esc(e.name) + '</h1>' + UI.note('Gửi yêu cầu <b>không</b> thu tiền, <b>không</b> giữ giờ và không tạo nghĩa vụ cho chuyên gia. Chuyên gia có thể phản hồi, hỏi làm rõ, đề nghị giờ khác hoặc từ chối.', 'pub') +
      (note ? UI.note('Bạn đến từ ghi chú “' + esc(note.title) + '”. Chưa có gì được đưa vào yêu cầu. <button class="link" data-act="req-fill-note" data-e="' + id + '" data-n="' + tu + '">Đưa chữ do tôi tự viết trong ghi chú vào ô mô tả (tôi sẽ xem và sửa)</button>', 'priv') : '') +
      (open ? UI.note('Bạn đã có một yêu cầu đang mở cho chủ đề này. <a href="#/lich-hen/' + open.id + '">Mở yêu cầu đó để sửa</a>. Mỗi chủ đề chỉ có một yêu cầu mở với mỗi chuyên gia.', 'warn') : '') +
      '<label for="rq-pkg">Gói</label><select id="rq-pkg" data-draft="req:' + id + '.pkg">' + e.pkgs.map(p => '<option value="' + p.id + '"' + (p.id === goi ? ' selected' : '') + '>' + esc(p.name) + '</option>').join('') + '</select>' +
      '<label for="rq-topic">Chủ đề</label><select id="rq-topic" data-draft="req:' + id + '.topic">' + TOPICS.map(t => '<option' + (t === (dr.topic || TOPICS[0]) ? ' selected' : '') + '>' + t + '</option>').join('') + '</select>' +
      UI.field('rq-need', 'Bạn muốn nhờ chuyên gia giúp điều gì? (tự viết)', dr.need || '', { ta: 1, draft: 'req:' + id + '.need', hint: 'Ít nhất 20 ký tự. Đừng đưa thông tin nhạy cảm không cần thiết.' }) +
      '<label style="font-weight:400"><input type="checkbox" id="rq-share" data-draft="req:' + id + '.share"' + (dr.share ? ' checked' : '') + '> Tôi đồng ý chia sẻ phần hồ sơ cơ bản (không bắt buộc, vẫn gửi được nếu không chọn)</label>' +
      '<p style="margin-top:14px"><button class="btn" data-act="req-preview" data-e="' + id + '"' + (open ? ' disabled' : '') + '>Xem trước</button></p>';
  });
  const draftSet2 = C.draft;
  C.draft = function (key, v) { const m = /^(req:[^.]+)\.(.+)$/.exec(key); if (m) { const o = draftSet2(m[1]) || {}; if (v === undefined) return o[m[2]]; o[m[2]] = v; return draftSet2(m[1], o); } return draftSet2(key, v); };
  document.addEventListener('change', e => { if (e.target.id === 'rq-topic' || e.target.id === 'rq-pkg') { const need = document.getElementById('rq-need'); if (need) C.draft('req:' + location.hash.split('/')[2].split('?')[0] + '.need', need.value); UI.render(true); } });
  UI.acts['req-fill-note'] = d => { const n = S().notes.find(x => x.id === d.n); const o = C.draft('req:' + d.e) || {}; o.need = n.own || ''; C.draft('req:' + d.e, o); UI.render(true); UI.toast('Đã đưa chữ do bạn tự viết vào ô mô tả. Xem và sửa trước khi gửi.'); };
  UI.acts['req-preview'] = d => {
    const o = C.draft('req:' + d.e) || {}; o.need = UI.v('rq-need'); o.pkg = UI.v('rq-pkg'); o.topic = UI.v('rq-topic'); o.share = UI.v('rq-share'); UI.errs = {};
    if (o.need.trim().length < 20) UI.errs['rq-need'] = 'Mô tả cần ít nhất 20 ký tự để chuyên gia hiểu bạn cần gì.';
    if (UI.errs['rq-need']) { C.draft('req:' + d.e, o); UI.focus = 'rq-need'; UI.render(true); return; }
    o.step = 'preview'; C.draft('req:' + d.e, o); UI.render();
  };
  UI.acts['req-back'] = d => { const o = C.draft('req:' + d.e); o.step = 'edit'; C.draft('req:' + d.e, o); UI.render(); };
  UI.acts['req-send'] = d => {
    const u = me(), o = C.draft('req:' + d.e) || {}; if (!u) return;
    const res = C.createRequest(u.id, { expert: d.e, pkg: o.pkg, topic: o.topic, need: o.need, share: o.share, prev: o.prev });
    if (res.err) { UI.toast(res.err); return; } UI.toast(res.dup ? 'Bạn đã có yêu cầu đang mở cho chủ đề này, CAT không tạo thêm.' : 'Đã gửi yêu cầu. Chuyên gia có tối đa 24 giờ để phản hồi.'); UI.go('#/lich-hen/' + res.id);
  };

  /* ---------- Lịch hẹn của khách ---------- */
  UI.route('lich-hen', CUS, () => {
    const u = me(), s = S(), rq = s.requests.filter(r => r.client === u.id), g = (f) => rq.filter(f);
    const item = r => '<a class="card tile" href="#/lich-hen/' + r.id + '"><div class="row between"><b>' + esc(D.EXPERTS[r.expert].name) + ' · ' + esc(C.pkgOf(r.expert, r.pkg).name) + '</b>' + stChip(r) + '</div><p class="sm">' + esc(r.topic) + ' · gửi ' + UI.rel(r.createdAt) + (['cho_phan_hoi'].includes(r.status) ? ' · chuyên gia phản hồi trước ' + B.fmtShort(r.respondDue) : '') + '</p></a>';
    const need = g(r => ['de_nghi', 'lam_ro'].includes(r.status)), wait = g(r => r.status === 'cho_phan_hoi'), done = g(r => r.status === 'da_chot'), end = g(r => ['tu_choi', 'het_han', 'de_nghi_het_han', 'rut'].includes(r.status));
    const sec = (t, l, empty) => '<h2>' + t + '</h2>' + (l.length ? l.map(item).join('') : '<p class="mut">' + empty + '</p>');
    return '<h1 id="h1" tabindex="-1">Lịch hẹn</h1>' + (!rq.length ? UI.empty('Bạn chưa gửi yêu cầu nào. Chọn một chuyên gia để bắt đầu: bạn gửi yêu cầu, chuyên gia phản hồi, hai bên thống nhất giờ.', UI.a('Xem chuyên gia', '#/chuyen-gia')) :
      sec('Cần bạn trả lời', need, 'Không có việc nào đang chờ bạn.') + sec('Đang chờ chuyên gia', wait, 'Không có.') + sec('Lịch đã xác nhận', done, 'Chưa có lịch.') + sec('Đã kết thúc', end, 'Không có.'));
  });
  function slotsDiff(o, all) {
    const prev = all.filter(x => x.req === o.req && x.ver === o.ver - 1)[0]; if (!prev) return '';
    const add = o.slots.filter(s => !prev.slots.includes(s)), del = prev.slots.filter(s => !o.slots.includes(s));
    return '<div class="note warn"><b>Thay đổi so với bản ' + prev.ver + ':</b> ' + (add.length ? 'thêm giờ ' + add.map(B.fmtShort).join(', ') + '. ' : '') + (del.length ? 'bỏ giờ ' + del.map(B.fmtShort).join(', ') + '. ' : '') + (!add.length && !del.length ? 'giờ giữ nguyên. ' : '') + (prev.scopeNote !== o.scopeNote ? 'phạm vi đổi. ' : '') + (prev.note !== o.note ? 'lời nhắn đổi.' : '') + '</div>';
  }
  function offerCard(r, o) {
    const now = C.now(), paid = S().flags.paidSim, hold = o.hold && !o.hold.done && now <= o.hold.expires;
    const rows = o.slots.map((sl, i) => { const d = o.dl.perSlot[i], lim = paid ? d.holdLatest : d.freeLatest, late = now > lim, gone = !late && o.status === 'mo' && !(hold && o.hold.start === sl) && !C.confirmChecks(o, sl, (me() || {}).id, paid ? 'hold' : 'free').ok, dead = late || gone;
      return '<label class="slot' + (dead ? ' dead' : '') + '"><input type="radio" name="slot" value="' + sl + '"' + (dead ? ' disabled' : '') + (hold && o.hold.start === sl ? ' checked' : '') + '> <b>' + B.fmt(sl) + '</b><br><span class="sm">' + (paid ? 'Bắt đầu giữ chỗ muộn nhất ' : 'Xác nhận miễn phí muộn nhất ') + B.fmt(lim) + (late ? ' · đã hết hạn' : gone ? ' · Giờ này không còn khả dụng.' : '') + '</span></label>'; }).join('');
    return '<section class="card" aria-label="Đề nghị lịch"><div class="row between"><h2>Đề nghị lịch · bản ' + o.ver + '</h2>' + (o.sim ? UI.SIM : '') + '</div>' + (o.sim ? UI.note('Đề nghị này do chuyên gia mẫu tạo bằng phản hồi giả lập.', 'warn') : '') + slotsDiff(o, S().offers) +
      '<p><b>' + esc(o.pkg.name) + '</b> · ' + o.pkg.durationMin + ' phút · ' + o.pkg.outputs + ' đầu ra · giá bản thử 0 đồng</p>' + (o.scopeNote ? '<p>Phạm vi: ' + esc(o.scopeNote) + '</p>' : '') + (o.note ? '<p>Lời nhắn của chuyên gia: ' + esc(o.note) + '</p>' : '') +
      '<p>Gửi lúc <b>' + B.fmt(o.sentAt) + '</b>. Hạn xem chung: <b>' + B.fmt(o.dl.common) + '</b>. Mỗi giờ có hạn riêng vì cần ' + (o.pkg.prepMin / 60) + ' giờ chuẩn bị.</p>' +
      '<fieldset style="border:0;padding:0"><legend><b>Chọn một giờ</b></legend>' + rows + '</fieldset><div class="err-t" id="offer-err" role="alert"></div>' +
      '<div class="row">' + (paid ? (hold ? '<button class="btn acc" data-act="offer-pay" data-o="' + o.id + '">Thanh toán (mô phỏng)</button> <span class="sm">Giữ chỗ tới ' + B.fmtTime(o.hold.expires) + '</span>' : '<button class="btn acc" data-act="offer-hold" data-o="' + o.id + '">Giữ chỗ 15 phút (mô phỏng có phí)</button>') : '<button class="btn acc" data-act="offer-confirm" data-o="' + o.id + '">Xác nhận gói 0 đồng</button>') + '<button class="btn danger" data-act="req-withdraw" data-id="' + r.id + '">Không chọn giờ nào, rút yêu cầu</button></div>' +
      '<p class="sm">Chưa có lịch cho tới khi bạn xác nhận ở đây và hệ thống kiểm lại giờ còn khả dụng. ' + (paid ? 'Nhánh có phí chỉ mô phỏng, không thu tiền thật.' : '') + '</p></section>';
  }
  const timeline = r => '<h2>Diễn biến</h2><ol class="timeline" aria-label="Diễn biến">' + (r.events || []).map(e => '<li><b>' + UI.fmtTs(e.ts) + '</b> · ' + esc(e.text) + '</li>').join('') + '</ol>';
  UI.route('lich-hen/:id', CUS, (rt, id) => {
    const u = me(), r = S().requests.find(x => x.id === id && x.client === u.id); if (!r) return UI.neutral();
    const ex = D.EXPERTS[r.expert], pk = C.pkgOf(r.expert, r.pkg), offers = S().offers.filter(o => o.req === id), cur = offers.filter(o => o.current && o.status === 'mo')[0], bk = S().bookings.find(b => b.req === id);
    let wait = '', body = '';
    if (r.status === 'cho_phan_hoi') wait = UI.note('<b>Đang chờ chuyên gia ' + esc(ex.name) + '.</b> Hạn phản hồi: ' + B.fmt(r.respondDue) + '. Sửa mô tả hoặc tải lại không làm hạn này dài thêm.', 'warn');
    if (r.status === 'lam_ro') wait = UI.note('<b>Đang chờ bạn.</b> Chuyên gia hỏi: “' + esc(r.clarifyQ) + '”. Hạn trả lời: ' + B.fmt(r.clarifyDue) + '. Đây mới là câu hỏi làm rõ, chưa phải nhận việc.', 'warn');
    if (r.status === 'de_nghi') wait = UI.note('<b>Đang chờ bạn chọn giờ</b> trước ' + B.fmt(cur.dl.common) + '.', 'pub');
    if (r.status === 'tu_choi') wait = UI.note('Chuyên gia chưa nhận được yêu cầu này. Không có lịch, không có khoản nào phát sinh. Bạn có thể gửi yêu cầu khác.', 'warn');
    if (r.status === 'het_han' || r.status === 'de_nghi_het_han') wait = UI.note('Không có lịch nào được tạo. Bạn có thể gửi yêu cầu mới trong cùng chủ đề, liên kết với yêu cầu này.', 'err');
    if (r.status === 'lam_ro') body += '<div class="card">' + UI.field('cl-a', 'Câu trả lời của bạn', '', { ta: 1 }) + '<button class="btn" data-act="clar-answer" data-id="' + id + '">Gửi câu trả lời</button></div>';
    if (r.status === 'de_nghi' && cur) body += offerCard(r, cur);
    if (['tu_choi', 'het_han', 'de_nghi_het_han', 'rut'].includes(r.status)) body += '<p>' + UI.btn('Gửi yêu cầu mới (liên kết yêu cầu này)', 'req-again', { id }) + '</p>';
    if (['cho_phan_hoi', 'lam_ro'].includes(r.status)) body += '<div class="card"><h3>Mô tả của bạn (bản ' + r.needVer + ')</h3>' + (UI.editReq === id ? '<textarea id="rq-edit">' + esc(r.need) + '</textarea><div class="row"><button class="btn sm2" data-act="req-edit-save" data-id="' + id + '">Lưu</button><button class="btn sm2 sec" data-act="req-edit" data-id="">Hủy</button></div>' : '<p>' + esc(r.need) + '</p>' + UI.link('Sửa mô tả', 'req-edit', { id })) + '</div><p>' + UI.btn('Rút yêu cầu', 'req-withdraw', { id }, 'danger') + '</p>';
    else body += '<div class="card"><h3>Mô tả của bạn</h3><p>' + esc(r.need) + '</p></div>';
    if (bk) body = bookingCard(bk, r) + body;
    return '<p><a href="#/lich-hen">← Lịch hẹn</a></p><div class="row between"><h1 id="h1" tabindex="-1">' + esc(ex.name) + ' · ' + esc(pk.name) + '</h1>' + stChip(r) + '</div><p class="sm">Chủ đề ' + esc(r.topic) + (r.prev ? ' · liên kết yêu cầu ' + esc(r.prev) : '') + ' · mã ' + esc(r.id) + '</p>' + wait + body + timeline(r);
  });
  function bookingCard(b, r) {
    const now = C.now(), hs = B.handoverState(b.handover, now), cs = S().cases.find(k => k.booking === b.id), after = ['da_dien_ra', 'da_ban_giao'].includes(b.status);
    const stateTxt = { chua_den_han: ['Chưa đến hạn bàn giao', ''], den_han: ['Đến hạn bàn giao', 'warn'], qua_han: ['Quá hạn bàn giao', 'err'], da_ban_giao: [hs.onTime ? 'Đã bàn giao đúng hạn' : 'Đã bàn giao, trễ hạn', hs.onTime ? 'ok' : 'warn'] }[hs.state];
    let h = '<section class="card" aria-label="Lịch đã xác nhận"><div class="row between"><h2>Lịch đã xác nhận</h2>' + UI.chip(SESS[b.status], b.status === 'da_xac_nhan' ? 'ok' : 'warn') + (b.needsHandling && b.status === 'da_xac_nhan' ? ' ' + UI.chip('Cần xử lý', 'warn') : '') + '</div><p><b>' + B.fmt(b.start) + '</b> · ' + b.pkg.durationMin + ' phút · 0 đồng (mô phỏng)</p><p class="sm">Căn cứ đồng thuận: đề nghị bản ' + b.offerVer + ' gửi lúc ' + B.fmt(b.basis.sentAt) + ', xác nhận lúc ' + B.fmt(b.confirmedAt) + '.</p>';
    if (after || b.status === 'da_xac_nhan') h += '<h3>Bàn giao</h3><p>' + UI.chip(stateTxt[0], stateTxt[1]) + ' <span class="sm">Hạn: ' + B.fmt(b.handover.due) + '</span></p><ul>' + b.handover.required.map(k => { const d = b.handover.delivered[k]; return '<li>' + esc(k) + ': ' + (!d ? '<span class="chip">Chưa nhận</span>' : d.ok ? '<span class="chip ok">Đã nhận · ' + UI.fmtTs(d.at) + '</span>' : '<span class="chip err">' + (d.wrong ? 'Gửi nhầm người' : 'Tệp không mở được') + '</span>') + '</li>'; }).join('') + '</ul>';
    if (after && hs.state !== 'da_ban_giao') h += '<p>' + UI.btn('Báo vấn đề với bàn giao', 'case-open', { b: b.id, id: r.id }, 'acc') + '</p>';
    if (b.status === 'da_ban_giao') {
      const fu = b.follow; h += '<div class="row"><span>Mức hài lòng (tách khỏi vụ việc):</span>' + [['hai_long', 'Hài lòng'], ['chua', 'Chưa hài lòng']].map(x => '<button class="btn sm2 sec" aria-pressed="' + (b.rating === x[0]) + '" data-act="rate" data-b="' + b.id + '" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>';
      const left = Math.max(...b.handover.required.map(k => b.handover.delivered[k].at)) + b.pkg.clarifyDays * 24 * H - now;
      h += (fu ? '<div class="note"><b>Câu hỏi làm rõ của bạn:</b> ' + esc(fu.q) + '<br>' + (fu.a ? '<b>Chuyên gia trả lời:</b> ' + esc(fu.a) : 'Đang chờ chuyên gia trả lời.') + '</div>' : (left > 0 ? '<label for="fu-q">Hỏi làm rõ một lần (còn ' + Math.ceil(left / (24 * H)) + ' ngày)</label><textarea id="fu-q"></textarea><button class="btn sm2" data-act="follow-ask" data-b="' + b.id + '">Gửi câu hỏi làm rõ</button>' : '<p class="sm">Đã hết thời hạn hỏi làm rõ.</p>')) + '<p>' + UI.btn('Lưu tổng kết vào ghi chú riêng', 'sum-save', { b: b.id }, 'sec') + '</p>';
    }
    if (b.status === 'can_kiem_tra') h += '<div class="note warn"><b>Cần kiểm tra.</b> Bạn đã phản đối rằng buổi này không diễn ra: “' + esc(b.dispute.text) + '”. Lịch sử gốc được giữ. Điều phối sẽ xem xét thủ công qua thông tin lịch tối thiểu.</div>';
    if (b.status === 'ket_thuc_khong_ban_giao') h += '<div class="note warn"><b>Kết thúc không bàn giao.</b> Lý do: ' + esc(b.endReason) + '. Lịch này không được ghi là “Đã bàn giao”. Bản thử không xử lý hoàn tiền hay khoản nào.</div>';
    if (['da_dien_ra', 'da_ban_giao'].includes(b.status)) { const left = b.end + C.DISPUTE_DAYS * 24 * H - now; h += left > 0 ? '<p class="sm">Nếu buổi này thực ra không diễn ra, bạn có thể phản đối trong ' + Math.ceil(left / (24 * H)) + ' ngày nữa. ' + UI.btn('Buổi này không diễn ra', 'dispute', { b: b.id }, 'sm2 sec') + '</p>' : '<p class="sm">Đã quá 7 ngày kể từ khi buổi kết thúc, không còn phản đối được việc buổi có diễn ra.</p>'; }
    if (cs) h += '<div class="note ' + (cs.status === 'dong' ? 'ok' : 'warn') + '"><b>Vụ việc ' + esc(cs.id) + ':</b> ' + ({ moi: 'Đã ghi nhận, chờ điều phối nhận việc', dang_xu_ly: 'Đang xử lý', da_bo_sung: 'Chuyên gia đã bổ sung, chờ bạn xác nhận', dong: 'Đã đóng' }[cs.status]) + '<ul>' + cs.events.map(e => '<li>' + UI.fmtTs(e.ts) + ' · ' + esc(e.text) + '</li>').join('') + '</ul>' + (cs.status === 'da_bo_sung' ? UI.btn('Đã đủ, đóng vụ việc', 'case-close', { k: cs.id }) + ' <span class="sm">Bổ sung không tự đóng vụ. Chỉ bạn xác nhận.</span>' : '') + '</div>';
    return h + '</section>';
  }
  UI.acts['req-again'] = d => { const r = S().requests.find(x => x.id === d.id); C.draft('req:' + r.expert, { pkg: r.pkg, topic: r.topic, need: r.need, share: r.share, prev: r.id, step: 'edit' }); UI.go('#/chuyen-gia/' + r.expert + '/yeu-cau?goi=' + r.pkg); };
  UI.acts['req-edit'] = d => { UI.editReq = d.id || null; UI.render(true); };
  UI.acts['req-edit-save'] = d => { const t = UI.v('rq-edit'); if (t.trim().length < 20) { UI.toast('Mô tả cần ít nhất 20 ký tự.'); return; } C.editRequest(d.id, t); UI.editReq = null; UI.toast('Đã sửa. Hạn phản hồi của chuyên gia không đổi.'); UI.render(true); };
  UI.acts['req-withdraw'] = d => UI.confirm('Rút yêu cầu?', '<p>Yêu cầu sẽ đóng. Không có lịch hay khoản nào phát sinh.</p>', 'Rút yêu cầu', () => { C.withdraw(d.id); UI.toast('Đã rút yêu cầu.'); UI.render(true); }, true);
  UI.acts['clar-answer'] = d => { const t = UI.v('cl-a'); if (t.trim().length < 3) { UI.errs['cl-a'] = 'Viết câu trả lời.'; UI.focus = 'cl-a'; UI.render(true); return; } const r = C.answerClarify(me().id, d.id, t); if (r.err) UI.toast(r.err); UI.render(true); };
  const pickSlot = () => { const el = document.querySelector('input[name=slot]:checked'); return el ? +el.value : null; };
  UI.acts['offer-confirm'] = (d, el) => {
    const slot = pickSlot(), err = document.getElementById('offer-err'); if (!slot) { err.textContent = 'Chọn một giờ trước khi xác nhận.'; return; }
    el.disabled = true; const res = C.confirmOffer(d.o, slot, me().id); el.disabled = false;
    if (res.err) { err.textContent = res.err; UI.toast(res.err); UI.render(true); const e2 = document.getElementById('offer-err'); if (e2) e2.textContent = res.err; return; }
    UI.toast(res.dup ? 'Lịch này đã được xác nhận trước đó, CAT không tạo lần hai.' : 'Đã xác nhận lịch (0 đồng, mô phỏng).'); UI.render(true);
  };
  UI.acts['offer-hold'] = d => { const slot = pickSlot(), err = document.getElementById('offer-err'); if (!slot) { err.textContent = 'Chọn một giờ trước khi giữ chỗ.'; return; } const r = C.holdOffer(d.o, slot, me().id); if (r.err) { err.textContent = r.err; return; } UI.toast('Đã giữ chỗ 15 phút (mô phỏng).'); UI.render(true); };
  UI.acts['offer-pay'] = d => { const r = C.payHold(d.o, me().id); if (r.err) { UI.toast(r.err); UI.render(true); return; } UI.toast('Đã thanh toán mô phỏng và xác nhận lịch. Không có tiền thật.'); UI.render(true); };
  UI.acts.rate = d => { S().bookings.find(b => b.id === d.b).rating = d.v; C.save(); UI.render(true); };
  UI.acts['follow-ask'] = d => { const t = UI.v('fu-q'); if (t.trim().length < 3) return; const b = S().bookings.find(x => x.id === d.b); b.follow = { q: t.trim(), a: null, at: C.now() }; C.notify(b.expert, 'Khách hỏi làm rõ sau buổi', '#/cg/lich', 'fu-' + b.id); C.save(); UI.render(true); };
  UI.acts['case-open'] = d => {
    UI.confirm('Báo vấn đề với bàn giao', '<label for="cs-t">Loại vấn đề</label><select id="cs-t"><option value="thieu">Nhận thiếu mục</option><option value="hong">Tệp hỏng, không mở được</option><option value="sai">Gửi nhầm người hoặc sai nội dung</option><option value="khac">Khác</option></select><label for="cs-x">Mô tả ngắn</label><textarea id="cs-x"></textarea><p class="sm">Báo vấn đề không làm mất quyền của bạn và không đóng bàn giao.</p>', 'Gửi báo cáo', () => { const r = C.openCase(me().id, d.b, UI.v('cs-t'), UI.v('cs-x') || '(không mô tả)'); UI.toast(r.dup ? 'Bạn đã có vụ việc đang mở cho lịch này.' : 'Đã ghi nhận. Điều phối sẽ nhận việc.'); UI.render(true); });
  };
  UI.acts.dispute = d => UI.confirm('Phản đối: buổi không diễn ra', '<p>Lịch sẽ chuyển sang “Cần kiểm tra” và điều phối xem xét thủ công. Lịch sử gốc được giữ. Chỉ dùng khi buổi thật sự không diễn ra; việc khác hãy báo vấn đề với bàn giao.</p><label for="dp-t">Vì sao buổi không diễn ra?</label><textarea id="dp-t"></textarea>', 'Gửi phản đối', () => { const r = C.disputeSession(me().id, d.b, UI.v('dp-t')); if (r.err) { UI.toast(r.err); return 'keep'; } UI.toast('Đã chuyển sang Cần kiểm tra.'); UI.render(true); });
  UI.acts['case-close'] = d => { const k = S().cases.find(x => x.id === d.k); k.status = 'dong'; C.ev(k, me().id, 'Khách xác nhận đã đủ và đóng vụ việc.'); C.save(); UI.toast('Đã đóng vụ việc.'); UI.render(true); };
  UI.acts['sum-save'] = d => {
    const b = S().bookings.find(x => x.id === d.b); const own = 'Tổng kết buổi ' + B.fmtDate(b.start) + ' với ' + D.EXPERTS[b.expert].name + ' (gói ' + b.pkg.name + '). Các mục đã nhận: ' + b.handover.required.join(', ') + '.';
    const r = C.saveNote(me().id, { kind: 'summary', title: 'Tổng kết: ' + b.pkg.name, topic: 'Chuyên gia', refs: [{ t: 'booking', id: b.id, ver: 1 }], own }); UI.toast(r.dup ? 'Tổng kết đã được lưu trước đó.' : 'Đã lưu tổng kết vào ghi chú riêng.'); UI.go('#/ho-so/ghi-chu/' + r.id);
  };
  const H = B.H;
})(self);
