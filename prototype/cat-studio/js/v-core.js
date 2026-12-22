/* CAT Studio · Khám phá, đăng nhập giả, Cộng đồng, lưu từ bình luận. */
(function (root) {
  'use strict';
  const C = root.CAT, UI = root.CATUI, D = C.D, B = C.B, esc = UI.esc;
  const ALL = ['khach-vang-lai', 'khach'], CUS = ['khach'];
  const S = () => C.state();
  UI.ALL = ALL; UI.CUS = CUS;
  const authorName = id => C.nameOf(id) + (String(id).startsWith('P_') ? '' : '');
  UI.author = id => '<b>' + esc(authorName(id)) + '</b>' + (String(id).startsWith('P_') ? ' ' + UI.chip('Mẫu giả lập', 'sim') : '');

  /* ---------- Khám phá ---------- */
  UI.route('kham-pha', ALL, () => {
    const u = C.user(), s = S(); let cont = '';
    if (u) {
      const act = [];
      const needMe = s.requests.filter(r => r.client === u.id && (r.status === 'de_nghi' || r.status === 'lam_ro'));
      needMe.forEach(r => act.push('<li><a href="#/lich-hen/' + r.id + '">' + (r.status === 'de_nghi' ? 'Chuyên gia đã gửi đề nghị lịch, cần bạn xem' : 'Chuyên gia cần bạn làm rõ') + '</a></li>'));
      s.requests.filter(r => r.client === u.id && r.status === 'cho_phan_hoi').forEach(r => act.push('<li><a href="#/lich-hen/' + r.id + '">Đang chờ ' + esc(D.EXPERTS[r.expert].name) + ' phản hồi</a> <span class="sm">· hạn ' + B.fmtShort(r.respondDue) + '</span></li>'));
      s.bookings.filter(b => b.client === u.id && b.status !== 'da_ban_giao').forEach(b => act.push('<li><a href="#/lich-hen/' + b.req + '">' + (b.status === 'da_xac_nhan' ? 'Lịch hẹn sắp tới: ' + B.fmtShort(b.start) : b.status === 'can_kiem_tra' ? 'Lịch đang được kiểm tra (bạn đã phản đối buổi ' + B.fmtShort(b.start) + ')' : b.status === 'ket_thuc_khong_ban_giao' ? 'Buổi ' + B.fmtShort(b.start) + ' đã kết thúc không bàn giao' : 'Buổi đã diễn ra, đang chờ bàn giao (hạn ' + B.fmtShort(b.handover.due) + ')') + '</a></li>'));
      const ai = s.ai.filter(a => a.owner === u.id)[0]; if (ai) act.push('<li><a href="#/hoi-ai/' + ai.id + '">Tiếp tục phiên Hỏi AI: ' + esc(ai.title) + '</a> <span class="sm">· ' + UI.rel(ai.ts) + '</span></li>');
      const n = s.notes.filter(x => x.owner === u.id)[0]; if (n) act.push('<li><a href="#/ho-so/ghi-chu/' + n.id + '">Mở lại ghi chú: ' + esc(n.title) + '</a> <span class="sm">· ' + UI.rel(n.ts) + '</span></li>');
      cont = act.length ? '<section class="card"><h2>Tiếp tục từ nơi bạn dừng</h2><ul>' + act.join('') + '</ul></section>' : '<section class="card"><h2>Bắt đầu</h2><p>Bạn chưa có ghi chú, lá số hay phiên Hỏi AI nào. Chọn một việc bên dưới để bắt đầu.</p></section>';
    }
    return '<section class="hero"><h1 id="h1" tabindex="-1">Hiểu mình hơn, từng bước nhỏ</h1><p>Lập lá số, đọc, hỏi, ghi lại điều thấy đúng và chưa đúng với bạn. Mọi nội dung trong bản dùng thử này là mẫu giả.</p><div class="row">' + UI.a('Lập lá số', '#/la-so') + UI.a('Hỏi AI', '#/hoi-ai', 'sec') + '</div><h2 class="sm-h">Thử hỏi một câu</h2><div class="row wrap">' + ['Nhà bằng nhau khác Cung nguyên ở điểm nào?', 'Cung Mọc phụ thuộc giờ sinh đến mức nào?', 'Thần số học nên tính trước hay đọc ý nghĩa trước?'].map(q => UI.btn(q, 'ai-try', { q }, 'sec sm2')).join('') + '</div><p class="sm">Câu trả lời trong bản thử là nội dung mẫu, chưa được người có chuyên môn duyệt.</p></section>' + cont +
      '<h2>Bài nên đọc</h2><div class="grid g3">' + D.ARTICLES.map(a => '<a class="card tile" href="#/kham-pha/bai/' + a.id + '"><span class="chip">' + esc(a.topic) + '</span><h3 style="margin-top:8px">' + esc(a.title) + '</h3><p class="sm">' + esc(a.lead) + '</p></a>').join('') + '</div>' +
      '<h2>Thảo luận gần đây</h2>' + s.posts.filter(p => p.status === 'live').slice(0, 3).map(UI.postCard).join('') +
      '<div class="card soft"><h3>Cần người đồng hành?</h3><p>Chuyên gia nhận yêu cầu của bạn trước, hai bên thống nhất lịch rồi mới có buổi hẹn. Bản thử là 0 đồng, không thu tiền.</p>' + UI.a('Xem chuyên gia', '#/chuyen-gia', 'sec') + '</div>';
  });
  UI.route('kham-pha/bai/:id', ALL, (r, id) => {
    const a = D.ARTICLES.find(x => x.id === id), ver = C.state().article.ver[id] || 1; if (!a) return UI.neutral();
    return '<p><a href="#/kham-pha">← Khám phá</a></p><article class="card"><span class="chip">' + esc(a.topic) + '</span> ' + UI.chip('Bài mẫu · bản ' + ver, 'sim') + '<h1 id="h1" tabindex="-1" style="margin-top:8px">' + esc(a.title) + '</h1>' +
      a.paras.map((p, i) => '<p>' + esc(p) + '</p><p><button class="link" data-act="quote-article" data-a="' + id + '" data-i="' + i + '">Trích đoạn này để trao đổi</button></p>').join('') + '</article>' +
      '<div class="card soft"><h3>Muốn trao đổi về bài này?</h3><p>Chọn một đoạn ở trên để kèm trích dẫn, hoặc đặt câu hỏi không kèm trích dẫn. Bạn xem trước rồi mới tự gửi.</p><button class="btn" data-act="quote-article" data-a="' + id + '" data-i="-1">Trao đổi, không trích dẫn</button></div>';
  });
  UI.setPostDraft = draft => { const old = C.draft('post'); const go = () => { C.draft('post', draft); UI.go('#/cong-dong/moi'); };
    if (old && ((old.title || '').trim() || (old.body || '').trim())) UI.confirm('Thay bản nháp đang viết?', '<p>Bạn đang có một bản nháp bài chưa đăng. Nếu tiếp tục, nội dung mới sẽ thay bản nháp đó.</p>', 'Thay bằng nội dung mới', go); else go(); };
  UI.acts['quote-article'] = d => {
    const a = D.ARTICLES.find(x => x.id === d.a), i = +d.i, ver = C.state().article.ver[a.id] || 1;
    const draft = { title: '', body: '', topic: a.topic, step: 'edit', quote: i >= 0 ? { ref: { t: 'article', id: a.id, ver }, text: a.paras[i], label: 'Bài “' + a.title + '” · bản ' + ver, idx: i } : null, from: 'article:' + a.id };
    UI.setPostDraft(draft);
  };

  /* ---------- đăng nhập giả ---------- */
  UI.safeBack = v => { const d = '#/kham-pha'; if (!v || !/^#\/[A-Za-z0-9\-_\/?=&.%]*$/.test(v) || v.includes('..') || v.includes('//')) return d; const path = v.slice(2).split('?')[0]; return UI.views.some(x => x.re.test(path)) ? v : d; };
  UI.route('dang-nhap', 'any', (r) => {
    const back = UI.safeBack(r.q.get('ve')), s = S(), cur = C.user();
    const exp = s.session.expired ? UI.note('<b>Phiên đăng nhập đã hết.</b> Nội dung đang soạn trước khi hết phiên không còn được giữ. Bạn có thể soạn lại sau khi đăng nhập.', 'warn') : '';
    const guestDraft = (s.drafts._ || {}).post ? UI.note('Nội dung bạn đang soạn sẽ được giữ cho tài khoản bạn đăng nhập tiếp theo. Bạn vẫn xem trước và tự gửi.', 'pub') : '';
    return '<div class="card narrow"><h1 id="h1" tabindex="-1">Đăng nhập (giả)</h1><p>Bản dùng thử không có mật khẩu. Chọn một tài khoản mẫu. Vai chuyên gia và điều phối nằm trong Khu thử nghiệm.</p>' + exp + guestDraft + (cur ? UI.note('Bạn đang đăng nhập là ' + esc(cur.name) + '. Chọn tài khoản khác sẽ không mang theo bản nháp của ' + esc(cur.name) + '.', 'warn') : '') +
      '<div class="row">' + ['U1', 'U2'].map(u => UI.btn('Vào bằng tài khoản ' + D.USERS[u].name, 'login', { u, back })).join('') + '</div></div>';
  });
  UI.acts.login = d => {
    const s = S(), prev = C.login(d.u); const guest = s.drafts._;
    if (guest && guest.post && !(s.drafts[d.u] || {}).post) { s.drafts[d.u] = s.drafts[d.u] || {}; s.drafts[d.u].post = guest.post; }
    delete s.drafts._; C.save(); location.hash = d.back || '#/kham-pha'; UI.render();
  };

  /* ---------- Cộng đồng ---------- */
  UI.postCard = p => { const n = C.state().comments.filter(c => c.post === p.id && c.status === 'live').length;
    return '<a class="card tile" href="#/cong-dong/' + p.id + '"><div class="row between"><span class="chip">' + esc(p.topic) + '</span><span>' + (C.user() && p.author === C.user().id ? UI.chip('Của bạn', 'priv') + ' ' : '') + UI.chip('Ý kiến cộng đồng', 'sim') + ' ' + UI.PUB + '</span></div><h3 style="margin-top:8px">' + esc(p.title) + '</h3><p class="sm">' + UI.author(p.author) + ' · ' + UI.rel(p.ts) + ' · ' + n + ' phản hồi</p></a>'; };
  UI.route('cong-dong', ALL, () => {
    const posts = C.state().posts.filter(p => p.status === 'live');
    return '<h1 id="h1" tabindex="-1">Cộng đồng</h1><p>Mọi thứ bạn đăng ở đây là công khai. Ghi chú, lá số và hội thoại AI của bạn luôn riêng tư.</p><p><a class="btn acc" href="#/cong-dong/moi">Đặt câu hỏi mới</a></p>' + (posts.length ? posts.map(UI.postCard).join('') : UI.empty('Chưa có thảo luận nào. Hãy đặt câu hỏi đầu tiên.'));
  });
  UI.route('cong-dong/moi', CUS, () => {
    const u = C.user(), dr = C.draft('post') || { title: '', body: '', topic: 'Chung', step: 'edit', quote: null };
    let qWarn = '';
    if (dr.quote) { const st = C.resolve(dr.quote.ref).state; if (st === 'da_sua' || C.blocked(st)) { qWarn = UI.note('<b>Đoạn trích không còn nguyên trong bài.</b> Bài đã được sửa hoặc không còn mở. Bạn có thể bỏ trích dẫn để đăng, hoặc quay lại bài để chọn đoạn khác. Phần bạn đã viết vẫn còn.', 'warn'); dr.quoteLost = true; } else dr.quoteLost = false; }
    const hdr = '<p><a href="#/cong-dong">← Cộng đồng</a></p><h1 id="h1" tabindex="-1">' + (dr.step === 'preview' ? 'Xem trước khi đăng' : 'Đặt câu hỏi mới') + '</h1>';
    const who = UI.note('Bạn đang đăng với tên <b>' + esc(u.name) + '</b>. ' + (dr.from ? 'Bản nháp này bắt đầu từ bài bạn đọc.' : ''), 'pub');
    const quote = dr.quote ? '<div class="quote' + (dr.quoteLost ? ' masked' : '') + '"><b>Trích dẫn từ ' + esc(dr.quote.label) + '</b> ' + UI.PUB + '<br>' + (dr.quoteLost ? 'Đoạn trích không còn.' : esc(dr.quote.text)) + '</div>' : '';
    if (dr.step === 'preview') {
      return hdr + UI.note('<b>Đây là điều sẽ hiển thị công khai.</b> Chưa gửi. Ghi chú, lá số và hội thoại AI của bạn không được đính kèm.', 'pub') + '<article class="card"><span class="chip">' + esc(dr.topic) + '</span> ' + UI.PUB + '<h2 style="margin-top:8px">' + esc(dr.title) + '</h2>' + quote + '<p>' + esc(dr.body).replace(/\n/g, '<br>') + '</p><p class="sm">Bởi ' + esc(u.name) + '</p></article>' +
        '<div class="row"><button class="btn acc" data-act="post-send" id="post-send">Đăng công khai</button><button class="btn sec" data-act="post-back">Sửa lại</button></div>';
    }
    return hdr + who + qWarn + quote + (dr.quote ? '<p><button class="link" data-act="post-dropquote">Bỏ trích dẫn</button></p>' : '') +
      UI.field('post-title', 'Câu hỏi hoặc tiêu đề', dr.title, { draft: 'post.title', ph: 'Bạn muốn hỏi điều gì?' }) + UI.field('post-body', 'Nội dung', dr.body, { ta: 1, draft: 'post.body' }) +
      '<label for="post-topic">Chủ đề</label><select id="post-topic" data-draft="post.topic">' + ['Chung', 'Công việc', 'Quan hệ', 'Thói quen', 'Giấc ngủ', 'Thần số học'].map(t => '<option' + (t === dr.topic ? ' selected' : '') + '>' + t + '</option>').join('') + '</select>' +
      '<p style="margin-top:14px"><button class="btn" data-act="post-preview">Xem trước</button></p>';
  });
  // nháp bài đăng gồm nhiều trường: dùng khóa "post.title" ánh xạ vào object nháp
  const origDraft = C.draft;
  C.draft = function (key, v) {
    if (key.startsWith('post.')) { const f = key.slice(5), cur = origDraft('post') || { title: '', body: '', topic: 'Chung', step: 'edit', quote: null }; if (v === undefined) return cur[f]; cur[f] = v; return origDraft('post', cur); }
    return origDraft(key, v);
  };
  UI.acts['post-preview'] = () => {
    const dr = C.draft('post') || {}; dr.title = UI.v('post-title') || dr.title || ''; dr.body = UI.v('post-body') || dr.body || ''; dr.topic = UI.v('post-topic') || dr.topic;
    UI.errs = {}; if (!dr.title.trim()) UI.errs['post-title'] = 'Nhập câu hỏi hoặc tiêu đề.'; else if (dr.title.trim().length < 5) UI.errs['post-title'] = 'Tiêu đề cần ít nhất 5 ký tự.'; else if (dr.title.trim().length > 120) UI.errs['post-title'] = 'Tiêu đề tối đa 120 ký tự.'; if (dr.body.trim().length < 10) UI.errs['post-body'] = 'Nội dung cần ít nhất 10 ký tự.'; if (dr.quoteLost) UI.errs['post-body'] = 'Đoạn trích không còn. Bỏ trích dẫn hoặc chọn lại đoạn từ bài trước khi xem trước.';
    if (Object.keys(UI.errs).length) { C.draft('post', dr); UI.focus = Object.keys(UI.errs)[0]; UI.render(); return; }
    dr.step = 'preview'; C.draft('post', dr); UI.render();
  };
  UI.acts['post-back'] = () => { const dr = C.draft('post'); dr.step = 'edit'; C.draft('post', dr); UI.render(); };
  UI.acts['post-dropquote'] = () => { const dr = C.draft('post'); dr.quote = null; dr.quoteLost = false; C.draft('post', dr); UI.render(); };
  UI.acts['post-send'] = () => {
    const u = C.user(); const dr = C.draft('post'); if (!u || !dr) { UI.go('#/cong-dong'); return; }
    if (dr.quote && C.blocked(C.resolve(dr.quote.ref).state)) { UI.toast('Không gửi được: đoạn trích không còn.'); return; }
    const res = C.publishPost(u.id, dr, 'post|' + u.id + '|' + dr.title + '|' + dr.body);
    UI.toast(res.dup ? 'Bạn vừa đăng nội dung này rồi, CAT không đăng lần hai.' : 'Đã đăng công khai.'); UI.go('#/cong-dong/' + res.id);
  };

  const commentHtml = (c, depth, p) => {
    const u = C.user(), mine = u && c.author === u.id, kids = C.commentsOf(p.id).filter(k => k.parent === c.id);
    let inner;
    if (c.status !== 'live') inner = '<div class="cmt mask ' + (depth ? 'child' : '') + '" id="' + c.id + '">Bình luận này không còn hiển thị.</div>';
    else {
      const editing = UI.editing === c.id;
      inner = '<div class="cmt ' + (depth ? 'child' : '') + (UI.hl === c.id ? ' hl' : '') + '" tabindex="-1" id="' + c.id + '"><div class="row between"><span>' + UI.author(c.author) + ' <span class="sm">· ' + UI.rel(c.ts) + (c.ver > 1 ? ' · đã sửa (bản ' + c.ver + ')' : '') + '</span></span><span>' + (C.user() && c.author === C.user().id ? UI.chip('Của bạn', 'priv') + ' ' : '') + UI.chip('Ý kiến cộng đồng', 'sim') + ' ' + UI.PUB + '</span></div>' +
        (editing ? '<textarea id="edit-' + c.id + '">' + esc(c.body) + '</textarea><div class="row"><button class="btn sm2" data-act="cmt-edit-save" data-id="' + c.id + '">Lưu bản sửa</button><button class="btn sm2 sec" data-act="cmt-edit-cancel">Hủy</button></div>' : '<p>' + esc(c.body).replace(/\n/g, '<br>') + '</p>') +
        '<div class="row">' + (u ? UI.link('Trả lời', 'reply-open', { id: c.id }) + UI.link('Hỏi AI riêng', 'ai-from-comment', { id: c.id }) + UI.link('Lưu…', 'save-open', { id: c.id }) : '<a href="' + UI.loginHref('#/cong-dong/' + p.id) + '">Đăng nhập để trả lời hoặc lưu</a>') +
        (mine ? UI.link('Sửa', 'cmt-edit', { id: c.id }) + UI.link('Xóa', 'cmt-del', { id: c.id }) : '') + '</div>' + (UI.replyTo === c.id ? UI.replyBox(p.id, c) : '') + '</div>';
    }
    return inner + kids.map(k => commentHtml(k, Math.min(depth + 1, 2), p)).join('');
  };
  UI.replyBox = (pid, parent) => {
    const key = 'reply:' + (parent ? parent.id : pid), v = C.draft(key) || ''; const id = 'rb-' + (parent ? parent.id : pid);
    return '<div class="card" style="margin-top:8px;background:#f5f2ea"><div class="ctx" role="status">Đang trả lời <b>' + esc(parent ? authorName(parent.author) : 'bài viết') + '</b>' + (parent ? ' · câu: “' + esc(parent.body.slice(0, 70)) + (parent.body.length > 70 ? '…' : '') + '”' : '') + '</div><textarea id="' + id + '" data-draft="' + key + '" aria-label="Nội dung trả lời">' + esc(v) + '</textarea><div class="err-t" id="' + id + '-e" role="alert"></div><div class="row"><button class="btn" data-act="reply-send" data-parent="' + (parent ? parent.id : '') + '" data-post="' + pid + '" data-ta="' + id + '">Gửi trả lời công khai</button>' + (parent ? '<button class="btn sec" data-act="reply-close">Đóng</button>' : '') + '</div></div>';
  };
  UI.route('cong-dong/:id', ALL, (r, id) => {
    const hc = /^c\d+$/.test(r.q.get('c') || '') ? r.q.get('c') : null; if (hc && !UI.hlDone) { UI.focus = hc; UI.hlDone = 1; } else if (!hc) UI.hlDone = 0; UI.hl = hc;
    const p = C.state().posts.find(x => x.id === id);
    if (!p || p.status !== 'live') return '<div class="card"><h1 id="h1" tabindex="-1">Bài này không còn hiển thị</h1><p>Bài đã được gỡ hoặc không mở cho tài khoản của bạn.</p>' + UI.a('Về Cộng đồng', '#/cong-dong') + '</div>';
    const u = C.user(), tops = C.commentsOf(id).filter(c => !c.parent); const long = p.body.length > 500, open = UI.expand === id;
    const body = long && !open ? esc(p.body.slice(0, 360)).replace(/\n/g, '<br>') + '… <button class="link" data-act="post-expand" data-id="' + id + '">Xem thêm</button>' : esc(p.body).replace(/\n/g, '<br>');
    return '<p><a href="#/cong-dong">← Cộng đồng</a></p><article class="card"><div class="row between"><span class="chip">' + esc(p.topic) + '</span><span>' + (C.user() && p.author === C.user().id ? UI.chip('Của bạn', 'priv') + ' ' : '') + UI.chip('Ý kiến cộng đồng', 'sim') + ' ' + UI.PUB + '</span></div><h1 id="h1" tabindex="-1" style="margin-top:8px">' + esc(p.title) + '</h1>' +
      (p.quote ? '<div class="quote"><b>Trích dẫn từ ' + esc(p.quote.label) + '</b><br>' + esc(p.quote.text) + '</div>' : '') + '<p>' + body + '</p><p class="sm">' + UI.author(p.author) + ' · ' + UI.rel(p.ts) + '</p>' +
      (u && p.author === u.id ? UI.link('Xóa bài của tôi', 'post-del', { id }) : '') + '</article>' +
      '<h2>Phản hồi</h2>' + (u ? (UI.replyTo === 'post' ? UI.replyBox(id, null) : '<p><button class="btn" data-act="reply-open" data-id="post" data-post="' + id + '">Viết phản hồi</button></p>') : UI.note('<a href="' + UI.loginHref('#/cong-dong/' + id) + '">Đăng nhập (giả)</a> để trả lời, hỏi AI riêng hoặc lưu.')) +
      '<div class="card">' + (tops.length ? tops.map(c => commentHtml(c, 0, p)).join('') : '<p class="empty">Chưa có phản hồi.</p>') + '</div>';
  });
  UI.acts['post-expand'] = d => { UI.expand = d.id; UI.render(true); };
  UI.acts['reply-open'] = (d, el) => { UI.replyTo = d.id; UI.focus = 'rb-' + (d.id === 'post' ? d.post : d.id); UI.render(true); };
  UI.acts['reply-close'] = () => { UI.replyTo = null; UI.render(true); };
  UI.acts['reply-send'] = (d, el) => {
    const u = C.user(); if (!u) { UI.go(UI.loginHref(location.hash)); return; }
    const body = UI.v(d.ta).trim(); const err = document.getElementById(d.ta + '-e');
    if (body.length < 2) { err.textContent = 'Viết nội dung trước khi gửi.'; document.getElementById(d.ta).focus(); return; }
    const par = d.parent && C.state().comments.find(c => c.id === d.parent);
    if (par && par.status !== 'live') { err.textContent = 'Bình luận bạn định trả lời không còn hiển thị. Nội dung của bạn vẫn còn trong ô soạn, chưa gửi.'; return; }
    el.disabled = true; const res = C.addComment(u.id, d.post, d.parent || null, body, 'c|' + u.id + '|' + (d.parent || d.post) + '|' + body);
    if (res.err) { el.disabled = false; UI.toast(res.err); UI.render(true); return; }
    UI.replyTo = null; UI.toast(res.dup ? 'Bạn vừa gửi nội dung này rồi, CAT không gửi lần hai.' : 'Đã gửi trả lời công khai.'); UI.render(true);
  };
  UI.acts['cmt-edit'] = d => { UI.editing = d.id; UI.render(true); };
  UI.acts['cmt-edit-cancel'] = () => { UI.editing = null; UI.render(true); };
  UI.acts['cmt-edit-save'] = d => { const t = UI.v('edit-' + d.id); if (t.trim().length < 2) return; const er = C.editComment(d.id, t, (C.user() || {}).id || '-'); if (er.err) { UI.toast(er.err); UI.editing = null; UI.render(true); return; } UI.editing = null; UI.toast('Đã lưu bản sửa. Những ghi chú trích bản cũ sẽ ghi rõ nguồn đã được sửa.'); UI.render(true); };
  UI.acts['cmt-del'] = d => UI.confirm('Xóa bình luận của bạn?', '<p>Bình luận sẽ không còn hiển thị. Ghi chú riêng của người khác đã trích bình luận này sẽ che phần trích dẫn. Hội thoại AI dùng bình luận này sẽ che phần phụ thuộc.</p>', 'Xóa bình luận', () => { const er = C.setCommentStatus(d.id, 'deleted', (C.user() || {}).id || '-'); UI.toast(er && er.err ? er.err : 'Đã xóa bình luận.'); UI.render(true); }, true);
  UI.acts['post-del'] = d => UI.confirm('Xóa bài của bạn?', '<p>Bài và các phản hồi trong bài sẽ không còn hiển thị.</p>', 'Xóa bài', () => { const p = C.state().posts.find(x => x.id === d.id); if (!p || p.author !== (C.user() || {}).id) { UI.toast('Bạn chỉ xóa được bài của chính mình.'); return; } p.status = 'deleted'; C.save(); C.sweep(); UI.toast('Đã xóa bài.'); UI.go('#/cong-dong'); }, true);

  /* ---------- lưu từ bình luận ---------- */
  UI.acts['save-open'] = d => UI.go('#/luu/' + d.id);
  UI.route('luu/:id', CUS, (r, id) => {
    const rs = C.resolve({ t: 'comment', id, ver: (C.state().comments.find(c => c.id === id) || {}).ver }); const c = rs.c;
    if (!c || C.blocked(rs.state)) return '<div class="card"><h1 id="h1" tabindex="-1">Không lưu được</h1><p>' + esc(C.srcLabelNeutral) + '.</p>' + UI.a('Quay lại', '#/cong-dong') + '</div>';
    const f = C.draft('save:' + id) || {};
    return '<p><a href="#/cong-dong/' + c.post + '">← Về bài viết</a></p><h1 id="h1" tabindex="-1">Lưu vào ghi chú riêng</h1><div class="quote"><b>Lời gốc của ' + esc(authorName(c.author)) + '</b> · bản ' + c.ver + ' · ' + UI.fmtTs(c.ts) + ' ' + UI.PUB + '<br>' + esc(c.body) + '</div>' +
      UI.note('Ghi chú sẽ <b>riêng tư</b>. Việc lưu không cho AI, cộng đồng hay chuyên gia quyền đọc thêm bất cứ thứ gì.', 'priv') +
      '<fieldset class="card"><legend><b>Bạn muốn lưu gì?</b></legend><label><input type="radio" name="mode" value="quote" data-draft="save:' + id + '.mode"' + (f.mode !== 'bundle' ? ' checked' : '') + '> Chỉ lời gốc (kèm tác giả, nguồn, bản và thời điểm)</label><label><input type="radio" name="mode" value="bundle" data-draft="save:' + id + '.mode"' + (f.mode === 'bundle' ? ' checked' : '') + '> Cả bộ: lời gốc, câu hỏi của tôi, diễn giải và nhận xét của tôi</label></fieldset>' +
      '<div id="bundle-fields">' + UI.field('sv-q', 'Câu hỏi của tôi (tùy chọn)', f.q || '', { ta: 1 }) + UI.field('sv-own', 'Nhận xét của tôi (tùy chọn)', f.own || '', { ta: 1, hint: 'Chữ bạn tự viết luôn được giữ riêng với lời gốc.' }) + '<label><input type="checkbox" id="sv-expl"> Thêm diễn giải mẫu của CAT (giả lập, tách riêng)</label></div>' +
      '<p style="margin-top:14px"><button class="btn" data-act="save-do" data-id="' + id + '">Lưu ghi chú</button></p>';
  });
  C.draftObj = function (key) { return C.draft(key) || {}; };
  const draftSet = C.draft; // dạng "save:ID.mode"
  C.draft = function (key, v) {
    const m = /^(save:[^.]+)\.(.+)$/.exec(key); if (m) { const o = draftSet(m[1]) || {}; if (v === undefined) return o[m[2]]; o[m[2]] = v; return draftSet(m[1], o); }
    return draftSet(key, v);
  };
  UI.acts['save-do'] = d => {
    const u = C.user(), c = C.state().comments.find(x => x.id === d.id), rs = C.resolve({ t: 'comment', id: d.id, ver: c.ver });
    if (!u || C.blocked(rs.state)) { UI.toast('Không lưu được: ' + C.srcLabelNeutral + '.'); return; }
    const mode = (document.querySelector('input[name=mode]:checked') || {}).value || 'quote', q = UI.v('sv-q'), own = UI.v('sv-own'), expl = UI.v('sv-expl');
    const ref = { t: 'comment', id: c.id, ver: c.ver };
    const note = { titleSrc: true, kind: mode === 'bundle' ? 'bundle' : 'quote', title: (mode === 'bundle' ? 'Bộ ghi chú: ' : 'Lời gốc: ') + c.body.slice(0, 50), topic: (C.state().posts.find(p => p.id === c.post) || {}).topic, refs: [ref], quotes: [{ ref, text: c.body, authorName: authorName(c.author), ver: c.ver, at: c.ts }], own: mode === 'bundle' ? own : '', ask: mode === 'bundle' ? q : '', explain: mode === 'bundle' && expl ? 'Diễn giải mẫu (giả lập): ý chính của đoạn là “' + C.sentences(c.body)[0].slice(0, 120) + '”. Đây chưa phải kết luận.' : '' };
    const res = C.saveNote(u.id, note);
    if (res.dup) { UI.confirm('Bạn đã lưu lời gốc này rồi', '<p>Ghi chú đó vẫn còn. Bạn muốn mở bản cũ để sửa, hay tạo một bản mới có chủ đích?</p><div class="row"><a class="btn sec" href="#/ho-so/ghi-chu/' + res.id + '">Mở ghi chú cũ</a></div>', 'Tạo bản mới', () => { note.forceNew = true; const r2 = C.saveNote(u.id, note); C.draft('save:' + d.id, null); UI.toast('Đã tạo bản mới của ghi chú.'); UI.go('#/ho-so/ghi-chu/' + r2.id); }); return; }
    C.draft('save:' + d.id, null); UI.toast('Đã lưu vào ghi chú riêng.'); UI.go('#/ho-so/ghi-chu/' + res.id);
  };
})(self);
