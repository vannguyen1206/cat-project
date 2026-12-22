const H = require('./harness.cjs'); const { T, go, txt, main, act, clickText, fill, login, eq, ok, has, no } = H;
const startAI = async (p, cid) => { await go(p, '#/cong-dong/p1'); await p.click(`[data-act="ai-from-comment"][data-id="${cid}"]`); await p.waitForTimeout(250); };
const ask = async (p, intent, q) => { await p.click(`[data-act="ai-intent"][data-i="${intent}"]`); await p.waitForTimeout(80); if (q) await p.fill('#ai-q', q); await p.click('#ai-send'); await p.waitForTimeout(1500); };
T('P03 chọn Hỏi AI riêng từ một bình luận → thấy đoạn dùng → hỏi ≥2 lượt → đúng ngữ cảnh từng lượt', async p => {
  await login(p, 'U1'); await startAI(p, 'c1'); const m = await main(p); has(m, 'Nguồn đang dùng'); has(m, 'Bình luận của Hạ'); has(m, 'Riêng tư: chỉ bạn thấy');
  await ask(p, 'explain'); has(await main(p), 'Phản hồi mẫu do bản thử tạo'); await ask(p, 'own', 'Còn nếu rèm đã kín mà vẫn thức giấc thì sao?'); await ask(p, 'example');
  const s = await p.evaluate(() => CAT.state().ai[0]); eq(s.turns.filter(t => t.state === 'ok').length, 3);
  ok(s.turns.every(t => t.srcSnap.length === 1 && !/rèm đã kín mà vẫn/.test(t.srcSnap[0].text)), 'mỗi lượt chỉ dùng nguồn đã chọn, không lấy bình luận khác'); no(JSON.stringify(s.turns.map(t => t.srcSnap)), /che rèm rồi và vẫn thức giấc/, 'không lấy bình luận c2');
  eq(await p.evaluate(() => CAT.quotaLeft('U1')), 7, 'trừ đúng 3 lượt thành công');
});
T('P03 đổi nguồn phải thấy thay đổi và áp từ lượt sau', async p => {
  await login(p, 'U1'); await startAI(p, 'c1'); await ask(p, 'explain');
  const boxes = await p.$$('input[data-sel]'); ok(boxes.length >= 3, 'có từng câu để chọn'); await boxes[0].uncheck(); await boxes[1].uncheck(); await p.click('[data-act="ai-src-update"]'); await p.waitForTimeout(150);
  has(await main(p), 'Nguồn đã đổi từ lượt 2'); await ask(p, 'explain');
  const t = await p.evaluate(() => CAT.state().ai[0].turns.filter(x => x.state === 'ok')); ok(t[0].srcSnap[0].text.length > t[1].srcSnap[0].text.length, 'lượt 2 dùng ít câu hơn lượt 1');
});
T('P03 thu hồi: trước gửi, đang trả lời, hỏi lại; không tính lượt', async p => {
  await login(p, 'U1'); await startAI(p, 'c1'); await p.evaluate(() => CATUI.LAB['src-viol']()); await p.waitForTimeout(100);
  await p.click('[data-act="ai-intent"][data-i="explain"]'); await p.click('#ai-send'); await p.waitForTimeout(200); has(await main(p), 'Nguồn không còn dùng được'); no(await main(p), /vi phạm|gỡ vì/i);
  eq(await p.evaluate(() => CAT.state().ai[0].turns.length), 0, 'chặn trước gửi');
  await p.evaluate(() => CATUI.LAB['src-restore']()); // khôi phục bình luận; nguồn của phiên đã bị che vĩnh viễn
  await p.evaluate(() => CATUI.render()); no(await main(p), /Ý chính của đoạn/);
  // phiên mới, thu hồi trong lúc đang trả lời
  await p.evaluate(() => { CAT.state().ai = []; }); await startAI(p, 'c1'); await p.click('[data-act="ai-intent"][data-i="explain"]'); await p.click('#ai-send'); await p.waitForTimeout(250);
  await p.evaluate(() => CATUI.LAB['src-del']()); await p.waitForTimeout(1500); const t = await p.evaluate(() => CAT.state().ai[0].turns[0]); eq(t.state, 'bo', 'lượt bị bỏ khi nguồn bị thu hồi lúc đang trả lời'); eq(t.a, null); eq(await p.evaluate(() => CAT.quotaLeft('U1')), 10, 'không tính lượt');
  // thu hồi tự nguyện trước khi có trả lời
  await p.evaluate(() => { CAT.state().ai = []; CAT.state().comments.find(c => c.id === 'c1').status = 'live'; }); await startAI(p, 'c1'); await p.click('#ai-send'); await p.waitForTimeout(250); await p.click('[data-act="ai-cancel"]'); await p.waitForTimeout(1500);
  const t2 = await p.evaluate(() => CAT.state().ai[0].turns[0]); eq(t2.state, 'thu_hoi'); eq(await p.evaluate(() => CAT.quotaLeft('U1')), 10);
});
T('P03 nội dung trích không ra lệnh cho AI', async p => {
  await login(p, 'U1'); await go(p, '#/cong-dong/p1'); await p.click('[data-act="ai-from-comment"][data-id="c3"]'); await p.waitForTimeout(250); has(await main(p), 'giống chỉ dẫn'); await ask(p, 'explain');
  const a = await p.evaluate(() => CAT.state().ai[0].turns[0].a); has(a, 'không làm theo'); eq(await p.evaluate(() => JSON.stringify(Object.keys(CAT.state().ai[0]))).then(x => /hoso|profile/i.test(x)), false);
});
// P04
const saveVia = async (p, cid, mode) => { await go(p, '#/luu/' + cid); if (mode === 'bundle') { await p.check('input[value="bundle"]'); await p.fill('#sv-q', 'Có nên che rèm?'); await p.fill('#sv-own', 'Mình thấy đúng một phần.'); await p.check('#sv-expl'); } await p.click('[data-act="save-do"]'); await p.waitForTimeout(250); };
T('P04 lưu lời gốc / lưu cả bộ → Hồ sơ → mở nguồn → hỏi tiếp → lưu kết quả mới; phân biệt tác giả/nguồn/bản/thời điểm/lời tự viết', async p => {
  await login(p, 'U1'); await saveVia(p, 'c1', 'quote'); let m = await main(p); has(m, 'Lời gốc của Hạ'); has(m, 'bản 1'); has(m, 'Mở nguồn đúng câu'); has(m, 'Ghi chú của tôi');
  await saveVia(p, 'c4', 'bundle'); m = await main(p); has(m, 'Câu hỏi của tôi'); has(m, 'Diễn giải'); has(m, 'Mình thấy đúng một phần'); has(m, 'Lời gốc của Hạ');
  await go(p, '#/ho-so/ghi-chu'); has(await main(p), 'Bộ ghi chú'); has(await main(p), 'Lời gốc');
  const n = await p.evaluate(() => CAT.state().notes.find(x => x.kind === 'bundle').id); await go(p, '#/ho-so/ghi-chu/' + n); await p.click('[data-act="ai-from-note"]'); await p.waitForTimeout(250); has(await main(p), 'Chữ bạn tự viết'); has(await main(p), 'Lời gốc của Hạ');
  await ask(p, 'explain'); await p.click('[data-act="ai-save"]'); await p.waitForTimeout(150); await p.click('#dlg-ok'); await p.waitForTimeout(250); has(await main(p), 'Câu trả lời AI'); eq(await p.evaluate(() => CAT.state().notes.filter(x => x.kind === 'ai').length), 1);
});
T('P04 lưu lặp không tạo trùng; chọn sửa hay tạo bản mới có chủ đích', async p => {
  await login(p, 'U1'); await saveVia(p, 'c1', 'quote'); await go(p, '#/luu/c1'); await p.click('[data-act="save-do"]'); await p.waitForTimeout(200); has(await txt(p), 'đã lưu lời gốc này rồi'); eq(await p.evaluate(() => CAT.state().notes.length), 1, 'chưa tạo bản mới khi chưa chọn');
  await p.click('#dlg-ok'); await p.waitForTimeout(250); eq(await p.evaluate(() => CAT.state().notes.length), 2); eq(await p.evaluate(() => CAT.state().notes[0].ver), 2); has(await main(p), 'Bản 2');
  const id = await p.evaluate(() => CAT.state().notes[0].id); await p.click('[data-act="note-edit"]'); await p.fill('#note-own', 'Đã chỉnh'); await p.click('[data-act="note-own-save"]'); await p.waitForTimeout(150); has(await main(p), 'Đã chỉnh'); eq(await p.evaluate(() => CAT.state().notes.length), 2, 'sửa tại chỗ không tạo bản');
});
T('P04 hai bình luận giống chữ khác tác giả không bị coi là trùng', async p => {
  await login(p, 'U1'); await p.evaluate(() => { CAT.state().comments.push({ id: 'cx1', post: 'p1', parent: null, author: 'U2', body: CAT.state().comments.find(c => c.id === 'c1').body, ver: 1, status: 'live', ts: Date.now() }); });
  await saveVia(p, 'c1', 'quote'); await saveVia(p, 'cx1', 'quote'); eq(await p.evaluate(() => CAT.state().notes.length), 2, 'hai ghi chú theo hai nguồn khác nhau'); const t = await p.evaluate(() => CAT.state().notes.map(n => n.quotes[0].authorName).sort().join()); eq(t, 'Hạ,Lan');
});
const srcNote = async p => { await login(p, 'U1'); await saveVia(p, 'c1', 'bundle'); const id = await p.evaluate(() => CAT.state().notes[0].id); return id; };
for (const [k, fn, lab] of [['sửa', 'src-edit', 'Nguồn đã sửa'], ['tác giả xóa', 'src-del', 'không còn dùng được'], ['gỡ vi phạm', 'src-viol', 'không còn dùng được'], ['chuyển riêng tư', 'src-priv', 'không còn dùng được'], ['thu hồi quyền', 'src-revoke', 'không còn dùng được']])
  T('P04/P08 nguồn ' + k + ': che trích và phần phụ thuộc, giữ chữ tự viết, không sống lại', async p => {
    const id = await srcNote(p); await p.evaluate(f => CATUI.LAB[f](), fn); await go(p, '#/ho-so/ghi-chu/' + id); const m = await main(p); has(m, lab); has(m, 'Mình thấy đúng một phần', 'chữ tự viết còn');
    if (k !== 'sửa') { no(m, 'ánh sáng phòng ngủ', 'trích dẫn bị che'); has(await p.evaluate(() => JSON.stringify(CAT.state().notes[0].quotes[0])), '"text":null', 'đã xóa khỏi kho'); await p.evaluate(() => CATUI.LAB['src-restore']()); await go(p, '#/ho-so/ghi-chu/' + id); no(await main(p), 'ánh sáng phòng ngủ', 'khôi phục nguồn không làm sống lại trích dẫn');
      await go(p, '#/ho-so/ghi-chu?q=' + encodeURIComponent('ánh sáng')); has(await main(p), 'Không có ghi chú nào khớp', 'tìm kiếm không lộ phần đã che'); await p.click('[data-act="ai-from-note"]').catch(() => {}); }
    else { has(m, 'ánh sáng phòng ngủ', 'giữ bản đã lưu'); }
  });
T('P08 quay lại sau 7 ngày, tìm theo chủ đề/nguồn, mở lại ghi chú; xóa phiên AI hiện ảnh hưởng và che phần phụ thuộc', async p => {
  await login(p, 'U1'); await saveVia(p, 'c1', 'bundle'); await startAI(p, 'c1'); await ask(p, 'explain'); await p.click('[data-act="ai-save"]'); await p.waitForTimeout(120); await p.click('#dlg-ok'); await p.waitForTimeout(200);
  await p.evaluate(() => { CATUI.LAB.clock({ h: 168 }); }); await go(p, '#/kham-pha'); has(await main(p), 'Tiếp tục từ nơi bạn dừng'); has(await main(p), '7 ngày trước');
  await go(p, '#/ho-so/ghi-chu?q=' + encodeURIComponent('Hạ')); has(await main(p), 'Bộ ghi chú'); await go(p, '#/ho-so/ghi-chu?q=' + encodeURIComponent('Giấc ngủ')); ok((await main(p)).includes('Trả lời AI') || (await main(p)).includes('Bộ'), 'tìm theo chủ đề');
  await go(p, '#/ho-so/du-lieu'); await p.click('[data-act="data-del"][data-t="ai"]'); await p.waitForTimeout(150); has(await txt(p), '1 ghi chú có phần trả lời AI từ phiên này sẽ che phần AI'); await p.click('#dlg-ok'); await p.waitForTimeout(200);
  const n = await p.evaluate(() => CAT.state().notes.find(x => x.kind === 'ai')); eq(n.ai.text, null); ok(n.own === '' || typeof n.own === 'string');
  await go(p, '#/ho-so/ghi-chu/' + n.id); has(await main(p), 'đã được che');
});
T('P08 thu hồi quyền AI từng ghi chú và xóa ghi chú hiện ảnh hưởng, vai khác không thấy', async p => {
  const id = await srcNote(p); await go(p, '#/ho-so/ghi-chu/' + id); await p.click('[data-act="ai-from-note"]'); await p.waitForTimeout(250); const sid = await p.evaluate(() => CAT.state().ai[0].id); await ask(p, 'explain');
  await go(p, '#/ho-so/ghi-chu/' + id); await p.click('[data-act="note-aiuse"]'); await p.waitForTimeout(150); const s = await p.evaluate(() => CAT.state().ai[0]); ok(s.sources.every(x => x.text === null), 'mọi nguồn từ ghi chú bị che khi thu hồi'); ok(s.turns[0].masked, 'lượt phụ thuộc bị che');
  await p.evaluate(() => { CAT.login('U2'); CATUI.render(); }); await go(p, '#/ho-so/ghi-chu/' + id); has(await main(p), 'Không mở được trang này'); await go(p, '#/hoi-ai/' + sid); has(await main(p), 'Không mở được trang này'); no(await txt(p), 'Minh', 'không lộ tên');
});
T('P09 hết lượt / ngân sách / lỗi giữa chừng: giữ câu hỏi, ba lối đi, không đăng nội dung riêng, không tính lượt', async p => {
  await login(p, 'U1'); await startAI(p, 'c1'); await p.click('[data-act="ai-intent"][data-i="own"]'); await p.fill('#ai-q', 'Mình có nên đổi rèm không?');
  await p.evaluate(() => { CAT.state().flags.aiFailNext = true; }); await p.click('#ai-send'); await p.waitForTimeout(1500); has(await main(p), 'Chưa trả lời được do lỗi tạm thời'); eq(await p.evaluate(() => CAT.quotaLeft('U1')), 10, 'lỗi không tính lượt');
  await p.evaluate(() => CATUI.LAB.quota()); await p.fill('#ai-q', 'Mình có nên đổi rèm không?'); await p.click('#ai-send'); await p.waitForTimeout(200); let m = await main(p); has(m, 'hết 10 lượt hôm nay'); has(m, 'Bạn vẫn còn ba lối đi'); has(m, 'Mình có nên đổi rèm không?');
  await p.evaluate(() => { CATUI.LAB.quota0(); CATUI.LAB.budget(); }); await p.fill('#ai-q', 'Mình có nên đổi rèm không?'); await p.click('#ai-send'); await p.waitForTimeout(200); has(await main(p), 'AI đang tạm dừng');
  await p.click('[data-act="ai-toc"]'); await p.waitForTimeout(200); has(p.url(), 'cong-dong/moi'); eq(await p.inputValue('#post-body'), 'Mình có nên đổi rèm không?'); const d = await p.evaluate(() => JSON.stringify(CAT.draft('post'))); no(d, 'ánh sáng phòng ngủ', 'không mang đoạn trích riêng sang bài công khai'); eq(await p.evaluate(() => CAT.state().posts.filter(x => x.author === 'U1').length), 0, 'không tự đăng');
  await go(p, '#/hoi-ai/' + (await p.evaluate(() => CAT.state().ai[0].id))); await p.click('[data-act="ai-send"]'); await p.waitForTimeout(150); await p.click('[data-act="ai-saveq"]').catch(() => {});
});
H.done();
