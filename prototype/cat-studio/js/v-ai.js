/* CAT Studio · Hỏi AI riêng, Ghi chú, Hồ sơ, quyền và xóa dữ liệu. */
(function (root) {
  'use strict';
  const C = root.CAT, UI = root.CATUI, D = C.D, B = C.B, esc = UI.esc, CUS = UI.CUS, ALL = UI.ALL;
  const S = () => C.state(), me = () => C.user();
  const INTENTS = [['explain', 'Giải thích ý này'], ['example', 'Cho ví dụ'], ['own', 'Tôi tự viết câu hỏi']];
  const sentenceIdx = (t, sel) => C.sentences(t).filter((_, i) => !sel || sel.includes(i)).join(' ');

  /* ---------- tạo phiên ---------- */
  UI.acts['ai-from-comment'] = d => {
    const u = me(); const c = S().comments.find(x => x.id === d.id); const rs = C.resolve({ t: 'comment', id: d.id, ver: c ? c.ver : 0 });
    if (!u || !c || C.blocked(rs.state)) { UI.toast('Không hỏi được: ' + C.srcLabelNeutral + '.'); return; }
    const s = C.newAI(u.id, 'Về bình luận của ' + C.nameOf(c.author), [{ ref: { t: 'comment', id: c.id, ver: c.ver }, label: 'Bình luận của ' + C.nameOf(c.author) + ' · bản ' + c.ver, text: c.body, full: c.body, sel: C.sentences(c.body).map((_, i) => i), kind: 'comment', post: c.post }]);
    UI.go('#/hoi-ai/' + s.id);
  };
  UI.acts['ai-new'] = () => { const s = C.newAI(me().id, 'Câu hỏi chung', []); UI.go('#/hoi-ai/' + s.id); };
  const cleanRef = r => { if (!r || !r.fromNoteId) return r; const o = Object.assign({}, r); delete o.fromNoteId; return o; };
  UI.acts['ai-from-note'] = d => {
    const u = me(), n = S().notes.find(x => x.id === d.id); if (!u || !n) return;
    if(n.owner!==u.id)return; if (!n.aiUse) { UI.toast('Bạn đã tắt quyền cho AI dùng ghi chú này. Bật lại nếu muốn hỏi tiếp.'); return; }
    const src = [];
    if (n.own) src.push({ viaNote: n.id, ref: { t: 'note', id: n.id, ver: n.ver, part: 'own' }, label: 'Chữ bạn tự viết trong ghi chú', text: n.own, full: n.own, sel: C.sentences(n.own).map((_, i) => i), kind: 'own' });
    (n.quotes || []).forEach(q => { if (q.text !== null && !C.blocked(C.resolve(q.ref).state)) src.push({ viaNote: n.id, ref: q.ref, label: 'Lời gốc của ' + q.authorName + ' · bản ' + q.ver + ' (bạn đã lưu)', text: q.text, full: q.text, sel: C.sentences(q.text).map((_, i) => i), kind: 'quote' }); });
    if (n.insight) src.push({ viaNote: n.id, ref: { t: 'chart', id: n.refs[0].id, ver: n.refs[0].ver, key: n.insight.key }, label: 'Ý đã chọn từ lá số: ' + n.insight.title, text: n.insight.claim, full: n.insight.claim, sel: [0], kind: 'insight' });
    if(n.ai?.text && n.ai.turnRef && C.resolve(n.ai.turnRef,u.id).state==='ok' && (n.ai.refs||[]).every(r=>!C.blocked(C.resolve(r,u.id).state))){
      const text=n.ai.text.replace(/^Phản hồi mẫu do bản thử tạo [^.]*[.] /,'').replace(/ [(]Lượt [0-9]+ trong phiên[.]?[)]$/,'');
      src.unshift({viaNote:n.id,ref:n.ai.turnRef,label:'Câu trả lời AI đã lưu · mẫu',text,full:text,sel:C.sentences(text).map((_,i)=>i),kind:'savedAI'});
    }
    if(!src.length)return UI.toast('Không còn nội dung được phép dùng cho lượt hỏi này.');
    const s = C.newAI(u.id, 'Hỏi tiếp từ ghi chú ' + n.id, src); s.fromNote = n.id; C.save(); UI.go('#/hoi-ai/' + s.id);
  };

  /* ---------- danh sách và phiên ---------- */
  UI.route('hoi-ai', ALL, () => {
    const u = me(), s = S();
    const my = u ? s.ai.filter(a => a.owner === u.id) : [];
    return '<h1 id="h1" tabindex="-1">Hỏi AI</h1>' + UI.note('Hội thoại AI là <b>riêng tư</b>. AI chỉ dùng đoạn bạn chọn và xem trước. Phản hồi trong bản thử là mẫu giả lập, không phải AI thật.', 'priv') +
      (u ? '<p>' + UI.btn('Hỏi câu mới (không kèm nguồn)', 'ai-new') + ' <span class="sm">Còn ' + C.quotaLeft(u.id) + '/' + C.QUOTA + ' lượt hôm nay (giờ Việt Nam)</span></p>' : '<p><a class="btn" href="' + UI.loginHref('#/hoi-ai') + '">Đăng nhập (giả) để hỏi</a></p>') +
      '<div class="card soft"><h3>Muốn hỏi về một phản hồi trong Cộng đồng?</h3><p>Mở một bài, chọn “Hỏi AI riêng” ở đúng bình luận bạn quan tâm.</p>' + UI.a('Mở Cộng đồng', '#/cong-dong', 'sec') + '</div>' +
      (my.length ? '<h2>Phiên của bạn</h2>' + my.map(a => '<a class="card tile" href="#/hoi-ai/' + a.id + '"><b>' + esc(a.title) + '</b> ' + UI.PRIV + '<p class="sm">' + a.turns.filter(t => t.state === 'ok').length + ' lượt · ' + UI.rel(a.ts) + '</p></a>').join('') : (u ? UI.empty('Bạn chưa có phiên nào. Bắt đầu bằng một câu hỏi.', '') : ''));
  });
  const srcBlock = (s, src, canEdit) => {
    const st = src.ref ? C.resolve(src.ref, s.owner).state : 'ok', dead = src.text === null || C.blocked(st);
    if (dead) return '<div class="quote masked"><b>' + esc(src.label) + '</b><br>' + esc(C.srcLabelNeutral) + '. Phần này không được dùng và không hiển thị lại.' + (canEdit ? '<br>' + UI.btn('Bỏ nguồn này khỏi phiên', 'ai-src-drop', { s: s.id, id: src.id }, 'sm2 sec') : '') + '</div>';
    const sents = C.sentences(src.full || src.text);
    return '<div class="quote"><b>' + esc(src.label) + '</b> ' + UI.PRIV + (st === 'da_sua' ? ' ' + UI.chip('Bản bạn đã lưu · nguồn đã sửa', 'warn') : '') +
      (canEdit ? '<fieldset style="border:0;padding:0;margin:6px 0"><legend class="sm">Đoạn được dùng (bỏ chọn để loại):</legend>' + sents.map((t, i) => '<label style="font-weight:400;margin:2px 0"><input type="checkbox" data-sel="' + src.id + '" value="' + i + '"' + ((src.sel || []).includes(i) ? ' checked' : '') + '> ' + esc(t) + '</label>').join('') + '</fieldset>' +
        '<label style="font-weight:400"><input type="checkbox" id="use-' + src.id + '"' + (src.use !== false ? ' checked' : '') + '> Dùng nguồn này cho lượt hỏi tới</label>' : '<br>' + esc(src.text)) + '</div>';
  };
  UI.route('hoi-ai/:id', CUS, (r, id) => {
    const u = me(), s = S().ai.find(x => x.id === id);
    if (!s || s.owner !== u.id) return UI.neutral();
    const q = C.draft('ai:' + id + ':q') || '', intent = C.draft('ai:' + id + ':intent') || 'explain', left = C.quotaLeft(u.id), pending = s.turns.find(t => t.state === 'pending');
    const exits = UI.aiExit === id;
    let turns = '';
    s.turns.forEach((t, i) => {
      (s.log || []).filter(l => l.before === i).forEach(l => turns += '<div class="note warn" role="note">' + esc(l.text) + '</div>');
      turns += '<div class="turn q"><b>Bạn hỏi</b> ' + UI.PRIV + '<br>' + esc(t.q) + '</div>';
      if (t.state === 'pending') turns += '<div class="turn a" role="status">Đang trả lời… <button class="link" data-act="ai-cancel" data-s="' + id + '" data-t="' + t.id + '">Thu hồi lượt này</button></div>';
      else if (t.state === 'ok') turns += '<div class="turn a"><b>CAT</b> ' + UI.SIM + (t.masked ? '<p class="mut"><i>Phần trả lời phụ thuộc nguồn không còn dùng được nên đã được che.</i></p>' : '<p>' + esc(t.a) + '</p><p class="sm">Nguồn đã dùng ở lượt này: ' + (t.srcSnap.length ? t.srcSnap.map(x => esc(x.label)).join('; ') : 'không dùng nguồn nào') + '</p><p class="sm mut">Chỉ để tham khảo, không thay tư vấn y tế hay tâm lý.</p><button class="btn sm2 sec" data-act="ai-save" data-s="' + id + '" data-t="' + t.id + '">Lưu…</button> <button class="btn sm2 sec" data-act="ai-fb" data-v="up" data-s="' + id + '" data-t="' + t.id + '" aria-pressed="' + (t.fb === 'up') + '">' + (t.fb === 'up' ? '✓ ' : '') + 'Hữu ích</button> <button class="btn sm2 sec" data-act="ai-fb" data-v="down" data-s="' + id + '" data-t="' + t.id + '" aria-pressed="' + (t.fb === 'down') + '">' + (t.fb === 'down' ? '✓ ' : '') + 'Chưa hữu ích</button>') + '</div>';
      else turns += '<div class="turn a note ' + (t.state === 'loi' ? 'warn' : '') + '" role="status">' + esc(t.note || '') + '</div>';
    });
    (s.log || []).filter(l => l.before >= s.turns.length).forEach(l => turns += '<div class="note warn" role="note">' + esc(l.text) + '</div>');
    const aiMsg = UI.aiMsg || ''; UI.aiMsg = null;
    const srcs = s.sources.length ? s.sources.map(x => srcBlock(s, x, true)).join('') + '<p><button class="btn sm2 sec" data-act="ai-src-update" data-s="' + id + '">Cập nhật nguồn</button></p>' : '<p class="sm">Phiên này không dùng nguồn nào. AI chỉ trả lời ở mức chung.</p>';
    const injected = s.sources.some(x => x.text && C.hasInjection(x.text)) ? UI.note('Một đoạn trích có câu giống chỉ dẫn. CAT chỉ coi đó là nội dung để đọc, không làm theo và không mở thêm quyền.', 'warn') : '';
    return '<p><a href="#/hoi-ai">← Hỏi AI</a></p><h1 id="h1" tabindex="-1">' + esc(s.title) + '</h1>' + UI.note('Riêng tư: chỉ bạn thấy. AI chỉ dùng những gì hiển thị ở “Nguồn” bên dưới.', 'priv') + '<section class="card" aria-label="Nguồn"><h3>Nguồn đang dùng</h3>' + injected + srcs + '</section>' +
      '<section aria-label="Hội thoại">' + (turns || '<p class="empty">Chưa có lượt hỏi nào. Chọn cách hỏi bên dưới.</p>') + '</section>' +
      (exits ? '<section class="card note warn"><h3>Bạn vẫn còn ba lối đi</h3><p>Câu hỏi của bạn đang được giữ: “' + esc(q) + '”</p><div class="row"><a class="btn sec" href="#/kham-pha">Đọc bài liên quan</a>' + UI.btn('Lưu câu hỏi riêng', 'ai-saveq', { s: id }, 'sec') + UI.btn('Hỏi Cộng đồng (xem trước)', 'ai-toc', { s: id }, 'sec') + '</div><p class="sm">Cần trợ giúp an toàn? Trợ giúp này độc lập với hạn mức và không tự gửi nội dung của bạn đi đâu.</p></section>' : '') +
      '<section class="card" aria-label="Hỏi tiếp"><h3>Hỏi' + (s.turns.length ? ' tiếp' : '') + '</h3><div class="fit" role="radiogroup" aria-label="Cách hỏi">' + INTENTS.map(i => '<button type="button" role="radio" aria-checked="' + (intent === i[0]) + '" aria-pressed="' + (intent === i[0]) + '" data-act="ai-intent" data-s="' + id + '" data-i="' + i[0] + '">' + i[1] + '</button>').join('') + '</div>' +
      '<label for="ai-q">' + (intent === 'own' ? 'Câu hỏi của bạn' : 'Điều bạn muốn hỏi thêm (tùy chọn)') + '</label><textarea id="ai-q" data-draft="ai:' + id + ':q">' + esc(q) + '</textarea><div class="err-t" id="ai-err" role="alert">' + esc(aiMsg) + '</div>' +
      '<p class="sm">Còn ' + left + '/' + C.QUOTA + ' lượt hôm nay (giờ Việt Nam). Chỉ lượt thành công mới bị tính.</p><button class="btn acc" id="ai-send" data-act="ai-send" data-s="' + id + '"' + (pending ? ' disabled' : '') + '>Gửi câu hỏi</button></section>';
  });
  UI.acts['ai-intent'] = d => { UI.acts['ai-src-update'](d,null,true); C.draft('ai:' + d.s + ':intent', d.i); UI.render(true); };
  UI.acts['ai-src-update'] = (d,el,silent) => {
    const s = S().ai.find(x => x.id === d.s); let changed = [];
    s.sources.forEach(src => {
      if (src.text === null) return;
      const boxes = [...document.querySelectorAll('input[data-sel="' + src.id + '"]')]; const sel = boxes.filter(b => b.checked).map(b => +b.value);
      const use = document.getElementById('use-' + src.id); const useV = use ? use.checked : true;
      if (JSON.stringify(sel) !== JSON.stringify(src.sel) || useV !== (src.use !== false)) changed.push(src.label);
      src.sel = sel; src.text = sentenceIdx(src.full, sel); src.use = useV;
      if (!sel.length) src.use = false;
    });
    if (changed.length) { s.log = (s.log || []).concat([{ before: s.turns.length, text: 'Nguồn đã đổi từ lượt ' + (s.turns.length + 1) + ': ' + changed.join('; ') + '.' }]); UI.toast('Nguồn đã cập nhật. Lượt hỏi tới dùng đúng phần bạn chọn.'); } else if (silent !== true) UI.toast('Nguồn không thay đổi.');
    C.save(); if (silent !== true) UI.render(true);
  };
  UI.acts['ai-send'] = d => {
    const q = UI.v('ai-q'); const s = S().ai.find(x => x.id === d.s), intent = C.draft('ai:' + d.s + ':intent') || 'explain';
    const err = document.getElementById('ai-err');
    if (intent === 'own' && q.trim().length < 3) { err.textContent = 'Viết câu hỏi của bạn trước khi gửi.'; document.getElementById('ai-q').focus(); return; }
    if (!s.sources.some(x => x.use !== false && x.text) && s.sources.length) { /* hỏi không kèm nguồn: cho phép nhưng nói rõ */ }
    UI.acts['ai-src-update'](d,null,true); const res = C.askAI(d.s, q || (INTENTS.find(i => i[0] === intent) || [0, ''])[1], intent);
    if (res.err) { UI.aiMsg = res.err; UI.aiExit = res.exit ? d.s : null; UI.render(true); const e2 = document.getElementById('ai-err'); if (e2) e2.textContent = res.err; return; }
    C.draft('ai:' + d.s + ':q', null); UI.aiExit = null; UI.render(true);
    clearTimeout(UI.T['ai' + res.t.id]); UI.T['ai' + res.t.id] = setTimeout(() => { C.finishAI(d.s, res.t.id); UI.render(true); const e = document.getElementById('ai-q'); }, 1100);
  };
  UI.acts['ai-cancel'] = d => { C.cancelAI(d.s, d.t); clearTimeout(UI.T['ai' + d.t]); UI.render(true); };
  UI.acts['ai-saveq'] = d => { const q = C.draft('ai:' + d.s + ':q') || ''; if (!q.trim()) { UI.toast('Chưa có câu hỏi để lưu.'); return; } const r = C.saveNote(me().id, { kind: 'question', title: 'Câu hỏi riêng: ' + q.slice(0, 50), refs: [{ t: 'q', id: C.nid('q'), ver: 1 }], own: q, topic: 'Câu hỏi riêng' }); UI.toast('Đã lưu câu hỏi riêng. Chưa gọi AI, chưa trừ lượt.'); UI.go('#/ho-so/ghi-chu/' + r.id); };
  UI.acts['ai-toc'] = d => { const q = C.draft('ai:' + d.s + ':q') || ''; UI.setPostDraft({ title: '', body: q, topic: 'Chung', step: 'edit', quote: null, from: 'ai' }); };
  UI.acts['ai-src-drop'] = d => { const s = S().ai.find(x => x.id === d.s); if (!s || s.owner !== me().id) return; s.sources = s.sources.filter(x => x.id !== d.id); C.save(); UI.toast('Đã bỏ nguồn không còn dùng được. Các lượt cũ vẫn giữ nguyên.'); UI.render(true); };
  UI.acts['ai-fb'] = d => { if (!C.fbAI(d.s, d.t, d.v)) UI.toast('Không thực hiện được thao tác này với tài khoản hiện tại.'); UI.render(); };
  UI.acts['ai-save'] = d => {
    const s = S().ai.find(x => x.id === d.s); if (!s || s.owner !== me().id) return; const t = s.turns.find(x => x.id === d.t);
    UI.confirm('Lưu vào ghi chú riêng', '<p>Ghi chú sẽ riêng tư. Chọn phần cần lưu:</p><label style="font-weight:400"><input type="radio" name="am" value="a" checked> Chỉ câu trả lời này (kèm nguồn tham chiếu)</label><label style="font-weight:400"><input type="radio" name="am" value="b"> Cả bộ: lời gốc đã dùng, câu hỏi, câu trả lời và nhận xét của tôi</label><label for="am-own">Nhận xét của tôi (tùy chọn)</label><textarea id="am-own"></textarea>', 'Lưu ghi chú', () => {
      const mode = (document.querySelector('input[name=am]:checked') || {}).value, own = UI.v('am-own');
      const refs = [{ t: 'ai', id: s.id, turn: t.id, ver: 1 }]; const quotes = [];
      if (mode === 'b') s.sources.forEach(x => { const chosen=t.srcSnap?.find(z=>z.id===x.id); if (chosen?.text && x.ref && x.text !== null && x.kind !== 'own' && x.kind !== 'insight') { const rs = C.resolve(x.ref, s.owner); quotes.push({ ref: cleanRef(x.ref), text: chosen.text, authorName: (rs.c ? C.nameOf(rs.c.author) : 'nguồn'), ver: x.ref.ver, at: rs.c ? rs.c.ts : C.now() }); refs.push(cleanRef(x.ref)); } });
      const res = C.saveNote(me().id, { kind: mode === 'b' ? 'bundle' : 'ai', title: (mode === 'b' ? 'Bộ: ' : 'Trả lời AI: ') + t.q.slice(0, 40), topic: 'Hỏi AI', refs, quotes, ask: mode === 'b' ? t.q : '', own: own || '', ai: { text: t.a, refs: s.sources.filter(x => x.ref && t.srcIds.includes(x.id)).map(x => cleanRef(x.ref)), turnRef: { t: 'ai', id: s.id, turn: t.id, ver: 1 } } });
      if (res.dup) UI.toast('Bạn đã lưu câu trả lời này rồi.'); else UI.toast('Đã lưu vào ghi chú riêng.'); UI.go('#/ho-so/ghi-chu/' + res.id);
    });
  };

  /* ---------- hồ sơ ---------- */
  const tabs = cur => '<nav class="tabs" aria-label="Hồ sơ">' + [['ho-so', 'Tổng quan'], ['ho-so/ghi-chu', 'Ghi chú'], ['ho-so/la-so', 'Lá số'], ['ho-so/hoi-ai', 'Phiên AI'], ['ho-so/du-lieu', 'Dữ liệu và quyền'], ['ho-so/thong-bao', 'Thông báo']].map(t => '<a href="#/' + t[0] + '"' + (cur === t[0] ? ' aria-current="page"' : '') + '>' + t[1] + '</a>').join('') + '</nav>';
  UI.journey = (u, n, ch, ai, rq) => {
    const ev = [].concat(ch.map(c => ({ ts: c.ts, t: 'Lá số', x: (c.title || 'Lá số đã lưu') + ' · bản ' + c.ver, h: '#/ho-so/la-so' })), n.map(x => ({ ts: x.ts, t: 'Ghi chú', x: x.title, h: '#/ho-so/ghi-chu/' + x.id })), ai.filter(x => x.turns.some(z => z.state === 'ok')).map(x => ({ ts: x.ts, t: 'Hỏi AI', x: x.title + ' · ' + x.turns.filter(z => z.state === 'ok').length + ' lượt', h: '#/hoi-ai/' + x.id })), rq.map(x => ({ ts: x.createdAt || x.sentAt || x.ts || (x.events && x.events[0] && x.events[0].ts) || 0, t: 'Chuyên gia', x: 'Yêu cầu với ' + (D.EXPERTS[x.expert] ? D.EXPERTS[x.expert].name : 'chuyên gia') + ' · ' + x.topic, h: '#/lich-hen/' + x.id }))).filter(e => e.ts && e.ts <= C.now()).sort((a, b) => b.ts - a.ts).slice(0, 6);
    if (!ev.length) return '';
    return '<section class="card" aria-label="Hành trình của bạn"><h2>Hành trình của bạn</h2><p class="sm">Những việc gần đây bạn đã làm để hiểu mình. Chỉ riêng bạn thấy; CAT không rút ra kết luận thay bạn.</p><ol class="journey">' + ev.map(e => '<li><span class="chip">' + e.t + '</span> <a href="' + e.h + '">' + esc(e.x) + '</a> <span class="sm">· ' + UI.rel(e.ts) + '</span></li>').join('') + '</ol></section>';
  };
  UI.route('ho-so', CUS, () => {
    const u = me(), s = S(), n = s.notes.filter(x => x.owner === u.id), ch = s.charts.filter(x => x.owner === u.id), ai = s.ai.filter(x => x.owner === u.id), rq = s.requests.filter(x => x.client === u.id);
    return '<h1 id="h1" tabindex="-1">Hồ sơ của ' + esc(u.name) + '</h1>' + tabs('ho-so') + UI.note('<b>Lưu vào hồ sơ không có nghĩa là cho phép.</b> Ghi chú, lá số và hội thoại AI chỉ riêng bạn thấy. AI, Cộng đồng và chuyên gia chỉ nhận thứ bạn chủ động chọn, sau khi xem trước.', 'priv') +
      UI.journey(u, n, ch, ai, rq) +
      '<div class="grid g2"><a class="card tile" href="#/ho-so/ghi-chu"><h3>Ghi chú</h3><p>' + n.length + ' ghi chú</p></a><a class="card tile" href="#/ho-so/la-so"><h3>Lá số đã lưu</h3><p>' + ch.length + ' phiên bản</p></a><a class="card tile" href="#/ho-so/hoi-ai"><h3>Phiên Hỏi AI</h3><p>' + ai.length + ' phiên</p></a><a class="card tile" href="#/lich-hen"><h3>Yêu cầu và lịch hẹn</h3><p>' + rq.length + ' yêu cầu</p></a></div>' +
      (!n.length && !ch.length ? UI.empty('Hồ sơ còn trống. Lập lá số hoặc lưu một ý hay từ Cộng đồng để bắt đầu.', UI.a('Lập lá số', '#/la-so') + ' ' + UI.a('Mở Cộng đồng', '#/cong-dong', 'sec')) : '');
  });
  const noteSrcHtml = n => (n.quotes || []).map(q => {
    const rs = C.resolve(q.ref, n.owner), st = rs.state;
    if (q.text === null || C.blocked(st)) return '<div class="quote masked"><b>Lời gốc đã lưu</b><br>' + esc(C.srcLabelNeutral) + '. Phần trích dẫn đã được che và không được dùng lại. Chữ bạn tự viết vẫn còn.</div>';
    return '<div class="quote"><b>Lời gốc của ' + esc(q.authorName) + '</b> · bản ' + q.ver + ' · ' + UI.fmtTs(q.at) + ' ' + UI.chip('Công khai khi đăng', 'pub') + (st === 'da_sua' ? ' ' + UI.chip('Nguồn đã sửa sau khi bạn lưu', 'warn') : '') + '<br>' + esc(q.text) + '<br><a href="#/cong-dong/' + (rs.c ? rs.c.post + '?c=' + rs.c.id : '') + '">Mở nguồn đúng câu</a></div>';
  }).join('');
  const insightHtml = i => '<div class="quote"><b>' + esc(i.title) + '</b> ' + UI.chip('Thử nghiệm', 'warn') + '<br><span class="sm">' + esc(i.fact) + '</span><br>' + esc(i.claim) + '</div>';
  UI.insightHtml = insightHtml;
  UI.route('ho-so/ghi-chu', CUS, (r) => {
    const q = r.q.get('q') || '', list = C.noteSearch(me().id, q);
    return '<h1 id="h1" tabindex="-1">Ghi chú của tôi</h1>' + tabs('ho-so/ghi-chu') + '<form onsubmit="return false"><label for="ns">Tìm theo chủ đề, nguồn hoặc chữ của bạn</label><div class="row"><input type="search" id="ns" value="' + esc(q) + '" style="flex:1"><button class="btn" data-act="note-search">Tìm</button></div></form>' +
      (list.length ? list.map(n => '<a class="card tile" href="#/ho-so/ghi-chu/' + n.id + '"><div class="row between"><b>' + esc(n.title) + '</b>' + UI.PRIV + '</div><p class="sm">' + ({ quote: 'Lời gốc', bundle: 'Bộ ghi chú', ai: 'Trả lời AI', chart: 'Từ lá số', question: 'Câu hỏi riêng', summary: 'Tổng kết chuyên gia' }[n.kind]) + ' · bản ' + n.ver + ' · ' + UI.rel(n.ts) + (n.topic ? ' · ' + esc(n.topic) : '') + '</p></a>').join('') : UI.empty(q ? 'Không có ghi chú nào khớp “' + q + '”.' : 'Chưa có ghi chú. Lưu một ý từ Cộng đồng, Hỏi AI hoặc lá số.', UI.a('Mở Cộng đồng', '#/cong-dong', 'sec')));
  });
  UI.acts['note-search'] = () => UI.go('#/ho-so/ghi-chu?q=' + encodeURIComponent(UI.v('ns')));
  UI.route('ho-so/ghi-chu/:id', CUS, (r, id) => {
    const n = S().notes.find(x => x.id === id && x.owner === me().id);
    if (!n) return UI.neutral();
    const editing = UI.editNote === id;
    return '<p><a href="#/ho-so/ghi-chu">← Ghi chú</a></p><h1 id="h1" tabindex="-1">' + esc(n.title) + '</h1><p>' + UI.PRIV + ' ' + UI.chip('Bản ' + n.ver) + ' <span class="sm">' + UI.fmtTs(n.ts) + (n.parent ? ' · từ bản trước' : '') + '</span></p>' +
      noteSrcHtml(n) + (n.insight ? insightHtml(n.insight) : n.kind === 'chart' ? '<div class="quote masked">Phần lá số đã được che vì lá số không còn. Ghi chú của bạn còn.</div>' : '') +
      (n.ask ? '<div class="card"><h3>Câu hỏi của tôi</h3><p>' + esc(n.ask) + '</p></div>' : '') + (n.explain ? '<div class="card"><h3>Diễn giải ' + UI.SIM + '</h3><p>' + esc(n.explain) + '</p></div>' : '') +
      (n.ai ? '<div class="card"><h3>Câu trả lời AI ' + UI.SIM + '</h3>' + (n.ai.text === null ? '<p class="mut"><i>Phần này phụ thuộc nguồn hoặc phiên không còn dùng được nên đã được che.</i></p>' : '<p>' + esc(n.ai.text) + '</p>') + '</div>' : '') +
      (n.kind === 'chart' ? '<div class="card"><h3>Mức phù hợp và ví dụ của tôi</h3><p>Mức: <b>' + esc({ phu_hop: 'Phù hợp', mot_phan: 'Một phần', chua_phu_hop: 'Chưa phù hợp', chua_chac: 'Chưa chắc' }[n.fit] || 'Chưa đánh dấu') + '</b></p><p>' + (n.example ? esc(n.example) : '<span class="mut">Chưa có ví dụ.</span>') + '</p></div>' : '') +
      '<div class="card"><h3>Ghi chú của tôi</h3>' + (editing ? '<textarea id="note-own">' + esc(n.own) + '</textarea><div class="row"><button class="btn sm2" data-act="note-own-save" data-id="' + id + '">Lưu chỉnh sửa</button><button class="btn sm2 sec" data-act="note-edit" data-id="">Hủy</button></div>' : '<p>' + (n.own ? esc(n.own).replace(/\n/g, '<br>') : '<span class="mut">Chưa có.</span>') + '</p>' + UI.link('Sửa ghi chú này', 'note-edit', { id })) + '</div>' +
      '<div class="row">' + UI.btn('Hỏi tiếp từ ghi chú', 'ai-from-note', { id }) + UI.btn('Lưu thành bản mới', 'note-newver', { id }, 'sec') + '<a class="btn sec" href="#/chuyen-gia?tu=' + id + '">Tìm chuyên gia từ ghi chú</a></div>' +
      '<p style="margin-top:12px"><label style="font-weight:400"><input type="checkbox" data-act="note-aiuse" data-id="' + id + '"' + (n.aiUse ? ' checked' : '') + '> Cho AI dùng ghi chú này khi tôi chọn “Hỏi tiếp”</label></p><p>' + UI.link('Xóa ghi chú', 'note-del', { id }) + '</p>';
  });
  UI.acts['note-edit'] = d => { UI.editNote = d.id || null; UI.render(true); };
  UI.acts['note-own-save'] = d => { const n = S().notes.find(x => x.id === d.id); n.own = UI.v('note-own').trim(); n.edits = (n.edits || 0) + 1; C.save(); UI.editNote = null; UI.toast('Đã lưu chỉnh sửa. Bản ' + n.ver + ' được sửa tại chỗ.'); UI.render(true); };
  UI.acts['note-newver'] = d => { const n = S().notes.find(x => x.id === d.id); const c = JSON.parse(JSON.stringify(n)); delete c.id; c.forceNew = true; c.key = undefined; const r = C.saveNote(n.owner, Object.assign(c, { ts: undefined })); UI.toast('Đã tạo bản ' + S().notes.find(x => x.id === r.id).ver + ' có chủ đích. Bản cũ vẫn còn.'); UI.go('#/ho-so/ghi-chu/' + r.id); };
  UI.acts['note-aiuse'] = (d, el) => { const n = S().notes.find(x => x.id === d.id); n.aiUse = el.checked; if (!n.aiUse) { S().revoked = (S().revoked || []); C.sweep(); } C.save(); UI.toast(n.aiUse ? 'AI có thể dùng ghi chú này khi bạn chọn Hỏi tiếp.' : 'Đã tắt. Các phiên AI đang dùng ghi chú này sẽ che phần phụ thuộc.'); if (!n.aiUse) { S().ai.forEach(s => s.sources.forEach(src => { if ((src.viaNote === n.id || (src.ref && src.ref.t === 'note' && src.ref.id === n.id)) && src.text !== null) { src.text = null; src.full = null; src.masked = 'thu_hoi'; s.turns.forEach(t => { if (t.srcIds && t.srcIds.includes(src.id)) { t.a = null; t.masked = true; t.srcSnap = []; } }); } })); C.save(); } UI.render(true); };
  UI.acts['note-del'] = d => {
    const n = S().notes.find(x => x.id === d.id); const dep = S().ai.filter(s => s.sources.some(x => x.viaNote === n.id || (x.ref && x.ref.t === 'note' && x.ref.id === n.id))).length;
    UI.confirm('Xóa ghi chú này?', '<p>Ghi chú và chữ bạn tự viết sẽ bị xóa khỏi hồ sơ.</p><p><b>Ảnh hưởng:</b> ' + dep + ' phiên Hỏi AI đang dùng ghi chú này sẽ che phần phụ thuộc. Cộng đồng và chuyên gia không bị ảnh hưởng vì chưa bao giờ nhận ghi chú này.</p>', 'Xóa ghi chú', () => {
      S().notes = S().notes.filter(x => x.id !== d.id); S().ai.forEach(s => s.sources.forEach(src => { if ((src.viaNote === d.id || (src.ref && src.ref.t === 'note' && src.ref.id === d.id)) && src.text !== null) { src.text = null; src.full = null; src.masked = 'tac_gia_xoa'; s.turns.forEach(t => { if (t.srcIds && t.srcIds.includes(src.id)) { t.a = null; t.masked = true; } }); } })); C.save(); UI.toast('Đã xóa ghi chú.'); UI.go('#/ho-so/ghi-chu');
    }, true);
  };
  UI.route('ho-so/hoi-ai', CUS, () => {
    const l = S().ai.filter(a => a.owner === me().id);
    return '<h1 id="h1" tabindex="-1">Phiên Hỏi AI</h1>' + tabs('ho-so/hoi-ai') + (l.length ? l.map(a => '<a class="card tile" href="#/hoi-ai/' + a.id + '"><b>' + esc(a.title) + '</b> ' + UI.PRIV + '<p class="sm">' + a.turns.filter(t => t.state === 'ok').length + ' lượt · ' + UI.rel(a.ts) + '</p></a>').join('') : UI.empty('Chưa có phiên nào.', UI.a('Hỏi AI', '#/hoi-ai')));
  });
  UI.route('ho-so/la-so', CUS, () => {
    const l = S().charts.filter(c => c.owner === me().id); const reason = { lan_dau: 'Lần đầu', sua_dau_vao: 'Bạn sửa dữ liệu đầu vào', doi_phuong_phap: 'Bạn đổi phương pháp', cat_dinh_chinh: 'CAT đính chính sai số' };
    return '<h1 id="h1" tabindex="-1">Lá số đã lưu</h1>' + tabs('ho-so/la-so') + UI.note('CAT chỉ lưu kết quả đã tính (cung, độ, cách chia nhà). <b>Không lưu họ tên, ngày giờ sinh hay tọa độ.</b> Muốn sửa đầu vào, bạn nhập lại ở màn Lá số.', 'priv') +
      (l.length ? l.map(c => '<div class="card"><div class="row between"><b>Lá số · bản ' + c.ver + '</b>' + UI.chip(c.status === 'hien_hanh' ? 'Hiện hành' : c.status === 'da_dinh_chinh' ? 'Đã đính chính' : 'Đã thay bằng bản mới', c.status === 'hien_hanh' ? 'ok' : 'warn') + '</div><p class="sm">' + esc(c.label) + (c.method ? ' ' + UI.chip('Thử nghiệm', 'warn') : '') + ' · ' + esc(reason[c.reason] || c.reason) + ' · ' + UI.fmtTs(c.ts) + '</p><p>' + c.summary.map(esc).join(' · ') + '</p></div>').join('') : UI.empty('Chưa lưu lá số nào.', UI.a('Lập lá số', '#/la-so')));
  });
  UI.route('ho-so/du-lieu', CUS, () => {
    const u = me(), s = S(), notes = s.notes.filter(n => n.owner === u.id), ai = s.ai.filter(a => a.owner === u.id), ch = s.charts.filter(c => c.owner === u.id);
    const row = (t, label, id, impact) => '<div class="card"><div class="row between"><span>' + label + '</span><button class="btn sm2 danger" data-act="data-del" data-t="' + t + '" data-id="' + id + '">Xem ảnh hưởng và xóa</button></div></div>';
    return '<h1 id="h1" tabindex="-1">Dữ liệu và quyền</h1>' + tabs('ho-so/du-lieu') + UI.note('Quyền hiện tại: <b>không</b> có quyền nào được cấp cho AI, Cộng đồng hay chuyên gia ngoài những gì bạn chọn trong từng lần hỏi, đăng hoặc gửi yêu cầu. Bạn có thể tắt quyền AI dùng từng ghi chú ở trang ghi chú đó.', 'priv') +
      '<h2>Phiên Hỏi AI</h2>' + (ai.map(a => row('ai', esc(a.title), a.id)).join('') || '<p class="mut">Không có.</p>') + '<h2>Lá số</h2>' + (ch.map(c => row('chart', 'Lá số bản ' + c.ver + ' · ' + esc(c.label), c.id)).join('') || '<p class="mut">Không có.</p>') + '<h2>Ghi chú</h2>' + (notes.map(n => row('note', esc(n.title), n.id)).join('') || '<p class="mut">Không có.</p>');
  });
  UI.acts['data-del'] = d => {
    const s = S(); let imp = '', fn;
    if (d.t === 'ai') { const n = s.notes.filter(x => x.ai && x.ai.turnRef && x.ai.turnRef.id === d.id).length; imp = n + ' ghi chú có phần trả lời AI từ phiên này sẽ che phần AI. Chữ bạn tự viết trong các ghi chú đó vẫn còn.'; fn = () => { s.ai = s.ai.filter(x => x.id !== d.id); }; }
    if (d.t === 'chart') { const n = s.notes.filter(x => (x.refs || []).some(r => r.t === 'chart' && r.id === d.id)).length; imp = n + ' ghi chú tham chiếu lá số này sẽ che phần lá số. Ghi chú, mức phù hợp và ví dụ của bạn vẫn còn.'; fn = () => { s.charts = s.charts.filter(x => x.id !== d.id); }; }
    if (d.t === 'note') { UI.acts['note-del']({ id: d.id }); return; }
    UI.confirm('Xóa mục này?', '<p><b>Ảnh hưởng trước khi xóa:</b> ' + esc(imp) + '</p>', 'Xóa', () => { fn(); C.save(); C.sweep(); UI.toast('Đã xóa.'); UI.render(true); }, true);
  };
  UI.route('ho-so/thong-bao', CUS, () => notifPage('ho-so/thong-bao'));
  function notifPage(path) {
    const u = me(), l = S().notifs.filter(n => n.to === u.id).sort((a, b) => b.ts - a.ts); S().notifs.forEach(n => { if (n.to === u.id) n.read = true; }); C.save();
    return '<h1 id="h1" tabindex="-1">Thông báo</h1>' + (path.startsWith('ho-so') ? tabs(path) : '') + UI.note('Mỗi sự kiện cần hành động chỉ có một thông báo. Thư bên dưới là <b>thư giả lập, không gửi thật</b>.', 'warn') + (l.length ? l.map(n => '<div class="card"><a href="' + n.link + '"><b>' + esc(n.text) + '</b></a><p class="sm">' + UI.fmtTs(n.ts) + ' · ' + esc(n.mail) + '</p></div>').join('') : UI.empty('Chưa có thông báo.'));
  }
  UI.notifPage = notifPage;
})(self);
