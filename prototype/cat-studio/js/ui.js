/* CAT Studio · khung giao diện, định tuyến, hộp thoại. */
(function (root) {
  'use strict';
  const C = root.CAT, B = C.B, D = C.D, doc = root.document;
  const UI = { views: [], acts: {}, T: {}, focus: null, lastRoute: null };
  root.CATUI = UI;
  const esc = x => String(x == null ? '' : x).replace(/[&<>"']/g, a => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[a]));
  UI.esc = esc;
  UI.chip = (t, cl) => '<span class="chip ' + (cl || '') + '">' + esc(t) + '</span>';
  UI.PUB = UI.chip('Công khai', 'pub'); UI.PRIV = UI.chip('Riêng tư', 'priv'); UI.SIM = UI.chip('Giả lập', 'sim');
  UI.btn = (label, act, data, cls) => '<button type="button" class="btn ' + (cls || '') + '" data-act="' + act + '"' + Object.entries(data || {}).map(([k, v]) => ' data-' + k + '="' + esc(v) + '"').join('') + '>' + esc(label) + '</button>';
  UI.link = (label, act, data) => '<button type="button" class="link" data-act="' + act + '"' + Object.entries(data || {}).map(([k, v]) => ' data-' + k + '="' + esc(v) + '"').join('') + '>' + esc(label) + '</button>';
  UI.a = (label, href, cls) => '<a class="btn ' + (cls || '') + '" href="' + href + '">' + esc(label) + '</a>';
  UI.note = (html, cls) => '<div class="note ' + (cls || '') + '" role="note">' + html + '</div>';
  UI.empty = (msg, cta) => '<div class="empty card"><p>' + esc(msg) + '</p>' + (cta || '') + '</div>';
  UI.fmtTs = ms => B.fmtTime(ms) + ' ' + B.fmtDate(ms);
  UI.rel = ms => { const d = C.now() - ms, m = Math.round(d / 60000); if (m < 1) return 'vừa xong'; if (m < 60) return m + ' phút trước'; const h = Math.round(m / 60); if (h < 24) return h + ' giờ trước'; return Math.round(h / 24) + ' ngày trước'; };
  UI.toast = function (msg) { const t = doc.getElementById('toast'); t.textContent = msg; t.className = 'on'; clearTimeout(UI.T.toast); UI.T.toast = setTimeout(() => t.className = '', 4200); };
  UI.go = h => { if (root.location.hash === h) UI.render(); else root.location.hash = h; };
  UI.loginHref = back => '#/dang-nhap?ve=' + encodeURIComponent(back);
  UI.field = (id, label, val, o) => { o = o || {}; const e = (UI.errs || {})[id];
    return '<div class="' + (e ? 'field-err' : '') + '"><label for="' + id + '">' + esc(label) + '</label>' + (o.ta ? '<textarea id="' + id + '"' : '<input type="' + (o.type || 'text') + '" id="' + id + '"') + (o.draft ? ' data-draft="' + o.draft + '"' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.mode ? ' inputmode="' + o.mode + '"' : '') + (e ? ' aria-invalid="true" aria-describedby="' + id + '-e"' : '') + (o.ta ? '>' + esc(val) + '</textarea>' : ' value="' + esc(val) + '">') + (o.hint ? '<small>' + esc(o.hint) + '</small>' : '') + (e ? '<div class="err-t" id="' + id + '-e" role="alert">' + esc(e) + '</div>' : '') + '</div>'; };

  UI.confirm = function (title, body, okLabel, cb, danger) {
    const d = doc.createElement('dialog'); d.setAttribute('aria-labelledby', 'dlg-t');
    d.innerHTML = '<h2 id="dlg-t">' + esc(title) + '</h2><div>' + body + '</div><div class="row" style="margin-top:14px"><button class="btn ' + (danger ? 'danger' : '') + '" value="ok" id="dlg-ok">' + esc(okLabel) + '</button><button class="btn sec" value="no" id="dlg-no">Không, quay lại</button></div>';
    doc.body.appendChild(d); d.showModal && d.showModal(); const close = ok => { let keep = false; try { if (ok) keep = cb() === 'keep'; } finally { if (!keep) { d.close && d.close(); d.remove(); } } };
    d.querySelector('#dlg-ok').onclick = () => close(true); d.querySelector('#dlg-no').onclick = () => close(false); d.addEventListener('cancel', () => d.remove()); d.querySelector('#dlg-no').focus();
  };

  /* ---------- định tuyến ---------- */
  UI.route = (path, roles, fn, opt) => UI.views.push({ re: new RegExp('^' + path.replace(/:[a-z]+/g, '([^/]+)') + '$'), roles, fn, opt: opt || {} });
  UI.parse = function () { const h = (root.location.hash || '#/').replace(/^#\/?/, ''); const [p, qs] = h.split('?'); return { path: p || 'kham-pha', q: new URLSearchParams(qs || '') }; };
  const HOME = { 'khach-vang-lai': 'kham-pha', khach: 'kham-pha', 'chuyen-gia': 'cg/yeu-cau', 'dieu-phoi': 'dp' };
  UI.home = () => '#/' + HOME[C.role()];
  const NAV = {
    khach: [['kham-pha', 'Khám phá'], ['cong-dong', 'Cộng đồng'], ['chuyen-gia', 'Chuyên gia'], ['lich-hen', 'Lịch hẹn'], ['ho-so', 'Hồ sơ']],
    'chuyen-gia': [['cg/yeu-cau', 'Yêu cầu'], ['cg/lich', 'Lịch'], ['cg/vu-viec', 'Vụ việc'], ['cg/cai-dat', 'Cài đặt']],
    'dieu-phoi': [['dp', 'Hàng việc']]
  };
  NAV['khach-vang-lai'] = NAV.khach;
  UI.navFor = () => NAV[C.role()];

  UI.neutral = () => '<div class="card"><h1 tabindex="-1" id="h1">Không mở được trang này</h1><p>Trang này không có hoặc không mở cho tài khoản của bạn.</p>' + UI.a('Về trang chính', UI.home()) + '</div>';

  UI.shell = function (inner, path) {
    const u = C.user(), role = C.role(), nav = UI.navFor(), S = C.state();
    const unread = u ? S.notifs.filter(n => n.to === u.id && !n.read).length : 0;
    const cur = p => path === p || path.startsWith(p + '/') ? ' aria-current="page"' : '';
    const quick = role === 'khach' || role === 'khach-vang-lai' ? '<div class="qk"><a href="#/la-so"' + cur('la-so') + '>Lá số</a><a href="#/hoi-ai"' + cur('hoi-ai') + '>Hỏi AI</a></div>' : '';
    return '<a class="sr" href="#main">Đến nội dung chính</a><header class="top"><div class="bar"><a class="brand" href="' + UI.home() + '">CAT</a><span class="fake">Dữ liệu giả</span>' + quick +
      '<span class="who">' + (u ? esc(u.title) + ' ' + (unread ? '<a href="#/' + (role === 'khach' ? 'ho-so/thong-bao' : role === 'chuyen-gia' ? 'cg/thong-bao' : 'dp') + '" aria-label="' + unread + ' thông báo mới">Thông báo<span class="badge">' + unread + '</span></a>' : '') : 'Chưa đăng nhập') + '</span>' +
      (u ? '<button class="link" data-act="logout">Đăng xuất</button>' : '<a class="btn sm2" href="' + UI.loginHref('#/' + path) + '">Đăng nhập (giả)</a>') + '</div>' +
      '<nav class="main" aria-label="Điều hướng chính">' + nav.map(n => '<a href="#/' + n[0] + '"' + cur(n[0]) + '>' + n[1] + '</a>').join('') + '</nav></header>' +
      '<main id="main">' + inner + '<p class="sm" style="margin-top:24px">' + (C.memOnly() ? 'Trình duyệt không cho lưu: dữ liệu chỉ giữ khi trang còn mở. ' : 'Dữ liệu thử lưu trong trình duyệt này. ') + 'Chỉ dùng dữ liệu giả. Ngày giờ sinh bạn nhập không được lưu lại.</p></main>' +
      '<nav class="bottom" aria-label="Điều hướng chính">' + nav.map(n => '<a href="#/' + n[0] + '"' + cur(n[0]) + '>' + n[1] + '</a>').join('') + '</nav><button class="labbtn" data-act="lab-open">Khu thử nghiệm</button><div id="toast" role="status" aria-live="polite"></div>';
  };

  UI.render = function (keepScroll) {
    C.tick(); C.sweep(); UI.errs = UI.errs || {};
    const r = UI.parse(), role = C.role(); let view = null, params = [];
    for (const v of UI.views) { const m = v.re.exec(r.path); if (m) { view = v; params = m.slice(1); break; } }
    let html, path = r.path;
    if (!view) html = UI.neutral();
    else if (!(view.roles === 'any' || view.roles.includes(role))) {
      if (role === 'khach-vang-lai' && view.roles.includes('khach')) { root.location.replace(UI.loginHref('#/' + r.path + (r.q.toString() ? '?' + r.q : ''))); return; }
      html = UI.neutral();
    } else { try { html = view.fn(r, ...params); } catch (e) { console.error(e); html = '<div class="card"><h1>Có lỗi khi hiển thị</h1><p>' + esc(e.message) + '</p></div>'; } }
    const app = doc.getElementById('app');
    const sy = root.scrollY; app.innerHTML = UI.shell(html, path);
    const lr = UI.lastRoute !== r.path; UI.lastRoute = r.path;
    const f = UI.focus && doc.getElementById(UI.focus); UI.focus = null;
    if (f) { f.scrollIntoView({ block: UI.focusStart ? 'start' : 'center' }); UI.focusStart = false; f.focus && f.focus(); }
    else if (lr && !keepScroll) { root.scrollTo(0, 0); const h = doc.getElementById('h1'); h && h.focus({ preventScroll: true }); }
    else root.scrollTo(0, sy);
    UI.errs = {};
    if (UI.after) UI.after();
  };

  doc.addEventListener('click', e => {
    const el = e.target.closest('[data-act]'); if (!el) return; const f = UI.acts[el.dataset.act];
    if (f) { if (!/^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) e.preventDefault(); f(el.dataset, el, e); }
  });
  doc.addEventListener('input', e => { const el = e.target; if (el.dataset && el.dataset.draft) C.draft(el.dataset.draft, el.value); });
  doc.addEventListener('change', e => { const el = e.target; if (el.dataset && el.dataset.draft && el.type !== 'text') C.draft(el.dataset.draft, el.type === 'checkbox' ? el.checked : el.value); });
  UI.resetWho = () => { UI.replyTo = UI.editing = UI.editNote = UI.editReq = UI.exClar = UI.exRej = UI.aiExit = UI.aiMsg = UI.errs = null; UI.errs = {}; if (UI.newCf) UI.cf = UI.newCf(); UI.saveFor = null; };
  C.onWho = UI.resetWho;
  UI.acts['ai-try'] = d => { const u = C.user(); if (!u) { UI.go(UI.loginHref('#/kham-pha')); return; } const s = C.state().ai.find(x => x.owner === u.id && x.title === 'Câu hỏi thử' && !x.turns.length) || C.newAI(u.id, 'Câu hỏi thử', []); C.draft('ai:' + s.id + ':intent', 'own'); C.draft('ai:' + s.id + ':q', d.q); UI.go('#/hoi-ai/' + s.id); };
  UI.acts.logout = () => { C.logout(); UI.go('#/kham-pha'); UI.toast('Đã đăng xuất.'); };
  root.addEventListener('hashchange', () => UI.render());
  UI.v = id => { const e = doc.getElementById(id); return e ? (e.type === 'checkbox' ? e.checked : e.value) : ''; };
})(self);
