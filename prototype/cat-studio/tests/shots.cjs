const H = require('./harness.cjs'); const { open, go, login, main } = H;
const OUT = process.argv[2] || '/mnt/project-files/cat-design/prototype/screens/cat-studio/nhap';
const sizes = JSON.parse(process.argv[3] || '[[390,844,"mobile"],[1280,800,"desktop"]]');
(async () => {
  for (const [w, h, tag] of sizes) {
    const p = await open({ w, h }); const shot = async (n, full = true) => { await p.waitForTimeout(150); await p.screenshot({ path: `${OUT}/${tag}-${n}.png`, fullPage: full }); };
    await shot('01-kham-pha-khach'); await go(p, '#/kham-pha/bai/a1'); await shot('02-bai-doc');
    await p.click('[data-act="quote-article"][data-i="1"]'); await p.waitForTimeout(200); await shot('03-dang-nhap-giu-tich-dan');
    await p.click('[data-act="login"][data-u="U1"]'); await p.waitForTimeout(200); await shot('04-soan-bai-co-trich-dan');
    await p.fill('#post-title', 'Mình nên bắt đầu từ chi tiết nào?'); await p.fill('#post-body', 'Mình muốn thử viết lại một ngày dễ chịu nhưng chưa biết ghi gì.'); await p.click('[data-act="post-preview"]'); await shot('05-xem-truoc-cong-khai');
    await p.click('#post-send'); await p.waitForTimeout(200); await shot('06-bai-vua-dang-hai-phan-hoi');
    await go(p, '#/cong-dong/p1'); await p.click('[data-act="reply-open"][data-id="c1"]'); await p.fill('#rb-c1', 'Cảm ơn Hạ, mình sẽ thử che rèm.'); await shot('07-tra-loi-dung-binh-luan');
    await p.click('[data-act="ai-from-comment"][data-id="c1"]'); await p.waitForTimeout(250); await shot('08-hoi-ai-nguon-duoc-chon');
    await p.click('#ai-send'); await p.waitForTimeout(1500); await p.fill('#ai-q', 'Còn nếu rèm đã kín mà vẫn thức giấc?'); await p.click('[data-act="ai-intent"][data-i="own"]'); await p.click('#ai-send'); await p.waitForTimeout(1500); await shot('09-hoi-ai-hai-luot');
    await p.click('[data-act="ai-save"] >> nth=0'); await p.waitForTimeout(150); await p.screenshot({ path: `${OUT}/${tag}-10-luu-tu-ai.png` }); await p.click('#dlg-ok'); await p.waitForTimeout(250); await shot('11-ghi-chu-da-luu');
    await go(p, '#/la-so'); await p.click('[data-act="cf-kind"][data-k="astro"]'); await shot('12-la-so-form-trong');
    await p.click('#cf-calc'); await shot('13-la-so-loi-gan-nut');
    await p.fill('#cf-date', '14/03/1990'); await p.fill('#cf-time', '06:30'); await p.selectOption('#cf-city', 'hn'); await p.check('input[value=WS]'); await p.click('#cf-calc'); await p.waitForTimeout(300); await shot('14-la-so-ket-qua');
    await go(p, '#/chuyen-gia/E1'); await shot('15-ho-so-chuyen-gia'); await p.click('a[href*="goi=PK1"]'); await p.fill('#rq-need', 'Mình muốn hiểu vì sao hay kiệt sức vào cuối tuần và nên thử gì.'); await shot('16-soan-yeu-cau');
    await p.click('[data-act="req-preview"]'); await p.click('[data-act="req-send"]'); await p.waitForTimeout(200); await shot('17-yeu-cau-dang-cho');
    const id = await p.evaluate(() => CAT.state().requests[0].id); await p.evaluate(() => { CAT.login('E1'); }); await go(p, '#/cg/yeu-cau/' + id); await shot('18-chuyen-gia-nhan-yeu-cau');
    const bx = await p.$$('input[name=oslot]'); await bx[0].check(); await bx[1].check(); await p.click('[data-act="of-send"]'); await p.waitForTimeout(200); await p.evaluate(() => { CAT.login('U1'); }); await go(p, '#/lich-hen/' + id); await shot('19-khach-xem-de-nghi');
    await p.click('input[name=slot] >> nth=0'); await p.click('[data-act="offer-confirm"]'); await p.waitForTimeout(250); await shot('20-lich-da-xac-nhan');
    await go(p, '#/ho-so'); await shot('21-ho-so'); await go(p, '#/ho-so/ghi-chu'); await shot('22-ghi-chu-tim-kiem');
    await p.evaluate(() => { CATUI.LAB['src-viol'](); }); const nid = await p.evaluate(() => CAT.state().notes[0].id); await go(p, '#/ho-so/ghi-chu/' + nid); await shot('23-ghi-chu-nguon-bi-che');
    await p.click('.labbtn'); await p.waitForTimeout(200); await p.screenshot({ path: `${OUT}/${tag}-24-khu-thu-nghiem.png` });
    await p.ctx.close();
  }
  process.exit(0);
})();
