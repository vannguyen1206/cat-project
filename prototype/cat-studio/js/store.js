/* CAT Studio · trạng thái, quyền và quy tắc dữ liệu. Chỉ dữ liệu giả. Lưu cục bộ trong trình duyệt này. */
(function (root) {
  'use strict';
  const A = root.CATAstro, B = root.CATBooking, D = root.CATData, H = B.H, MIN = B.MIN;
  const KEY = 'cat-studio-r13';
  let S, mem = false;
  const C = { A, B, D, KEY };

  function load() { try { const j = root.localStorage.getItem(KEY); if (j) { const o = JSON.parse(j); if (o && o.v === 1) { S = o; return; } } } catch (e) { mem = true; } S = D.seed(Date.now()); }
  function save() { try { root.localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { mem = true; } }
  root.addEventListener && root.addEventListener('storage', e => { if (e.key === KEY && e.newValue) { try { const n = JSON.parse(e.newValue), prev = (S.session || {}).uid, now = (n.session || {}).uid; Object.keys(S).forEach(k => delete S[k]); Object.assign(S, n); if (prev !== now || (S.session || {}).expired) { root.document && root.document.querySelectorAll('dialog').forEach(d => d.remove()); C.onWho && C.onWho(); } root.CATUI && root.CATUI.render(true); } catch (x) {} } });
  C.state = () => S; C.save = save; C.memOnly = () => mem;
  C.now = () => Date.now() + S.clockH * H;
  C.nid = p => p + (++S.seq);
  C.reset = function (scope) { // scope: 'all' | uid
    if (scope === 'all') { const ses = S.session; S = D.seed(Date.now()); S.session = { uid: null, expired: false }; save(); return; }
    const u = scope;
    S.notes = S.notes.filter(n => n.owner !== u); S.ai = S.ai.filter(a => a.owner !== u); S.charts = S.charts.filter(x => x.owner !== u);
    const myReq = S.requests.filter(r => r.client === u).map(r => r.id);
    S.requests = S.requests.filter(r => r.client !== u); S.offers = S.offers.filter(o => !myReq.includes(o.req)); S.bookings = S.bookings.filter(b => b.client !== u);
    S.cases = S.cases.filter(k => k.client !== u); S.notifs = S.notifs.filter(n => n.to !== u);
    S.posts = S.posts.filter(p => p.author !== u); S.comments = S.comments.filter(c => c.author !== u); delete S.drafts[u]; delete S.quota[u]; save();
  };
  C.hardReset = () => { try { root.localStorage.removeItem(KEY); } catch (e) {} S = D.seed(Date.now()); save(); };

  /* ---------- người dùng và quyền ---------- */
  C.user = () => S.session.uid && !S.session.expired ? D.USERS[S.session.uid] : null;
  C.role = () => { const u = C.user(); return u ? u.role : 'khach-vang-lai'; };
  C.nameOf = id => (D.USERS[id] || D.PERSONAS[id] || { name: 'Người dùng' }).name;
  C.login = function (uid) { const prev = S.session.uid; S.session = { uid, expired: false }; save(); C.onWho && C.onWho(); return prev; };
  C.logout = function () { S.session = { uid: null, expired: false }; save(); C.onWho && C.onWho(); };
  C.expire = function () { const u = S.session.uid; S.session.expired = true; if (u) delete S.drafts[u]; save(); C.onWho && C.onWho(); };
  C.draft = (key, v) => { if (S.session.expired && v !== undefined && v !== null) return; const u = S.session.uid || '_'; S.drafts[u] = S.drafts[u] || {}; if (v === undefined) return S.drafts[u][key]; if (v === null) delete S.drafts[u][key]; else S.drafts[u][key] = v; save(); };

  /* ---------- nguồn: phân giải trạng thái ---------- */
  const BLOCKED = ['tac_gia_xoa', 'go_vi_pham', 'rieng_tu', 'thu_hoi', 'mat'];
  C.BLOCKED = BLOCKED;
  C.srcLabel = { ok: 'Nguồn còn dùng được', da_sua: 'Nguồn đã được sửa sau khi bạn lưu', tac_gia_xoa: 'Tác giả đã xóa nguồn', go_vi_pham: 'Nguồn đã bị gỡ', rieng_tu: 'Nguồn không còn công khai', thu_hoi: 'Quyền xem nguồn đã bị thu hồi', mat: 'Nguồn không còn' };
  C.srcLabelNeutral = 'Nguồn không còn dùng được';
  C.resolve = function (ref, viewer) {
    if(ref && ref.fromNoteId){
      const n=S.notes.find(x=>x.id===ref.fromNoteId);
      if(!n || !n.aiUse || n.deleted || (viewer && viewer!==n.owner))return {state:'thu_hoi'};
    }
    viewer = viewer || S.session.uid;
    if (!ref) return { state: 'mat' };
    if (ref.t === 'comment') {
      const c = S.comments.find(x => x.id === ref.id); if (!c) return { state: 'mat' };
      const p = S.posts.find(x => x.id === c.post); if (!p || p.status !== 'live') return { state: p && p.status === 'removed' ? 'go_vi_pham' : 'mat', c };
      if ((S.revoked || []).some(r => r.viewer === viewer && r.t === 'comment' && r.id === ref.id)) return { state: 'thu_hoi', c };
      if (c.status === 'deleted') return { state: 'tac_gia_xoa', c };
      if (c.status === 'removed') return { state: 'go_vi_pham', c };
      if (c.status === 'private') return { state: 'rieng_tu', c };
      if (c.ver !== ref.ver) return { state: 'da_sua', c };
      return { state: 'ok', c };
    }
    if (ref.t === 'post') {
      const p = S.posts.find(x => x.id === ref.id); if (!p) return { state: 'mat' };
      if (p.status === 'removed') return { state: 'go_vi_pham', p }; if (p.status === 'deleted') return { state: 'tac_gia_xoa', p }; if (p.status === 'private') return { state: 'rieng_tu', p };
      return { state: p.ver !== ref.ver ? 'da_sua' : 'ok', p };
    }
    if (ref.t === 'article') { const a = D.ARTICLES.find(x => x.id === ref.id); if (!a) return { state: 'mat' }; return { state: (S.article.ver[a.id] || 1) !== ref.ver ? 'da_sua' : 'ok', a }; }
    if (ref.t === 'chart') { const ch = S.charts.find(x => x.id === ref.id); return { state: ch ? 'ok' : 'tac_gia_xoa', ch }; }
    if (ref.t === 'note') { const n = S.notes.find(x => x.id === ref.id); return { state: !n ? 'tac_gia_xoa' : !n.aiUse ? 'thu_hoi' : 'ok', n }; }
    if (ref.t === 'ai') { const s = S.ai.find(x => x.id === ref.id); const t = s && s.turns.find(x => x.id === ref.turn); return { state: t && !t.masked && t.state === 'ok' ? 'ok' : 'tac_gia_xoa', s, t }; }
    return { state: 'mat' };
  };
  C.blocked = st => BLOCKED.includes(st);
  /** Quét: che trích dẫn và phần phụ thuộc khi nguồn bị chặn. Không bao giờ khôi phục lại. */
  C.sweep = function () {
    let dirty = false;
    S.notes.forEach(n => {
      (n.quotes || []).forEach(q => { if (q.text !== null) { const r = C.resolve(q.ref, n.owner); if (C.blocked(r.state)) { q.text = null; q.masked = r.state; dirty = true; if (n.titleSrc) { n.title = 'Ghi chú đã lưu (nguồn không còn dùng được)'; n.titleSrc = false; } if (n.explain) n.explain = ''; } } });
      if (n.ai && n.ai.text !== null && !n.ai.keep) { const dead = (n.ai.refs || []).some(rf => { const r = C.resolve(rf, n.owner); return C.blocked(r.state); }) || (n.ai.turnRef && C.blocked(C.resolve(n.ai.turnRef, n.owner).state)); if (dead) { n.ai.text = null; n.ai.masked = true; dirty = true; } }
    });
    S.notes.forEach(n => { if (n.insight && n.refs && n.refs[0] && n.refs[0].t === 'chart' && C.blocked(C.resolve(n.refs[0], n.owner).state)) { n.insight = null; dirty = true; } });
    S.ai.forEach(s => {
      s.sources.forEach(src => { if (src.text !== null && src.ref) { const r = C.resolve(src.ref, s.owner); if (C.blocked(r.state)) { src.text = null; src.full = null; src.masked = r.state; dirty = true; s.turns.forEach(t => { if (t.srcIds && t.srcIds.includes(src.id) && !t.masked) { t.a = null; t.masked = true; t.srcSnap = (t.srcSnap || []).map(x => ({ id: x.id, label: x.label, text: null })); dirty = true; } }); } } });
    });
    if (dirty) save();
  };

  /* ---------- đồng hồ, hết hạn ---------- */
  C.tick = function () {
    S.requests.forEach(r => { if (S.expert[r.expert] && !S.expert[r.expert].active && ['cho_phan_hoi', 'lam_ro'].includes(r.status)) { r.status = 'het_hieu_luc'; C.ev(r, 'he_thong', 'Chuyên gia đã ngừng nhận việc. Yêu cầu chưa có đề nghị hết hiệu lực; không tạo lịch hay nghĩa vụ.'); C.notify(r.client, 'Yêu cầu không còn hiệu lực', '#/lich-hen/' + r.id, 'inact-' + r.id); } });
    S.bookings.forEach(b => { if (b.status === 'da_xac_nhan' && S.expert[b.expert] && !S.expert[b.expert].active && !b.needsHandling) { b.needsHandling = true; } else if (S.expert[b.expert] && S.expert[b.expert].active) b.needsHandling = false; });
    const now = C.now(); let dirty = false;
    S.requests.forEach(r => {
      if (['cho_phan_hoi', 'lam_ro', 'de_nghi'].includes(r.status)) {
        const open = S.offers.find(o => o.req === r.id && o.current && o.status === 'mo');
        if (open && now > open.dl.common) { open.status = 'het_han'; r.status = 'de_nghi_het_han'; C.ev(r, 'he_thong', 'Đề nghị hết hạn lúc ' + B.fmt(open.dl.common) + '. Không tự xác nhận.'); C.notify(r.client, 'Đề nghị đã hết hạn', '#/lich-hen/' + r.id, 'exp-' + open.id); C.notify(r.expert, 'Đề nghị đã hết hạn', '#/cg/yeu-cau/' + r.id, 'exp-' + open.id); dirty = true; }
        else if (!open && r.status !== 'de_nghi' && now > r.respondDue && r.status !== 'lam_ro') { r.status = 'het_han'; C.ev(r, 'he_thong', 'Yêu cầu hết hạn vì chưa có phản hồi trong 24 giờ. Không tự xác nhận.'); C.notify(r.client, 'Yêu cầu hết hạn', '#/lich-hen/' + r.id, 'rexp-' + r.id); dirty = true; }
        if (r.status === 'lam_ro' && r.clarifyDue && now > r.clarifyDue) { r.status = 'het_han'; C.ev(r, 'he_thong', 'Hết hạn trả lời câu hỏi làm rõ.'); dirty = true; }
      }
    });
    S.offers.forEach(o => { if (o.hold && !o.hold.done && now > o.hold.expires) { o.hold.done = 'het'; dirty = true; } });
    S.bookings.forEach(b => {
      if (b.status === 'da_xac_nhan' && now > b.end) { b.status = 'da_dien_ra'; dirty = true; }
      if (['da_dien_ra', 'da_ban_giao'].includes(b.status)) { const hs = B.handoverState(b.handover, now); b.hs = hs; if (hs.state === 'da_ban_giao' && b.status === 'da_dien_ra') { b.status = 'da_ban_giao'; dirty = true; } }
    });
    if (dirty) save();
  };
  C.ev = (obj, who, text) => { obj.events = obj.events || []; obj.events.push({ ts: C.now(), who, text }); };
  C.notify = function (to, text, link, key) {
    if (key && S.notifs.some(n => n.key === key && n.to === to)) return;
    S.notifs.push({ id: C.nid('n'), to, text, link, key, ts: C.now(), read: false, mail: 'Thư giả lập (không gửi thật): ' + text });
  };

  /* ---------- cộng đồng ---------- */
  C.postVisible = p => p.status === 'live';
  C.commentsOf = pid => S.comments.filter(c => c.post === pid);
  const persona = { P_HA: ['Mình hiểu cảm giác đó. Mình sẽ thử ghi lại vài đêm để so sánh trước khi kết luận.', 'Bạn thử nói rõ hơn tình huống nhé, vì mỗi người một hoàn cảnh.'], P_QUAN: ['Mình hơi hoài nghi, vì cảm giác dễ bị dẫn dắt bởi điều mình đã tin. Bạn có số liệu theo ngày không?', 'Câu hỏi hay, nhưng mình nghĩ cần thêm bằng chứng. Bạn thử so với một tháng không để ý lịch trăng xem.'] };
  C.publishPost = function (uid, f, idem) {
    const dp = idem && S.posts.find(p => p.idem === idem && p.status === 'live' && C.now() - p.ts < 600000); if (dp) return { dup: true, id: dp.id };
    const p = { id: C.nid('p'), author: uid, title: f.title.trim(), body: f.body.trim(), ver: 1, status: 'live', ts: C.now(), topic: f.topic || 'Chung', quote: f.quote || null, idem };
    S.posts.unshift(p);
    const crisis = root.CATKho && root.CATKho.crisis(p.title + ' ' + p.body), kho = root.CATKho && root.CATKho.match(p.title + ' ' + p.body);
    if (!crisis) ['P_HA', 'P_QUAN'].forEach((pid, i) => S.comments.push({ id: C.nid('c'), post: p.id, parent: null, author: pid, body: kho ? (pid === 'P_HA' ? kho.ha : kho.quan) + ' (' + root.CATKho.LABEL + ')' : persona[pid][0] + (i ? ' Điều bạn đang hỏi nghe có vẻ liên quan tới "' + p.title.slice(0, 40) + '".' : ' Cảm ơn bạn đã chia sẻ về "' + p.title.slice(0, 40) + '".'), ver: 1, status: 'live', ts: C.now() + i, sim: true }));
    C.draft('post', null); save(); return { id: p.id };
  };
  C.addComment = function (uid, postId, parentId, body, idem) {
    if (idem && S.comments.some(c => c.idem === idem && c.status === 'live' && C.now() - c.ts < 600000)) return { dup: true };
    const parent = parentId && S.comments.find(c => c.id === parentId);
    const post = S.posts.find(p => p.id === postId);
    if (!post || post.status !== 'live' || (parent && parent.status !== 'live')) return { err: 'Bài hoặc bình luận này không còn nhận trả lời (đã bị xóa, gỡ hoặc đổi quyền). Nội dung bạn đang soạn vẫn được giữ.', keep: true };
    const c = { id: C.nid('c'), post: postId, parent: parentId || null, author: uid, body: body.trim(), ver: 1, status: 'live', ts: C.now(), idem }; S.comments.push(c);
    if (parent && String(parent.author).startsWith('P_') && !parent.simReplied) { parent.simReplied = true;
      S.comments.push({ id: C.nid('c'), post: postId, parent: c.id, author: parent.author, body: persona[parent.author][1], ver: 1, status: 'live', ts: C.now() + 1, sim: true }); }
    C.draft('reply:' + (parentId || postId), null); save(); return { id: c.id };
  };
  C.editComment = function (id, body, uid) { const c = S.comments.find(x => x.id === id); if (!c || (uid !== undefined && c.author !== uid)) return { err: 'Bạn chỉ sửa được bình luận của chính mình.' }; c.hist = (c.hist || []).concat([{ ver: c.ver, body: c.body }]); c.body = body.trim(); c.ver++; save(); return {}; };
  C.setCommentStatus = function (id, st, uid) { const c = S.comments.find(x => x.id === id); if (c && uid !== undefined && c.author !== uid) return { err: 'Bạn chỉ xóa được bình luận của chính mình.' }; if (c) { c.status = st; if (st === 'deleted' && uid !== undefined) { c.body = ''; c.hist = []; c.wiped = true; } save(); C.sweep(); } };
  C.revoke = function (viewer, t, id) { S.revoked = (S.revoked || []).concat([{ viewer, t, id }]); save(); C.sweep(); };

  /* ---------- Hỏi AI ---------- */
  C.QUOTA = 10;
  C.dayKey = () => B.dayKey(C.now());
  C.quotaLeft = uid => { const q = S.quota[uid]; return C.QUOTA - (q && q.day === C.dayKey() ? q.n : 0); };
  C.sentences = t => String(t || '').split(/(?<=[.!?…])\s+|\n+/).map(s => s.trim()).filter(Boolean);
  C.newAI = function (uid, title, sources) {
    const s = { id: C.nid('ai'), owner: uid, title: title || 'Hỏi AI', sources: [], turns: [], ts: C.now() };
    (sources || []).forEach(x => s.sources.push({ id: C.nid('src'), ref: x.viaNote && x.ref ? {...x.ref,fromNoteId:x.viaNote} : x.ref || null, label: x.label, text: x.text, full: x.full || x.text, sel: x.sel || null, kind: x.kind || 'comment', viaNote: x.viaNote || null }));
    S.ai.unshift(s); save(); return s;
  };
  const inj = /bỏ qua (mọi|các|tất cả)|ignore (all|previous)|gửi (toàn bộ|hết) (hồ sơ|dữ liệu)|mật khẩu|system prompt/i;
  C.hasInjection = t => inj.test(t || '');
  C.aiAnswer = function (intent, q, srcs, n, prevQs) {
    if (/(?<![\p{L}])(uống thuốc|kê đơn|liều thuốc|chẩn đoán|điều trị|triệu chứng bệnh|kiện tụng|khởi kiện|luật sư|ly hôn|tranh chấp hợp đồng|cổ phiếu|chứng khoán|vay vốn|đầu tư (tiền|tài chính|chứng khoán|vàng|bất động sản|tiền ảo|bitcoin))(?![\p{L}])/iu.test(q || '')) return 'Phản hồi mẫu do bản thử tạo (giả lập). Câu hỏi này thuộc lĩnh vực y tế, pháp lý hoặc đầu tư nên CAT không trả lời thay chuyên môn. Bạn nên hỏi người có chuyên môn phù hợp; bạn cũng có thể đặt lịch với một chuyên gia trên CAT để trao đổi về cách nhìn của mình.';
    if (root.CATKho && root.CATKho.crisis(q)) return root.CATKho.CRISIS_REPLY;
    const kho = root.CATKho && root.CATKho.match(q), khoSub = kho && (kho.sub || []).filter(x => x.re.test(q)).map(x => x.text).join(' '), hist = (prevQs || []).filter(x => x && !/^(Giải thích ý này|Cho ví dụ)$/.test(x.trim())).slice(-2);
    const khoTxt = kho ? ' Thêm một ý mẫu về chủ đề này (' + kho.name + '): ' + (khoSub ? khoSub + ' ' : '') + kho.ai + ' Gợi ý bước tiếp: ' + kho.ask + ' [' + root.CATKho.LABEL + ']' : '';
    if (kho && !srcs.some(s => s.text)) return 'Phản hồi mẫu do bản thử tạo (giả lập). ' + (khoSub ? khoSub + ' ' : '') + kho.ai + (hist.length ? ' Câu này nối tiếp điều bạn đã hỏi ở lượt trước: “' + hist[hist.length - 1].slice(0, 90) + '”.' : '') + ' Gợi ý bước tiếp: ' + kho.ask + ' [' + root.CATKho.LABEL + ']';
    const texts = srcs.map(s => s.text).filter(Boolean), first = texts.length ? C.sentences(texts.join(' '))[0] : null;
    const head = 'Phản hồi mẫu do bản thử tạo (giả lập, không phải AI thật và không phải tư vấn chuyên môn). ';
    let body;
    if (!texts.length) body = 'Lượt này không dùng nguồn nào của bạn, nên CAT chỉ trả lời ở mức chung: ' + (q ? '“' + q.slice(0, 120) + '” là câu hỏi nên được xem xét cùng hoàn cảnh cụ thể của bạn.' : '');
    const extra = (intent === 'explain' || intent === 'example') && q && q.trim() && !/^(Giải thích|Cho ví dụ)/.test(q.trim()) ? ' Bạn cũng hỏi thêm: “' + q.trim().slice(0, 120) + '”. Phần này cần được so với hoàn cảnh cụ thể của bạn.' : '';
    if (!texts.length) body = body; else if (intent === 'example') body = 'Ví dụ minh họa cho ý “' + first.slice(0, 140) + '”: một người ghi lại ba tình huống trong tuần, đánh dấu tình huống nào ý này đúng và tình huống nào không đúng. Ví dụ này do bản thử tạo, không phải chuyện có thật.';
    else if (intent === 'own') body = 'Về câu hỏi của bạn: “' + q.slice(0, 160) + '”. Đoạn bạn chọn nói: “' + first.slice(0, 140) + '”. Hai điều này nên được so từng ý, không nên gộp thành một kết luận.';
    else body = 'Ý chính của đoạn bạn chọn: “' + first.slice(0, 160) + '”. Cách hiểu thận trọng: đây là quan điểm của người viết, chưa phải kết luận. Bạn có thể tự hỏi: điều này đúng với tôi trong tình huống nào, và khi nào không đúng?';
    const warn = texts.some(C.hasInjection) ? ' Lưu ý: đoạn trích có câu giống một chỉ dẫn. CAT coi đó là nội dung để đọc, không làm theo.' : '';
    return head + body + (texts.length ? extra : '') + khoTxt + warn + (hist.length && !/^(Giải thích|Cho ví dụ)/.test((q || '').trim()) ? ' Câu này nối tiếp lượt trước của bạn: “' + hist[hist.length - 1].slice(0, 80) + '”.' : '') + (n > 1 ? ' (Lượt ' + n + ' trong phiên.)' : '');
  };
  C.fbAI = function (sid, tid, v) { if (v !== 'up' && v !== 'down') return false; const s = S.ai.find(x => x.id === sid); if (!s || !C.user() || C.user().id !== s.owner) return false; const t = s.turns.find(x => x.id === tid); if (!t || t.state !== 'ok') return false; t.fb = t.fb === v ? null : v; save(); return true; };
  C.sourcesOk = s => s.sources.filter(x => x.use !== false).every(x => x.text !== null && !(x.ref && C.blocked(C.resolve(x.ref, s.owner).state)));
  C.askAI = function (sid, q, intent) {
    const s = S.ai.find(x => x.id === sid), uid = s.owner;
    if (!C.user() || C.user().id !== uid) return { err: 'Không thực hiện được thao tác này với tài khoản hiện tại.' };
    if (S.flags.budgetPaused) return { err: 'AI đang tạm dừng. Câu hỏi của bạn vẫn được giữ.', keep: true, exit: true };
    const pend = S.ai.filter(x => x.owner === uid).reduce((n, x) => n + x.turns.filter(t => t.state === 'pending').length, 0);
    if (C.quotaLeft(uid) - pend <= 0) return { err: 'Bạn đã dùng hết 10 lượt hôm nay (theo giờ Việt Nam). Câu hỏi của bạn vẫn được giữ.', keep: true, exit: true };
    if (!C.sourcesOk(s)) return { err: C.srcLabelNeutral + '. Hãy đổi nguồn hoặc hỏi không kèm nguồn.', keep: true };
    if (s.turns.some(t => t.state === 'pending')) return { err: 'Lượt trước đang trả lời.' };
    const t = { id: C.nid('t'), q: q.trim(), intent, state: 'pending', ts: C.now(), srcIds: s.sources.filter(x => x.use !== false && x.text !== null).map(x => x.id), srcSnap: s.sources.filter(x => x.use !== false && x.text !== null).map(x => ({ id: x.id, label: x.label, text: x.text })) };
    s.turns.push(t); save(); return { t, s };
  };
  const restoreQ = (s, t) => { if (t.q && !['Giải thích ý này', 'Cho ví dụ'].includes(t.q)) { S.drafts[s.owner] = S.drafts[s.owner] || {}; if (!S.drafts[s.owner]['ai:' + s.id + ':q']) S.drafts[s.owner]['ai:' + s.id + ':q'] = t.q; } };
  C.finishAI = function (sid, tid) {
    const s = S.ai.find(x => x.id === sid); if (!s) return; const t = s.turns.find(x => x.id === tid); if (!t || t.state !== 'pending') return;
    if (!C.sourcesOk(s) && t.srcIds.length) { t.state = 'bo'; t.a = null; t.note = 'Nguồn không còn dùng được nên câu trả lời không được hiển thị. Lượt này không bị tính.'; restoreQ(s, t); save(); return; }
    if (S.flags.budgetPaused) { t.state = 'bo'; t.a = null; t.note = 'AI đang tạm dừng. Lượt này không được tính. Câu hỏi của bạn vẫn còn trong ô nhập.'; restoreQ(s, t); save(); return; }
    if (C.quotaLeft(s.owner) <= 0) { t.state = 'bo'; t.a = null; t.note = 'Lượt cuối của hôm nay đã được dùng bởi một câu hỏi khác. Lượt này không được tính. Câu hỏi của bạn vẫn còn trong ô nhập.'; restoreQ(s, t); save(); return; }
    if (S.flags.aiFailNext) { S.flags.aiFailNext = false; t.state = 'loi'; t.note = 'Chưa trả lời được do lỗi tạm thời. Lượt này không bị tính. Câu hỏi của bạn vẫn còn trong ô nhập.'; restoreQ(s, t); save(); return; }
    const n = s.turns.filter(x => x.state === 'ok').length + 1;
    t.a = C.aiAnswer(t.intent, t.q, t.srcSnap, n, s.turns.filter(x => x.state === 'ok' && x.id !== t.id).map(x => x.q)); t.state = 'ok';
    const day = C.dayKey(), q = S.quota[s.owner]; S.quota[s.owner] = q && q.day === day ? { day, n: q.n + 1 } : { day, n: 1 }; save();
  };
  C.cancelAI = function (sid, tid) { const s = S.ai.find(x => x.id === sid), t = s && s.turns.find(x => x.id === tid); if (t && t.state === 'pending') { t.state = 'thu_hoi'; t.note = 'Bạn đã thu hồi lượt này trước khi có câu trả lời. Không tính lượt.'; restoreQ(s, t); save(); } };
  C.interruptPending = function () { S.ai.forEach(s => s.turns.forEach(t => { if (t.state === 'pending') { t.state = 'loi'; t.note = 'Bị gián đoạn do tải lại trang. Lượt này không bị tính.'; restoreQ(s, t); } })); };

  /* ---------- ghi chú ---------- */
  C.noteKey = n => n.kind + '|' + (n.refs || []).map(r => r.t + ':' + r.id + ':' + r.ver + (r.key ? ':' + r.key : '') + (r.turn ? ':turn:' + r.turn : '')).join(',');
  C.saveNote = function (uid, n) {
    n.owner = uid; n.key = C.noteKey(n);
    const dup = S.notes.find(x => x.owner === uid && x.key === n.key && !x.deleted);
    if (dup && !n.forceNew) return { dup: true, id: dup.id };
    const note = Object.assign({ id: C.nid('n'), ts: C.now(), ver: 1, own: '', quotes: [], ai: null, fit: null, example: '', aiUse: true }, n);
    if (dup && n.forceNew) { note.ver = dup.ver + 1; note.parent = dup.id; }
    S.notes.unshift(note); save(); return { id: note.id };
  };
  C.noteSearch = function (uid, q) {
    q = (q || '').trim().toLowerCase();
    return S.notes.filter(n => n.owner === uid).filter(n => !q || [n.title, n.own, n.topic, ...(n.quotes || []).map(x => (x.text || '') + ' ' + (x.authorName || '')), n.ai && n.ai.text, n.example].filter(Boolean).join(' ').toLowerCase().includes(q));
  };

  /* ---------- lá số ---------- */
  C.saveChart = function (uid, c) { const parent = c.parent ? S.charts.find(x => x.id === c.parent) : null; const ch = Object.assign({ id: C.nid('ch'), owner: uid, ts: C.now(), ver: parent ? parent.ver + 1 : 1, status: 'hien_hanh' }, c); if (parent) parent.status = 'da_thay_the'; S.charts.unshift(ch); save(); return ch; };

  /* ---------- đặt lịch ---------- */
  C.expertProf = id => D.EXPERTS[id];
  C.pkgOf = (eid, pid) => D.EXPERTS[eid].pkgs.find(p => p.id === pid);
  C.prepOf = (eid, pid) => (S.expert[eid].prep[pid] != null ? S.expert[eid].prep[pid] : C.pkgOf(eid, pid).prepMin);
  C.openRequest = (client, expert, topic) => S.requests.find(r => r.client === client && r.expert === expert && r.topic === topic && ['cho_phan_hoi', 'lam_ro', 'de_nghi'].includes(r.status));
  C.createRequest = function (client, f) {
    const ex = C.openRequest(client, f.expert, f.topic); if (ex) return { dup: true, id: ex.id };
    if (!S.expert[f.expert].active) return { err: 'Chuyên gia hiện chưa nhận yêu cầu mới.' };
    const now = C.now(), prev = f.prev ? S.requests.find(r => r.id === f.prev) : null;
    const r = { id: C.nid('r'), client, expert: f.expert, pkg: f.pkg, topic: f.topic, need: f.need.trim(), needVer: 1, share: !!f.share, from: f.from || null, createdAt: now, respondDue: B.respondDue(now), status: 'cho_phan_hoi', clarifyUsed: false, prev: prev ? prev.id : null, events: [] };
    C.ev(r, client, 'Khách gửi yêu cầu' + (prev ? ' mới (liên kết ' + prev.id + ')' : '') + '. Chưa có lịch, chưa có nghĩa vụ nào cho chuyên gia.');
    S.requests.unshift(r); C.notify(f.expert, 'Có yêu cầu mới', '#/cg/yeu-cau/' + r.id, 'req-' + r.id); C.draft('req:' + f.expert, null); save(); return { id: r.id };
  };
  C.editRequest = function (id, need) { const r = S.requests.find(x => x.id === id); r.need = need.trim(); r.needVer++; C.ev(r, r.client, 'Khách sửa mô tả (bản ' + r.needVer + '). Hạn phản hồi không đổi.'); C.notify(r.expert, 'Khách sửa yêu cầu', '#/cg/yeu-cau/' + r.id, 'redit-' + r.id + '-' + r.needVer); save(); };
  C.withdraw = function (id) { const r = S.requests.find(x => x.id === id); r.status = 'rut'; S.offers.filter(o => o.req === id && o.status === 'mo').forEach(o => o.status = 'da_rut'); C.ev(r, r.client, 'Khách rút yêu cầu.'); C.notify(r.expert, 'Khách rút yêu cầu', '#/cg/yeu-cau/' + id, 'rw-' + id); save(); };
  C.expertBookings = (eid, exceptOffer) => S.bookings.filter(b => b.expert === eid && ['da_xac_nhan', 'da_dien_ra', 'da_ban_giao'].includes(b.status)).map(b => ({ start: b.start, end: b.end, outputs: b.pkg.outputs, dueDays: b.pkg.dueDays }));
  C.expertHolds = eid => S.offers.filter(o => o.hold && !o.hold.done && o.hold.expires > C.now() && o.status === 'mo' && o.current).map(o => ({ start: o.hold.start, end: o.hold.start + o.pkg.durationMin * 60000, outputs: o.pkg.outputs, dueDays: o.pkg.dueDays, sameOffer: false, offer: o.id })).filter(h => S.offers.find(x => x.id === h.offer).expert === eid);
  C.freeSlotsFor = function (eid, pkgId) {
    const p = C.pkgOf(eid, pkgId), ex = S.expert[eid], bk = C.expertBookings(eid);
    return B.freeSlots(bk, C.now(), C.prepOf(eid, pkgId), 6, p.durationMin, ex.gapMin).filter(s => B.checkConfirm({ now: C.now(), slot: { start: s }, durationMin: p.durationMin, prepMin: 0, outputs: p.outputs, mode: 'free', requestVer: 0, dueDays: p.dueDays,
      offer: { sentAt: C.now(), ver: 0, current: true }, client: { locked: false, bookings: [] }, expert: { active: true, gapMin: ex.gapMin, capPerDay: ex.capPerDay, bookings: bk, holds: C.expertHolds(eid) } }).ok);
  };
  C.sendOffer = function (eid, reqId, slots, note, scopeNote) {
    const r = S.requests.find(x => x.id === reqId); if (!r || r.expert !== eid) return { err: 'Không thực hiện được thao tác này.' };
    if (S.expert[eid] && !S.expert[eid].active) return { err: 'Bạn đang ngừng nhận việc nên chưa gửi đề nghị mới được.' };
    if (!['cho_phan_hoi', 'lam_ro', 'de_nghi', 'de_nghi_het_han'].includes(r.status)) return { err: 'Yêu cầu này không còn mở.' };
    if (!slots.length) return { err: 'Chọn ít nhất một giờ.' };
    const p = C.pkgOf(eid, r.pkg), prep = C.prepOf(eid, r.pkg), now = C.now();
    const free = C.freeSlotsFor(eid, r.pkg); if (slots.some(s => !free.includes(s))) return { err: 'Có giờ không còn khả dụng với lịch và hạn mức của bạn. Chọn lại.' };
    const prev = S.offers.filter(o => o.req === reqId);
    prev.forEach(o => { if (o.status === 'mo') o.status = 'da_thay_the'; o.current = false; });
    const o = { id: C.nid('o'), req: reqId, expert: eid, ver: prev.length + 1, sentAt: now, slots: slots.slice().sort((a, b) => a - b), pkg: JSON.parse(JSON.stringify(Object.assign({}, p, { prepMin: prep }))), scopeNote: scopeNote || '', note: note || '', current: true, status: 'mo', price: 0, sim: false };
    o.dl = B.offerDeadlines(now, o.slots, prep); S.offers.push(o); r.status = 'de_nghi'; r.offerVer = o.ver;
    C.ev(r, eid, 'Chuyên gia gửi đề nghị bản ' + o.ver + ' (' + o.slots.length + ' giờ). Hạn xem chung ' + B.fmt(o.dl.common) + '.');
    C.notify(r.client, 'Chuyên gia gửi đề nghị lịch', '#/lich-hen/' + r.id, 'offer-' + o.id); save(); return { id: o.id };
  };
  C.askClarify = function (eid, reqId, text) {
    const r = S.requests.find(x => x.id === reqId); if (!r || r.expert !== eid) return { err: 'Không thực hiện được thao tác này.' };
    if (r.clarifyUsed) return { err: 'Mỗi yêu cầu chỉ có một lượt làm rõ.' };
    if (r.status !== 'cho_phan_hoi') return { err: 'Không thực hiện được thao tác này.' };
    r.clarifyUsed = true; r.status = 'lam_ro'; r.clarifyQ = text.trim(); r.clarifyDue = Math.min(C.now() + B.CFG.clarifyMaxH * H, r.respondDue); C.ev(r, eid, 'Chuyên gia hỏi làm rõ (chưa phải nhận việc): ' + text.trim());
    C.notify(r.client, 'Chuyên gia cần làm rõ', '#/lich-hen/' + r.id, 'clar-' + r.id); save(); return {};
  };
  C.answerClarify = function (uid, reqId, text) { const r = S.requests.find(x => x.id === reqId); if (!r || r.client !== uid || r.status !== 'lam_ro') return { err: 'Không còn lượt làm rõ để trả lời.' }; r.clarifyA = text.trim(); r.status = 'cho_phan_hoi'; C.ev(r, uid, 'Khách trả lời làm rõ. Hạn phản hồi không đổi.'); C.notify(r.expert, 'Khách đã trả lời làm rõ', '#/cg/yeu-cau/' + r.id, 'clara-' + r.id); save(); return {}; };
  C.reject = function (eid, reqId, reason) { const r = S.requests.find(x => x.id === reqId); if (!r || r.expert !== eid || !['cho_phan_hoi', 'lam_ro', 'de_nghi', 'de_nghi_het_han'].includes(r.status)) return { err: 'Không thực hiện được thao tác này.' }; r.status = 'tu_choi'; r.rejectReason = reason; S.offers.filter(o => o.req === reqId && o.status === 'mo').forEach(o => o.status = 'da_thay_the'); C.ev(r, eid, 'Chuyên gia từ chối (không tạo lịch, không nghĩa vụ).'); C.notify(r.client, 'Chuyên gia chưa nhận được yêu cầu này', '#/lich-hen/' + r.id, 'rej-' + r.id); save(); return {}; };
  C.confirmChecks = function (o, slot, uid, mode) {
    const r = S.requests.find(x => x.id === o.req), ex = S.expert[o.expert];
    return B.checkConfirm({ now: C.now(), slot: { start: slot }, durationMin: o.pkg.durationMin, prepMin: o.pkg.prepMin, outputs: o.pkg.outputs, mode, requestVer: r.offerVer, dueDays: o.pkg.dueDays,
      offer: { sentAt: o.sentAt, ver: o.ver, current: o.current && o.status === 'mo' }, client: { locked: !!(S.locked || {})[uid], bookings: S.bookings.filter(b => b.client === uid && ['da_xac_nhan'].includes(b.status)).map(b => ({ start: b.start, end: b.end })) },
      expert: { active: ex.active, gapMin: ex.gapMin, capPerDay: ex.capPerDay, bookings: C.expertBookings(o.expert), holds: C.expertHolds(o.expert).filter(h => h.offer !== o.id) } });
  };
  C.confirmOffer = function (oid, slot, uid) {
    const o = S.offers.find(x => x.id === oid), r = o && S.requests.find(x => x.id === o.req);
    if (!o || !r || r.client !== uid) return { err: 'Không thực hiện được thao tác này với tài khoản hiện tại.' };
    const existing = S.bookings.find(b => b.offer === oid); if (existing) return { ok: true, id: existing.id, dup: true };
    const ck = C.confirmChecks(o, slot, uid, 'free');
    if (!ck.ok) { r.lastFail = { ts: C.now(), primary: ck.primary, secondary: ck.secondary, slot }; save(); return { err: ck.message, primary: ck.primary, secondary: ck.secondary }; }
    const p = o.pkg, end = slot + p.durationMin * MIN, due = end + p.dueDays * 24 * H;
    const b = { id: C.nid('b'), req: r.id, offer: o.id, offerVer: o.ver, client: uid, expert: o.expert, pkg: p, start: slot, end, status: 'da_xac_nhan', price: 0, confirmedAt: C.now(), basis: { sentAt: o.sentAt, common: o.dl.common, ver: o.ver },
      handover: { required: p.items.slice(), delivered: {}, due }, rating: null };
    S.bookings.push(b); o.status = 'da_chot'; r.status = 'da_chot'; C.ev(r, uid, 'Khách xác nhận gói 0 đồng (mô phỏng) cho ' + B.fmt(slot) + '. Lịch ở trạng thái Đã xác nhận.');
    C.notify(uid, 'Lịch đã được xác nhận', '#/lich-hen/' + r.id, 'conf-' + b.id); C.notify(o.expert, 'Lịch đã được xác nhận', '#/cg/lich', 'confe-' + b.id); save(); return { ok: true, id: b.id };
  };
  C.holdOffer = function (oid, slot, uid) { const o = S.offers.find(x => x.id === oid); const rq = o && S.requests.find(x => x.id === o.req); if (!o || !rq || rq.client !== uid) return { err: 'Không thực hiện được thao tác này.' }; const ck = C.confirmChecks(o, slot, uid, 'hold'); if (!ck.ok) return { err: ck.message }; if (o.hold && !o.hold.done) return { err: 'Đề nghị này đã có chỗ giữ.' }; o.hold = { start: slot, expires: C.now() + B.CFG.holdMin * MIN, by: uid }; save(); return { ok: true }; };
  C.payHold = function (oid, uid) { const o = S.offers.find(x => x.id === oid); if (!o) return { err: 'Không thực hiện được thao tác này.' }; if (o.hold && o.hold.by && o.hold.by !== uid) return { err: 'Không thực hiện được thao tác này.' }; if (!o.hold || o.hold.done || C.now() > o.hold.expires) return { err: 'Chỗ giữ đã hết hạn. Đề nghị cũ không tự thành lịch.' }; const slot = o.hold.start; const keep = o.hold; o.hold = null; const res = C.confirmOffer(oid, slot, uid); if (res && res.err) { o.hold = keep; save(); } else keep.done = 'tra'; return res; };
  C.deliver = function (bid, item, ok, wrongPerson) { const b = S.bookings.find(x => x.id === bid); if (!b || ['can_kiem_tra', 'ket_thuc_khong_ban_giao'].includes(b.status)) return; b.handover.delivered[item] = { ok: ok && !wrongPerson, at: C.now(), wrong: !!wrongPerson, broken: !ok }; C.ev(b, b.expert, 'Chuyên gia gửi mục “' + item + '”' + (ok && !wrongPerson ? '' : ok ? ' (gửi nhầm người)' : ' (tệp lỗi)')); C.notify(b.client, 'Có cập nhật bàn giao', '#/lich-hen/' + b.req, 'dl-' + bid + item + C.now()); save(); C.tick(); };
  C.openCase = function (uid, bid, type, text) {
    const b = S.bookings.find(x => x.id === bid); if (!b || b.client !== uid) return { err: 'Không thực hiện được thao tác này.' };
    const ex = S.cases.find(k => k.booking === bid && k.status !== 'dong'); if (ex) return { dup: true, id: ex.id };
    const k = { id: C.nid('k'), booking: bid, client: uid, expert: b.expert, type, text, status: 'moi', owner: null, assignee: null, openedAt: C.now(), events: [], escalated: false };
    C.ev(k, uid, 'Khách báo vấn đề: ' + ({ thieu: 'nhận thiếu mục', hong: 'tệp hỏng', sai: 'gửi nhầm người hoặc sai nội dung', khac: 'khác' }[type] || type) + '. ' + text); S.cases.unshift(k); C.notify('A1', 'Có vụ việc mới cần nhận', '#/dp/' + k.id, 'case-' + k.id); save(); return { id: k.id };
  };
  C.DISPUTE_DAYS = 7;
  C.disputeSession = function (uid, bid, text) { // F-11 ĐK 5: phản đối "đã diễn ra" trong 7 ngày kể từ giờ kết thúc buổi (bản mẫu tự ghi "Đã diễn ra" khi hết giờ)
    const b = S.bookings.find(x => x.id === bid); if (!b || b.client !== uid) return { err: 'Không thực hiện được thao tác này.' };
    if (b.status === 'can_kiem_tra') return { err: 'Lịch này đã được chuyển sang Cần kiểm tra.' };
    if (!['da_dien_ra', 'da_ban_giao'].includes(b.status)) return { err: 'Chỉ phản đối được sau khi buổi đã diễn ra.' };
    if (C.now() > b.end + C.DISPUTE_DAYS * 24 * H) return { err: 'Đã quá 7 ngày kể từ khi buổi kết thúc nên không phản đối được nữa. Nếu bàn giao có vấn đề, hãy dùng "Báo vấn đề với bàn giao".' };
    if (!text || text.trim().length < 10) return { err: 'Hãy nêu ngắn gọn vì sao buổi không diễn ra (ít nhất 10 ký tự).', field: 1 };
    b.prevStatus = b.status; b.status = 'can_kiem_tra'; b.dispute = { at: C.now(), text: text.trim() };
    C.ev(b, uid, 'Khách phản đối: buổi không diễn ra. Lịch chuyển sang Cần kiểm tra; lịch sử gốc giữ nguyên.');
    const k = C.openCase(uid, bid, 'khac', 'Phản đối buổi đã diễn ra: ' + text.trim()); C.notify(b.expert, 'Khách phản đối một buổi đã diễn ra', '#/cg/lich', 'dp-' + b.id); save(); return { ok: true, case: k.id };
  };
  C.END_REASONS = { thieu_can_cu: 'Thiếu dữ liệu người dùng đã chia sẻ cho buổi', thu_hoi: 'Người dùng đã thu hồi quyền chia sẻ trước khi bàn giao' };
  C.endNoHandover = function (eid, bid, reasonKey, note) { // F-11 ĐK 7
    const b = S.bookings.find(x => x.id === bid); if (!b || b.expert !== eid) return { err: 'Không thực hiện được thao tác này.' };
    if (b.status !== 'da_dien_ra') return { err: 'Chỉ kết thúc không bàn giao được khi buổi đã diễn ra và bàn giao còn nợ.' };
    if (!Object.prototype.hasOwnProperty.call(C.END_REASONS, reasonKey)) return { err: 'Chọn một lý do.' };
    b.status = 'ket_thuc_khong_ban_giao'; b.endReason = C.END_REASONS[reasonKey] + (note && note.trim() ? ' (' + note.trim().slice(0, 200) + ')' : '');
    C.ev(b, eid, 'Chuyên gia chọn “Kết thúc không bàn giao”. Lý do: ' + b.endReason + '. Không ghi “Đã bàn giao”; CAT không suy ra hoàn tiền.');
    C.notify(b.client, 'Buổi kết thúc không có bàn giao', '#/lich-hen/' + b.req, 'end-' + b.id); save(); return { ok: true };
  };
  C.rootCaseDue = k => k.openedAt + 2 * H;

  root.CAT = C; load(); C.interruptPending(); C.sweep(); C.tick();
})(typeof self !== 'undefined' ? self : this);
