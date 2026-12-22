const H = require('./harness.cjs'); const { T, go, txt, main, act, clickText, fill, login, eq, ok, has, no } = H;
// P01
T('P01 đọc bài → trích → đăng nhập → quay lại đúng đích → xem trước → tự gửi (không gửi ngầm)', async p => {
  await go(p, '#/kham-pha/bai/a1'); await p.click('[data-act="quote-article"][data-i="1"]'); await p.waitForTimeout(200);
  has(p.url(), 'dang-nhap'); has(await main(p), 'Đăng nhập (giả)'); has(await main(p), 'được giữ cho tài khoản bạn đăng nhập tiếp theo');
  await clickText(p, 'Vào bằng tài khoản Minh'); await p.waitForTimeout(250);
  has(p.url(), 'cong-dong/moi'); const m = await main(p); has(m, 'Trích dẫn từ Bài'); has(m, 'Thử nhớ lại một ngày dễ chịu');
  eq(await p.evaluate(() => CAT.state().posts.filter(x => x.author === 'U1').length), 0, 'chưa được gửi ngầm');
  await fill(p, 'post-title', 'Mình nên bắt đầu từ chi tiết nào?'); await fill(p, 'post-body', 'Mình muốn thử viết lại một ngày dễ chịu, nhưng chưa biết ghi gì.'); await p.click('[data-act="post-preview"]'); await p.waitForTimeout(150);
  has(await main(p), 'Đây là điều sẽ hiển thị công khai'); eq(await p.evaluate(() => CAT.state().posts.filter(x => x.author === 'U1').length), 0, 'xem trước chưa gửi');
  await p.click('#post-send'); await p.waitForTimeout(200); eq(await p.evaluate(() => CAT.state().posts.filter(x => x.author === 'U1').length), 1);
  has(await main(p), 'Thử nhớ lại một ngày dễ chịu', 'bài hiển thị kèm trích dẫn');
});
T('P01 phản chứng: đổi tài khoản không mang nháp, hết phiên mất nháp, bài sửa mất trích dẫn', async p => {
  await login(p, 'U1'); await go(p, '#/kham-pha/bai/a1'); await p.click('[data-act="quote-article"][data-i="0"]'); await p.waitForTimeout(150);
  await fill(p, 'post-title', 'Nháp của Minh'); await p.waitForTimeout(100);
  await p.evaluate(() => { CAT.login('U2'); CATUI.render(); }); await go(p, '#/cong-dong/moi'); await p.waitForTimeout(150);
  no(await p.inputValue('#post-title'), 'Nháp của Minh', 'nháp Minh không sang Lan');
  await p.evaluate(() => { CAT.login('U1'); CATUI.render(); }); await go(p, '#/cong-dong/moi'); eq(await p.inputValue('#post-title'), 'Nháp của Minh', 'nháp Minh còn khi Minh quay lại');
  // bài sửa → mất trích dẫn, chặn xem trước
  await p.evaluate(() => { CATUI.LAB['art-edit'](); }); await go(p, '#/cong-dong/moi'); has(await main(p), 'Đoạn trích không còn nguyên trong bài');
  await fill(p, 'post-body', 'Nội dung đủ dài để thử.'); await p.click('[data-act="post-preview"]'); await p.waitForTimeout(120); has(await main(p), 'Đoạn trích không còn');
  await p.click('[data-act="post-dropquote"]'); await p.waitForTimeout(100); await p.click('[data-act="post-preview"]'); await p.waitForTimeout(100); has(await main(p), 'Xem trước khi đăng');
  // hết phiên
  await p.evaluate(() => CATUI.LAB.expire()); await p.waitForTimeout(200); has(await main(p), 'Phiên đăng nhập đã hết'); has(await main(p), 'không còn được giữ');
  eq(await p.evaluate(() => JSON.stringify(CAT.state().drafts.U1 || {})), '{}', 'nháp bị xóa khi hết phiên');
});
T('P01 mất quyền: bài bị gỡ → thông báo trung tính', async p => {
  await login(p, 'U1'); await p.evaluate(() => { CAT.state().posts.find(x => x.id === 'p1').status = 'removed'; }); await go(p, '#/cong-dong/p1'); const m = await main(p); has(m, 'không còn hiển thị'); no(m, /vi phạm|gỡ vì/i, 'không lộ lý do');
});
// P02
T('P02 đăng câu hỏi → hai nhân vật phản hồi → trả lời từng người → hỏi thêm → đúng bình luận con; không lẫn nháp', async p => {
  await login(p, 'U1'); await go(p, '#/cong-dong/moi'); await fill(p, 'post-title', 'Nhịp ngủ của mình'); await fill(p, 'post-body', 'Mình hay thức khuya, không rõ nên bắt đầu thay đổi từ đâu.'); await p.click('[data-act="post-preview"]'); await p.waitForTimeout(100); await p.click('#post-send'); await p.waitForTimeout(200);
  const id = await p.evaluate(() => CAT.state().posts.find(x => x.author === 'U1').id); const cm = await p.evaluate(id => CAT.state().comments.filter(c => c.post === id).map(c => c.author), id);
  eq(cm.sort().join(), 'P_HA,P_QUAN', 'hai nhân vật khác nhau'); has(await main(p), 'Mẫu giả lập');
  const [c1, c2] = await p.evaluate(id => CAT.state().comments.filter(c => c.post === id).map(c => c.id), id);
  await p.click(`[data-act="reply-open"][data-id="${c1}"]`); await p.waitForTimeout(100); has(await main(p), 'Đang trả lời'); await p.fill(`#rb-${c1}`, 'Cảm ơn Hạ, mình sẽ thử.');
  await p.click(`[data-act="reply-open"][data-id="${c2}"]`); await p.waitForTimeout(100); eq(await p.inputValue(`#rb-${c2}`), '', 'nháp nhánh 2 không lấy từ nhánh 1');
  await p.click(`[data-act="reply-open"][data-id="${c1}"]`); await p.waitForTimeout(100); eq(await p.inputValue(`#rb-${c1}`), 'Cảm ơn Hạ, mình sẽ thử.', 'nháp nhánh 1 còn');
  await p.click(`[data-act="reply-send"][data-parent="${c1}"]`); await p.waitForTimeout(200);
  const mine = await p.evaluate(c => CAT.state().comments.find(x => x.parent === c && x.author === 'U1').id, c1);
  const a1 = await p.evaluate(c => CAT.state().comments.find(x => x.id === c).author, c1), reply = await p.evaluate(m => CAT.state().comments.filter(x => x.parent === m).map(x => x.author), mine);
  eq(reply.join(), a1, 'người đầu tiên (đúng tác giả của bình luận gốc) đáp lại bình luận con của tôi');
  await p.click(`[data-act="reply-open"][data-id="${mine}"]`); await p.waitForTimeout(100); has(await main(p), 'Đang trả lời Minh'); has(await main(p), 'Cảm ơn Hạ, mình sẽ thử');
  eq(await p.evaluate(c => CAT.state().comments.filter(x => x.parent === c).length, c2), 0, 'nhánh 2 không có trả lời lạc');
});
T('P02 gửi hai lần, bài dài, gỡ bình luận, tải lại', async p => {
  await login(p, 'U1'); await go(p, '#/cong-dong/p3'); has(await main(p), 'Xem thêm'); no(await main(p), 'Đoạn 12', 'bài dài thu gọn'); await p.click('[data-act="post-expand"]'); await p.waitForTimeout(100); has(await main(p), 'Đoạn 12');
  await p.click('[data-act="reply-open"][data-id="post"]'); await p.waitForTimeout(100); await p.fill('#rb-p3', 'Mình cũng ghi nhật ký giấc ngủ.');
  await p.evaluate(() => { const b = document.querySelector('[data-act="reply-send"]'); b.click(); b.click(); }); await p.waitForTimeout(200);
  eq(await p.evaluate(() => CAT.state().comments.filter(c => c.author === 'U1' && c.post === 'p3').length), 1, 'bấm hai lần chỉ một bình luận');
  await p.reload(); await p.waitForTimeout(200); eq(await p.evaluate(() => CAT.state().comments.filter(c => c.author === 'U1' && c.post === 'p3').length), 1, 'tải lại không mất');
  const id = await p.evaluate(() => CAT.state().comments.find(c => c.author === 'U1' && c.post === 'p3').id); await p.click(`[data-act="cmt-del"][data-id="${id}"]`); await p.click('#dlg-ok'); await p.waitForTimeout(150); no(await main(p), 'Mình cũng ghi nhật ký');
  // riêng tư: ghi chú không hiện công khai
  await p.evaluate(() => CAT.saveNote('U1', { kind: 'quote', title: 'RIENG-TU-XYZ', refs: [{ t: 'comment', id: 'c1', ver: 1 }], quotes: [], own: 'suy nghĩ riêng XYZ' })); await go(p, '#/cong-dong'); no(await txt(p), 'XYZ', 'ghi chú riêng không xuất hiện ở Cộng đồng');
});
H.done();
