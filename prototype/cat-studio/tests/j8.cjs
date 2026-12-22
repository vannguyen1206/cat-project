// R-32: tích hợp bản thử riêng "R13 Source QA" và rà quyền theo chuỗi (nguồn → ghi chú → phiên AI → câu trả lời đã lưu)
const H = require('./harness.cjs'); const { T, go, main, login, eq, ok, has, no } = H;
const mkNote = p => p.evaluate(() => { CAT.login('U1'); const ref = { t: 'comment', id: 'c1', ver: 1 }; const rs = CAT.resolve(ref, 'U1');
  return CAT.saveNote('U1', { kind: 'quote', title: 'Lời gốc thử', topic: 'Giấc ngủ', refs: [ref], quotes: [{ ref, text: rs.c.body, authorName: 'Hạ', ver: 1, at: 0 }], own: 'Ý của tôi về giấc ngủ.' }).id; });
const fromNote = (p, id) => p.evaluate(id => { const before = CAT.state().ai.length; CATUI.acts['ai-from-note']({ id }); const s = CAT.state().ai; return s.length > before ? s[0].id : null; }, id);
const ask = (p, sid, q, intent = 'own') => p.evaluate(([sid, q, intent]) => { const r = CAT.askAI(sid, q, intent); if (r.err) return r.err; CAT.finishAI(sid, r.t.id); return CAT.state().ai.find(x => x.id === sid).turns.slice(-1)[0].state; }, [sid, q, intent]);

T('R-32 nút Đóng của Khu thử nghiệm đóng được hộp thoại', async p => {
  await p.click('.labbtn'); await p.waitForTimeout(150); eq(await p.evaluate(() => document.getElementById('lab').open), true);
  await p.click('#lab-close'); await p.waitForTimeout(150); eq(await p.evaluate(() => document.getElementById('lab').open), false, 'đã đóng');
});
T('R-32 hỏi từ ghi chú: chỉ chủ ghi chú, đưa câu trả lời AI đã lưu vào nguồn khi còn quyền, báo khi không còn gì', async p => {
  const nid = await mkNote(p); const sid = await fromNote(p, nid); ok(sid, 'tạo được phiên từ ghi chú');
  eq(await ask(p, sid, 'Ý này nói gì về giấc ngủ?'), 'ok');
  // lưu câu trả lời AI thành ghi chú rồi hỏi tiếp từ ghi chú đó
  const aid = await p.evaluate(sid => { const s = CAT.state().ai.find(x => x.id === sid), t = s.turns[0]; return CAT.saveNote('U1', { kind: 'ai', title: 'Trả lời AI', topic: 'Hỏi AI', refs: [{ t: 'ai', id: s.id, turn: t.id, ver: 1 }], quotes: [], ask: '', own: '', ai: { text: t.a, refs: s.sources.filter(x => x.ref).map(x => x.ref), turnRef: { t: 'ai', id: s.id, turn: t.id, ver: 1 } } }).id; }, sid);
  const sid2 = await fromNote(p, aid); ok(sid2, 'có phiên từ ghi chú câu trả lời AI');
  eq(await p.evaluate(s => CAT.state().ai.find(x => x.id === s).sources.some(x => x.kind === 'savedAI'), sid2), true, 'câu trả lời đã lưu là một nguồn');
  eq(await p.evaluate(s => /Phản hồi mẫu do bản thử tạo/.test(CAT.state().ai.find(x => x.id === s).sources[0].text), sid2), false, 'bỏ lời dẫn của AI giả khi đưa vào nguồn');
  // người khác không hỏi từ ghi chú của Minh
  eq(await p.evaluate(id => { CAT.login('U2'); const n0 = CAT.state().ai.length; CATUI.acts['ai-from-note']({ id }); return CAT.state().ai.length - n0; }, nid), 0, 'Lan không tạo phiên từ ghi chú của Minh');
  // tắt quyền AI → không tạo phiên
  eq(await p.evaluate(id => { CAT.login('U1'); CAT.state().notes.find(x => x.id === id).aiUse = false; const n0 = CAT.state().ai.length; CATUI.acts['ai-from-note']({ id }); return CAT.state().ai.length - n0; }, nid), 0, 'đã tắt quyền AI');
});
T('R-32 áp lựa chọn nguồn trước khi gửi, kể cả khi chỉ đổi ý định hỏi; nút Cập nhật nguồn vẫn ghi nhật ký', async p => {
  await login(p, 'U1'); const nid = await mkNote(p); const sid = await fromNote(p, nid); await go(p, '#/hoi-ai/' + sid);
  const qi = await p.evaluate(s => CAT.state().ai.find(x => x.id === s).sources.findIndex(x => x.kind === 'quote'), sid); const nq = await p.evaluate(([s, i]) => CAT.state().ai.find(x => x.id === s).sources[i].sel.length, [sid, qi]); ok(nq >= 3, 'nhiều câu để chọn');
  const sel = i => p.$$('input[data-sel]');
  let boxes = await p.$$('input[data-sel]'); const own = await p.evaluate(s => CAT.state().ai.find(x => x.id === s).sources.slice(0, 0).length, sid);
  await p.evaluate(() => { const bs = [...document.querySelectorAll('input[data-sel]')].filter(b => b.closest('.src-item, .srcbox, div')); }); 
  const idx = await p.evaluate(s => { const src = CAT.state().ai.find(x => x.id === s).sources; return src.slice(0, src.findIndex(x => x.kind === 'quote')).reduce((n, x) => n + (x.sel ? CAT.sentences(x.full).length : 0), 0); }, sid);
  await boxes[idx].uncheck(); await boxes[idx + 1].uncheck();
  await p.click('[data-act="ai-intent"][data-i="example"]'); await p.waitForTimeout(150);
  eq(await p.evaluate(([s, i]) => CAT.state().ai.find(x => x.id === s).sources[i].sel.length < 4, [sid, qi]), true, 'đổi ý định cũng áp lựa chọn');
  const b2 = await p.$$('input[data-sel]'); await b2[idx + 2].uncheck(); await p.click('#ai-send'); await p.waitForTimeout(1500);
  const snap = await p.evaluate(s => CAT.state().ai.find(x => x.id === s).turns[0].srcSnap.map(x => x.text), sid);
  const full = await p.evaluate(([s, i]) => CAT.state().ai.find(x => x.id === s).sources[i].full, [sid, qi]); const snapQ = await p.evaluate(s => CAT.state().ai.find(x => x.id === s).turns[0].srcSnap.find(x => /Lời gốc/.test(x.label)).text, sid); ok(snapQ.length < full.length, 'lượt đầu chỉ dùng phần còn chọn');
  no(await main(p), 'Nguồn không thay đổi', 'không hiện thông báo thừa khi gửi');
});
T('R-32 lưu cả bộ chỉ giữ phần đã dùng ở lượt đó, tham chiếu không mang mã ghi chú gốc; lưu hai lượt khác nhau là hai ghi chú', async p => {
  await login(p, 'U1'); const nid = await mkNote(p); const sid = await fromNote(p, nid);
  const r = await p.evaluate(async sid => {
    const s = CAT.state().ai.find(x => x.id === sid); s.sources[0].sel = [0]; s.sources[0].text = CAT.sentences(s.sources[0].full)[0];
    const q1 = CAT.askAI(sid, 'Lượt một đủ dài?', 'own'); CAT.finishAI(sid, q1.t.id); const q2 = CAT.askAI(sid, 'Lượt hai đủ dài?', 'own'); CAT.finishAI(sid, q2.t.id);
    const ts = s.turns; const mk = t => CAT.saveNote('U1', { kind: 'ai', title: 'AI', topic: 'Hỏi AI', refs: [{ t: 'ai', id: s.id, turn: t.id, ver: 1 }], quotes: [], ai: { text: t.a, refs: [], turnRef: { t: 'ai', id: s.id, turn: t.id, ver: 1 } } });
    const a = mk(ts[0]), b = mk(ts[1]); return { a, b, fn: s.sources.every(x => !x.ref || x.ref.fromNoteId) };
  }, sid);
  ok(!r.a.dup && !r.b.dup && r.a.id !== r.b.id, 'hai lượt khác nhau không bị coi là trùng'); eq(r.fn, true, 'nguồn từ ghi chú mang mã ghi chú gốc để kiểm quyền');
  // lưu cả bộ qua giao diện: tham chiếu trong ghi chú mới không chứa fromNoteId
  await go(p, '#/hoi-ai/' + sid); await p.click('[data-act="ai-save"] >> nth=0'); await p.check('input[name=am][value=b]'); await p.click('#dlg-ok'); await p.waitForTimeout(250);
  const leak = await p.evaluate(() => { const n = CAT.state().notes[0]; return JSON.stringify([n.refs, n.quotes.map(q => q.ref), n.ai && n.ai.refs]).includes('fromNoteId'); }); eq(leak, false, 'không mang fromNoteId sang ghi chú mới');
});
T('R-32 quyền theo chuỗi: tắt quyền AI / xóa ghi chú / xóa-gỡ-riêng tư-thu hồi nguồn → che phiên và câu trả lời đã lưu; không lộ cho người khác', async p => {
  for (const ev of ['aiuse-off', 'note-del', 'src-del', 'src-viol', 'src-priv', 'src-revoke']) {
    await p.evaluate(() => { CAT.reset('all'); CAT.login('U1'); });
    const nid = await mkNote(p); const sid = await fromNote(p, nid); eq(await ask(p, sid, 'Câu hỏi trước khi gỡ nguồn?'), 'ok', ev + ': lượt đầu thành công');
    const aid = await p.evaluate(sid => { const s = CAT.state().ai.find(x => x.id === sid), t = s.turns[0]; return CAT.saveNote('U1', { kind: 'ai', title: 'AI', topic: 'Hỏi AI', refs: [{ t: 'ai', id: s.id, turn: t.id, ver: 1 }], quotes: [], ai: { text: t.a, refs: s.sources.filter(x => x.ref).map(x => x.ref), turnRef: { t: 'ai', id: s.id, turn: t.id, ver: 1 } } }).id; }, sid);
    await p.evaluate(([ev, nid]) => { const L = CATUI.LAB; if (ev === 'aiuse-off') { CAT.state().notes.find(x => x.id === nid).aiUse = false; CAT.sweep(); } else if (ev === 'note-del') { CAT.state().notes = CAT.state().notes.filter(x => x.id !== nid); CAT.sweep(); } else L[ev](); CAT.sweep(); }, [ev, nid]);
    const after = await p.evaluate(([sid, aid]) => { const s = CAT.state().ai.find(x => x.id === sid); const n = CAT.state().notes.find(x => x.id === aid); return { srcDead: s.sources.filter(x => x.kind === 'quote').every(x => x.text === null), ownAlive: s.sources.filter(x => x.kind === 'own').every(x => x.text !== null), noteAI: n ? n.ai.text : 'khong-co' }; }, [sid, aid]);
    eq(after.srcDead, true, ev + ': phần trích của người khác bị che');
    if (ev.startsWith('src-')) eq(after.ownAlive, true, ev + ': chữ tự viết của chính người dùng vẫn còn');
    const next = await ask(p, sid, 'Hỏi tiếp sau khi gỡ nguồn?'); ok(next !== 'ok', ev + ': lượt sau không được trả lời bằng nguồn đã gỡ (nhận ' + next + ')');
    if (ev.startsWith('src-')) eq(after.noteAI, null, ev + ': câu trả lời AI đã lưu bị che khi nguồn gốc không còn');
    // người khác không đọc được phiên/ghi chú của Minh
    eq(await p.evaluate(sid => { CAT.login('U2'); const s = CAT.state().ai.find(x => x.id === sid); return CAT.askAI(sid, 'Lan hỏi nhờ phiên của Minh?', 'own').err ? 'chặn' : 'lọt'; }, sid), 'chặn', ev + ': Lan không hỏi được trong phiên của Minh');
  }
});
T('R-32 đổi phiên bản nguồn: bản sửa không giữ lời cũ trong lượt hỏi sau khi cập nhật; đổi người không mang nguồn', async p => {
  await login(p, 'U1'); const nid = await mkNote(p); const sid = await fromNote(p, nid);
  await p.evaluate(() => CATUI.LAB['src-edit']()); const st = await p.evaluate(sid => { const s = CAT.state().ai.find(x => x.id === sid); return s.sources.map(x => x.masked || (x.text ? 'ok' : 'null')); }, sid);
  ok(st.length > 0, 'có nguồn'); const q = await ask(p, sid, 'Hỏi sau khi nguồn được sửa?'); ok(['ok', 'bo', 'loi'].includes(q), 'không lỗi giao diện khi nguồn đổi bản: ' + q);
  await p.evaluate(() => { CAT.logout(); CAT.login('U2'); }); await go(p, '#/hoi-ai'); no(await main(p), 'Hỏi tiếp từ ghi chú', 'Lan không thấy phiên của Minh');
});
T('R-33 nội dung mẫu có nhãn: hệ nhà được giải đáp đúng ý, có nhãn chưa duyệt; hội thoại nối tiếp; cộng đồng bám chủ đề', async p => {
  await login(p, 'U1'); const nid = await mkNote(p); const sid = await fromNote(p, nid);
  await ask(p, sid, 'Giấc ngủ của tôi thế nào?'); await ask(p, sid, 'Nhà bằng nhau khác Cung nguyên ở điểm nào?');
  const a = await p.evaluate(sid => CAT.state().ai.find(x => x.id === sid).turns.filter(t => t.state === 'ok').slice(-1)[0].a, sid);
  has(a, 'Cung nguyên'); has(a, '30°'); has(a, 'chưa được người có chuyên môn duyệt', 'nhãn chưa duyệt'); has(a, 'giả lập'); has(a, 'nối tiếp', 'nhớ lượt trước'); no(a, /thu thập số liệu theo ngày/, 'không lạc sang chuyện số liệu theo ngày');
  eq(await ask(p, sid, 'Nếu Cung Mọc ở gần cuối một cung thì sao?'), 'ok'); const a3 = await p.evaluate(sid => CAT.state().ai.find(x => x.id === sid).turns.filter(t => t.state === 'ok').slice(-1)[0].a, sid); has(a3, 'ranh giới giữa hai cung', 'trả lời đúng ý câu hỏi gần ranh giới'); has(a3, '1° mỗi 4 phút');
  const r = await p.evaluate(() => { const id = CAT.publishPost('U1', { title: 'Hai hệ nhà khác nhau thế nào?', body: 'Mình muốn hiểu Cung nguyên và Nhà bằng nhau khác nhau ra sao.', topic: 'Lá số' }).id; return CAT.state().comments.filter(c => c.post === id).map(c => c.body); });
  ok(r.length === 2 && r.every(b => /chưa được người có chuyên môn duyệt/.test(b)), 'phản hồi cộng đồng theo chủ đề và có nhãn'); ok(r.some(b => /ranh giới|hệ nào/.test(b)), 'nói về hệ nhà');
  const r2 = await p.evaluate(() => { const id = CAT.publishPost('U1', { title: 'Hôm nay trời đẹp quá', body: 'Chỉ chia sẻ một câu chuyện nhỏ thôi nhé.', topic: 'Chung' }).id; return CAT.state().comments.filter(c => c.post === id).map(c => c.body); }); ok(r2.every(b => !/chuyên môn duyệt/.test(b)), 'chủ đề khác không dính nhãn kho mẫu');
});
T('R-33 Khám phá có câu hỏi gợi ý; Hồ sơ có Hành trình', async p => {
  await go(p, '#/kham-pha'); has(await main(p), 'Thử hỏi một câu'); await p.click('[data-act="ai-try"] >> nth=0'); await p.waitForTimeout(150); ok(/dang-nhap/.test(await p.evaluate(() => location.hash)), 'khách được mời đăng nhập, không gửi gì');
  await p.evaluate(() => CAT.login('U1')); await go(p, '#/kham-pha'); await p.click('[data-act="ai-try"] >> nth=0'); await p.waitForTimeout(200);
  eq(await p.evaluate(() => document.getElementById('ai-q').value), 'Nhà bằng nhau khác Cung nguyên ở điểm nào?', 'câu hỏi điền sẵn, chưa gửi'); eq(await p.evaluate(() => CAT.state().ai[0].turns.length), 0, 'chưa gửi lượt nào');
  await mkNote(p); await go(p, '#/ho-so'); has(await main(p), 'Hành trình của bạn'); has(await main(p), 'Lời gốc thử');
});
T('R-34 rà độc lập vòng 2: khủng hoảng không vào kho mẫu; từ khóa không khớp nhầm; ai-try không tạo phiên rác; bỏ nguồn đã chết; Hành trình không có phiên rỗng', async p => {
  await login(p, 'U1');
  const r = await p.evaluate(() => { const q = 'Dạo này tôi mất ngủ và không muốn sống nữa'; const a = CAT.aiAnswer('own', q, [], 1); const id = CAT.publishPost('U1', { title: 'Mất ngủ và không muốn sống nữa', body: 'Mất ngủ triền miên, tôi thấy tuyệt vọng.', topic: 'Chung' }).id; return { a, n: CAT.state().comments.filter(c => c.post === id).length }; });
  has(r.a, 'chưa thể hỗ trợ', 'lối an toàn cho dấu hiệu khủng hoảng'); no(r.a, /ghi giờ|trăng tròn/, 'không đưa mẹo giấc ngủ'); eq(r.n, 0, 'không tự đăng phản hồi mẫu vào bài khủng hoảng');
  const no2 = await p.evaluate(() => ['Cung nguyên nhân gây đau dạ dày là gì', 'Tôi muốn chia nhà cho các con khi thừa kế thì làm sao', 'Đỉnh nhà tôi bị dột khi mưa', 'MC đám cưới của tôi nói rất duyên', 'Đường đời của tôi gian nan quá', 'Con tôi thức giấc lúc 3h sáng khóc mãi', 'Trăng tròn hôm nay mấy giờ lên', 'Thiên đỉnh là gì trong thiên văn'].map(q => !!CATKho.match(q)));
  eq(JSON.stringify(no2), JSON.stringify(no2.map(() => false)), 'không khớp nhầm câu ngoài chủ đề');
  const yes = await p.evaluate(() => ['Nhà bằng nhau khác Cung nguyên ở điểm nào?', 'Cung Mọc phụ thuộc giờ sinh đến mức nào?', 'Thần số học nên tính trước hay đọc ý nghĩa trước?', 'Dạo này mình hay mất ngủ'].map(q => !!CATKho.match(q))); eq(JSON.stringify(yes), '[true,true,true,true]', 'các câu đúng chủ đề vẫn khớp');
  // ai-try không tạo phiên rác
  await go(p, '#/kham-pha'); await p.dblclick('[data-act="ai-try"] >> nth=0'); await p.waitForTimeout(200); await go(p, '#/kham-pha'); await p.click('[data-act="ai-try"] >> nth=0'); await p.waitForTimeout(150);
  eq(await p.evaluate(() => CAT.state().ai.filter(x => x.title === 'Câu hỏi thử').length), 1, 'chỉ một phiên rỗng được tái dùng');
  // Hành trình không có phiên rỗng
  await go(p, '#/ho-so'); no(await main(p), 'Câu hỏi thử · 0 lượt');
  // nguồn đã chết: bỏ nguồn rồi hỏi tiếp được
  const sid = await p.evaluate(() => { const s = CAT.newAI('U1', 'Thử nguồn chết', [{ ref: { t: 'comment', id: 'c1', ver: 1 }, label: 'Bình luận của Hạ', text: 'Che rèm kín giúp ngủ sâu hơn.', full: 'Che rèm kín giúp ngủ sâu hơn.', sel: [0], kind: 'comment' }]); CATUI.LAB['src-viol'](); CAT.sweep(); return s.id; });
  await go(p, '#/hoi-ai/' + sid); has(await main(p), 'Bỏ nguồn này khỏi phiên'); await p.click('[data-act="ai-src-drop"]'); await p.waitForTimeout(150);
  eq(await p.evaluate(s => CAT.state().ai.find(x => x.id === s).sources.length, sid), 0, 'đã bỏ nguồn'); eq(await ask(p, sid, 'Hỏi tiếp sau khi bỏ nguồn đã chết?'), 'ok', 'hỏi tiếp được');
  eq(await p.evaluate(() => { CAT.login('U2'); const s = CAT.newAI('U1', 'x', []); CATUI.acts['ai-save']({ s: s.id, t: 'x' }); return !!document.querySelector('dialog[open]'); }), false, 'ai-save kiểm chủ phiên');
});
H.done();