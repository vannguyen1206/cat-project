const H = require('./harness.cjs'); const { T, go, txt, main, act, clickText, fill, login, eq, ok, has, no } = H;
// dựng nhanh một lịch đã xác nhận cho U1 với E1 (qua đúng luồng nghiệp vụ, không qua giao diện)
const mk = async (p, pkg = 'PK2') => p.evaluate(pkg => { const u = CAT.login('U1'); const r = CAT.createRequest('U1', { expert: 'E1', pkg, topic: 'Công việc', need: 'Mình muốn trao đổi về định hướng công việc năm tới.' }); const o = CAT.sendOffer('E1', r.id, [CAT.freeSlotsFor('E1', pkg)[0]], 'n', 's'); const off = CAT.state().offers.find(x => x.id === o.id); const c = CAT.confirmOffer(off.id, off.slots[0], 'U1'); return { req: r.id, booking: c.id }; }, pkg);
const toDelivered = async p => { await p.evaluate(() => CATUI.LAB['clk-session']()); await p.waitForTimeout(100); };
T('P07 sau buổi → nhận thiếu → báo vấn đề → A1 nhận và chuyển → chuyên gia bổ sung → khách hỏi rõ → lưu tổng kết → hỏi AI tiếp', async p => {
  const { req, booking } = await mk(p); await toDelivered(p); await p.evaluate(() => { CAT.login('E1'); }); await go(p, '#/cg/lich'); has(await main(p), 'Buổi đã diễn ra');
  await p.click('[data-act="dl"][data-m="ok"] >> nth=0'); await p.waitForTimeout(150); await p.evaluate(() => CAT.login('U1')); await go(p, '#/lich-hen/' + req); let m = await main(p); has(m, 'Chưa nhận'); has(m, 'Đã nhận'); has(m, 'Chưa đến hạn bàn giao'); eq(await p.evaluate(() => CAT.state().bookings[0].status), 'da_dien_ra', 'thiếu mục thì chưa Đã bàn giao');
  await p.click('[data-act="case-open"]'); await p.selectOption('#cs-t', 'thieu'); await p.fill('#cs-x', 'Chưa thấy kế hoạch thử 7 ngày.'); await p.click('#dlg-ok'); await p.waitForTimeout(200); has(await main(p), 'chờ điều phối nhận việc');
  await p.evaluate(() => CAT.login('A1')); await go(p, '#/dp'); has(await main(p), 'Điều phối không thể'); await p.click('a.tile'); await p.waitForTimeout(120); no(await main(p), 'Minh', 'A1 không thấy tên khách'); no(await main(p), 'Mình muốn trao đổi', 'A1 không thấy nội dung riêng'); await p.click('[data-act="dp-take"]'); await p.waitForTimeout(100); await p.click('[data-act="dp-assign"]'); await p.waitForTimeout(100); await p.click('[data-act="dp-next"]'); await p.click('[data-act="dp-notify"]'); await p.waitForTimeout(100);
  const buttons = await p.evaluate(() => [...document.querySelectorAll('main [data-act]')].map(b => b.dataset.act).join()); no(buttons, /close|refund|confirm|force|take-booking/, 'A1 không có nút đóng, hoàn tiền, xác nhận, ép lịch');
  await p.evaluate(() => CAT.login('E1')); await go(p, '#/cg/vu-viec'); has(await main(p), 'kế hoạch thử'.length ? 'Mục còn thiếu' : ''); await p.click('[data-act="supp"]'); await p.waitForTimeout(200);
  await p.evaluate(() => CAT.login('U1')); await go(p, '#/lich-hen/' + req); m = await main(p); has(m, 'Đã bàn giao'); has(m, 'Chuyên gia đã bổ sung, chờ bạn xác nhận'); eq(await p.evaluate(() => CAT.state().cases[0].status), 'da_bo_sung', 'bổ sung không tự đóng vụ'); eq(await p.evaluate(() => CAT.state().bookings[0].status), 'da_ban_giao');
  await p.fill('#fu-q', 'Mục 2 nói "thử 7 ngày": nên bắt đầu từ ngày nào?'); await p.click('[data-act="follow-ask"]'); await p.waitForTimeout(150); await p.evaluate(() => CAT.login('E1')); await go(p, '#/cg/lich'); await p.fill('textarea[id^=fa-]', 'Bắt đầu từ thứ hai tới.'); await p.click('[data-act="follow-ans"]'); await p.waitForTimeout(150);
  await p.evaluate(() => CAT.login('U1')); await go(p, '#/lich-hen/' + req); has(await main(p), 'Bắt đầu từ thứ hai tới'); eq(await p.evaluate(() => CAT.state().cases[0].status), 'da_bo_sung', 'hỏi rõ chưa đóng vụ'); await p.click('[data-act="rate"][data-v="hai_long"]'); await p.waitForTimeout(100); eq(await p.evaluate(() => CAT.state().cases[0].status), 'da_bo_sung', 'mức hài lòng tách khỏi vụ việc');
  await p.click('[data-act="sum-save"]'); await p.waitForTimeout(250); has(await main(p), 'Tổng kết'); await p.click('[data-act="ai-from-note"]'); await p.waitForTimeout(250); await p.click('#ai-send'); await p.waitForTimeout(1500); has(await main(p), 'Phản hồi mẫu');
  await go(p, '#/lich-hen/' + req); await p.click('[data-act="case-close"]'); await p.waitForTimeout(150); eq(await p.evaluate(() => CAT.state().cases[0].status), 'dong');
});
T('P07 mốc bàn giao: 10:59 chưa trễ, đúng hạn là Đến hạn, sau 1 phút Quá hạn; giao đủ đúng hạn là đúng hạn', async p => {
  const { req } = await mk(p, 'PK1'); await p.evaluate(() => CATUI.LAB['clk-session']()); const st = async () => { await go(p, '#/lich-hen/' + req); return main(p); };
  await p.evaluate(() => CATUI.LAB['clk-due-1']()); has(await st(), 'Chưa đến hạn bàn giao'); await p.evaluate(() => CATUI.LAB['clk-due']()); has(await st(), 'Đến hạn bàn giao'); await p.evaluate(() => CATUI.LAB['clk-due+1']()); has(await st(), 'Quá hạn bàn giao');
  await p.evaluate(() => CATUI.LAB['clk-due']()); await p.evaluate(() => { CAT.login('E1'); const b = CAT.state().bookings[0]; b.handover.required.forEach(k => CAT.deliver(b.id, k, true, false)); }); await p.evaluate(() => CAT.login('U1')); const t = await st(); has(t, 'Đã bàn giao đúng hạn');
});
T('P07 tệp hỏng và gửi nhầm người không tính là đã giao; gói hạn 10 ngày; hết hạn hỏi làm rõ', async p => {
  const { req } = await mk(p, 'PK3'); await toDelivered(p); await p.evaluate(() => { CAT.login('E1'); const b = CAT.state().bookings[0]; CAT.deliver(b.id, b.handover.required[0], false, false); }); await p.evaluate(() => CAT.login('U1')); await go(p, '#/lich-hen/' + req); has(await main(p), 'Tệp không mở được'); eq(await p.evaluate(() => CAT.state().bookings[0].status), 'da_dien_ra');
  await p.evaluate(() => { CAT.login('E1'); const b = CAT.state().bookings[0]; CAT.deliver(b.id, b.handover.required[0], true, true); }); await p.evaluate(() => CAT.login('U1')); await go(p, '#/lich-hen/' + req); has(await main(p), 'Gửi nhầm người'); eq(await p.evaluate(() => CAT.state().bookings[0].status), 'da_dien_ra');
  eq(await p.evaluate(() => Math.round((CAT.state().bookings[0].handover.due - CAT.state().bookings[0].end) / 86400000)), 10, 'gói 10 ngày'); await p.evaluate(() => { CAT.login('E1'); const b = CAT.state().bookings[0]; CAT.deliver(b.id, b.handover.required[0], true, false); }); await p.evaluate(() => { CAT.login('U1'); CATUI.LAB.clock({ h: 24 * 8 }); CATUI.LAB.clock({ h: 24 * 7 }); }); await go(p, '#/lich-hen/' + req); has(await main(p), 'Đã hết thời hạn hỏi làm rõ');
});
T('Điều phối: không vào được khu khách; xung đột lợi ích chỉ chuyển cấp; không có người thay hiện Chờ phân công', async p => {
  const { req } = await mk(p); await toDelivered(p); await p.evaluate(() => { const b = CAT.state().bookings[0]; CAT.openCase('U1', b.id, 'thieu', 'thiếu'); CAT.login('A1'); });
  for (const r of ['#/lich-hen', '#/ho-so', '#/hoi-ai', '#/cg/yeu-cau', '#/lich-hen/' + req]) { await go(p, r); has(await main(p), 'Không mở được trang này'); no(await main(p), /Minh|Mình muốn/); }
  await go(p, '#/dp'); const k = await p.evaluate(() => CAT.state().cases[0].id); await p.evaluate(() => CATUI.LAB['co-conf']()); await go(p, '#/dp/' + k); has(await main(p), 'có liên quan tới vụ này'); eq(await p.evaluate(() => [...document.querySelectorAll('main [data-act]')].map(b => b.dataset.act).join()), 'dp-esc', 'chỉ có chuyển cấp');
  await p.evaluate(() => { CATUI.LAB['co-conf'](); CATUI.LAB['co-back'](); }); await go(p, '#/dp/' + k); has(await main(p), 'Chờ phân công'); has(await main(p), 'Mốc chuyển cấp'); await p.evaluate(() => CATUI.LAB.clock({ h: 3 })); await go(p, '#/dp'); has(await main(p), 'đã quá');
});
T('Đổi vai: kiểm lại quyền, không lộ dữ liệu vai trước, không reset khi đổi tab/vai/tải lại; đặt lại cần xác nhận và nêu phạm vi', async p => {
  await login(p, 'U1'); await p.evaluate(() => CAT.saveNote('U1', { kind: 'question', title: 'BI-MAT-MINH', refs: [{ t: 'q', id: 'q1', ver: 1 }], own: 'điều riêng của Minh' })); await go(p, '#/ho-so/ghi-chu'); has(await main(p), 'BI-MAT-MINH');
  await p.click('.labbtn'); await p.waitForTimeout(150); await p.click('[data-lab="role"][data-u="E1"]'); await p.waitForTimeout(250); no(await txt(p), 'BI-MAT-MINH'); has(p.url(), 'cg/yeu-cau'); has(await main(p), 'chuyên gia Thảo');
  await go(p, '#/ho-so/ghi-chu'); has(await main(p), 'Không mở được trang này'); await p.click('.labbtn'); await p.click('[data-lab="role"][data-u="U2"]'); await p.waitForTimeout(250); await go(p, '#/ho-so/ghi-chu'); no(await txt(p), 'BI-MAT-MINH'); await p.click('.labbtn'); await p.click('[data-lab="role"][data-u="U1"]'); await p.waitForTimeout(250); await go(p, '#/ho-so/ghi-chu'); has(await main(p), 'BI-MAT-MINH', 'dữ liệu Minh còn nguyên sau khi đổi vai');
  for (const r of ['#/kham-pha', '#/cong-dong', '#/chuyen-gia', '#/lich-hen']) await go(p, r); await p.reload(); await p.waitForTimeout(200); await go(p, '#/ho-so/ghi-chu'); has(await main(p), 'BI-MAT-MINH', 'tải lại không reset');
  await p.click('.labbtn'); await p.click('[data-lab="reset-me"]'); await p.waitForTimeout(200); has(await txt(p), 'Phạm vi'); has(await txt(p), 'Dữ liệu của tài khoản khác'); eq(await p.evaluate(() => CAT.state().notes.length), 1, 'chưa xóa khi chưa xác nhận'); await p.click('#dlg-no'); await p.waitForTimeout(100); eq(await p.evaluate(() => CAT.state().notes.length), 1);
  await p.click('.labbtn'); await p.click('[data-lab="reset-me"]'); await p.waitForTimeout(150); await p.click('#dlg-ok'); await p.waitForTimeout(200); eq(await p.evaluate(() => CAT.state().notes.length), 0);
});
T('Trạng thái rỗng có lối bắt đầu; sau thao tác thấy điều vừa đổi, người đang chờ, hạn, bước tiếp theo', async p => {
  await login(p, 'U1'); for (const [r, re] of [['#/lich-hen', 'Xem chuyên gia'], ['#/ho-so/ghi-chu', 'Mở Cộng đồng'], ['#/ho-so/la-so', 'Lập lá số'], ['#/hoi-ai', 'Hỏi câu mới']]) { await go(p, r); ok((await main(p)).includes(re), 'lối bắt đầu ở ' + r); }
  await go(p, '#/kham-pha'); has(await main(p), 'Bắt đầu'); await mk(p); await go(p, '#/kham-pha'); has(await main(p), 'Tiếp tục từ nơi bạn dừng');
});
T('Q-15 (F-11 ĐK 5, 7): phản đối buổi trong 7 ngày → Cần kiểm tra + vụ việc; ngày thứ 8 không phản đối được; Kết thúc không bàn giao có lý do', async p => {
  const { req, booking } = await mk(p); await toDelivered(p);
  await go(p, '#/lich-hen/' + req); has(await main(p), 'Buổi này không diễn ra'); has(await main(p), 'phản đối trong'); 
  await p.click('[data-act="dispute"]'); await p.click('#dlg-ok'); await p.waitForTimeout(150); eq(await p.evaluate(() => CAT.state().bookings[0].status), 'da_dien_ra', 'thiếu lý do thì chưa chuyển');
  eq(await p.evaluate(() => !!document.getElementById('dp-t')), true, 'hộp thoại giữ mở khi thiếu lý do');
  await p.fill('#dp-t', 'Chuyên gia không vào phòng họp.'); await p.click('#dlg-ok'); await p.waitForTimeout(200);
  eq(await p.evaluate(() => CAT.state().bookings[0].status), 'can_kiem_tra'); const m = await main(p); has(m, 'Cần kiểm tra'); has(m, 'Lịch sử gốc được giữ'); eq(await p.evaluate(() => CAT.state().cases.filter(k => k.booking === CAT.state().bookings[0].id).length), 1, 'có vụ việc cho điều phối');
  eq(await p.evaluate(() => CAT.disputeSession('U2', CAT.state().bookings[0].id, 'Người khác thử phản đối.').err ? 'chặn' : 'lọt'), 'chặn', 'người khác không phản đối được');
  // ngày thứ 8
  const q = await mk(p); await p.evaluate(() => CATUI.LAB['clk-session'](), 0); const r8 = await p.evaluate(() => { const b = CAT.state().bookings.find(x => x.status === 'da_dien_ra'); if (!b) return 'không có lịch'; CAT.state().clockH += 24 * 8; CAT.tick(); return CAT.disputeSession('U1', b.id, 'Buổi này không diễn ra thật.').err || 'lọt'; });
  has(r8, 'quá 7 ngày', 'ngày thứ 8');
});
T('Q-15 Kết thúc không bàn giao: chuyên gia chọn lý do, khách được báo, không ghi Đã bàn giao', async p => {
  const { req } = await mk(p); await toDelivered(p); await p.evaluate(() => { CAT.login('E1'); }); await go(p, '#/cg/lich');
  await p.click('[data-act="end-nh"]'); await p.selectOption('#en-r', 'thu_hoi'); await p.click('#dlg-ok'); await p.waitForTimeout(200);
  const st = await p.evaluate(() => CAT.state().bookings[0]); eq(st.status, 'ket_thuc_khong_ban_giao'); has(st.endReason, 'thu hồi');
  await p.evaluate(() => CAT.login('U1')); await go(p, '#/lich-hen/' + req); const m = await main(p); has(m, 'Kết thúc không bàn giao'); has(m, 'Lý do'); no(m, /Đã bàn giao đúng hạn/);
  eq(await p.evaluate(() => CAT.endNoHandover('E2', CAT.state().bookings[0].id, 'thu_hoi', '').err ? 'chặn' : 'lọt'), 'chặn');
});
H.done();
