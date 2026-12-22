// Kiểm hẹp nhãn "Thử nghiệm" (Phụ lục E mục 1): với mỗi cách chia nhà, ở hai cỡ màn hình, nhãn phải nằm đúng ba vị trí:
// (1) tiêu đề chọn cách chia nhà, (2) đầu kết quả lá số, (3) thẻ luận giải mẫu. Và ở Hồ sơ sau khi lưu.
// Chạy kèm tham số MUT=<n> để chạy trên bản đã cắt nhãn ở vị trí n (chứng minh kiểm hẹp thật sự bắt được lỗi).
const H = require('./harness.cjs'); const { T, go, login, eq, ok } = H;
const calc = async (p, method) => { await go(p, '#/la-so'); if (await p.$('[data-act="cf-kind"][data-k="astro"]')) { await p.click('[data-act="cf-kind"][data-k="astro"]'); await p.waitForTimeout(80); } await p.fill('#cf-date', '14/03/1990'); await p.fill('#cf-time', '06:30'); await p.selectOption('#cf-city', 'hn'); await p.check(`input[name=cf-method][value=${method}]`); await p.click('#cf-calc'); await p.waitForTimeout(250); };
const where = p => p.evaluate(() => {
  const near = (el) => !!el && /Thử nghiệm/.test((el.tagName === 'LEGEND' ? el : el.parentElement).innerText);
  const leg = document.querySelector('#method-box legend'), head = document.querySelector('#result h2'), card = document.querySelector('#result article h3');
  const cards = [...document.querySelectorAll('#result article')], allCards = cards.length && cards.every(c => /Thử nghiệm/.test(c.querySelector('h3').parentElement.innerText.slice(0, 80)));
  return { legend: near(leg), head: near(head), card: allCards, n: cards.length };
});
for (const [w, h] of [[390, 844], [1280, 800]]) for (const m of ['WS', 'EQ']) T(`Nhãn Thử nghiệm ở đủ 3 vị trí · ${m} · ${w}px`, async p => {
  await go(p, '#/la-so'); await p.click('[data-act="cf-kind"][data-k="astro"]'); await p.waitForTimeout(80); eq((await where(p)).legend, true, 'tiêu đề chọn cách chia nhà');
  await calc(p, m); const r = await where(p); ok(r.n > 0, 'có thẻ luận giải'); eq(r.head, true, 'đầu kết quả'); eq(r.card, true, 'mọi thẻ luận giải');
}, { w, h });
T('Nhãn Thử nghiệm ở lá số đã lưu trong Hồ sơ', async p => { await login(p, 'U1'); await calc(p, 'WS'); await p.click('[data-act="chart-save"]'); await p.waitForTimeout(250); await go(p, '#/ho-so/la-so'); ok(/Thử nghiệm/.test(await H.main(p)), 'có nhãn trong Hồ sơ'); });
H.done();
