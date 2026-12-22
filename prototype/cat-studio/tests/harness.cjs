const { chromium } = require('playwright');
const URL = 'file://' + require('path').resolve(__dirname, '../index.html');
const results = [];
let browser;
async function open(opt = {}) {
  browser = browser || await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: opt.w || 390, height: opt.h || 844 }, deviceScaleFactor: 1 });
  const p = await ctx.newPage(); p.errs = [];
  p.on('pageerror', e => p.errs.push('PAGEERR ' + e.message)); p.on('console', m => { if (m.type() === 'error') p.errs.push('CONSOLE ' + m.text()); });
  await p.goto(URL); await p.waitForTimeout(150); p.ctx = ctx; return p;
}
const go = async (p, h) => { await p.evaluate(h => { if (location.hash === h) CATUI.render(); else location.hash = h; }, h); await p.waitForTimeout(120); };
const txt = p => p.evaluate(() => document.body.innerText);
const main = p => p.evaluate(() => document.querySelector('main').innerText);
const act = async (p, name, sel = '') => { await p.click(`[data-act="${name}"]${sel}`); await p.waitForTimeout(120); };
const clickText = async (p, t, role = 'button') => { await p.getByRole(role, { name: t }).first().click(); await p.waitForTimeout(150); };
const fill = (p, id, v) => p.fill('#' + id, v);
const login = async (p, u) => { await p.evaluate(u => { CAT.login(u); }, u); await p.evaluate(() => CATUI.render()); };
const queue = [];
function T(name, fn, opt) { queue.push(() => runT(name, fn, opt)); }
async function runT(name, fn, opt) {
  let p; const t0 = Date.now();
  try { p = await open(opt); await fn(p); if (p.errs.length) throw new Error('Lỗi JS: ' + p.errs.join(' | ')); results.push([name, true, '']); }
  catch (e) { results.push([name, false, String(e.message).split('\n')[0].slice(0, 300)]); if (p) { try { await p.screenshot({ path: '/tmp/fail-' + name.replace(/\W+/g, '_') + '.png', fullPage: true }); } catch (_) {} } }
  finally { if (p) await p.ctx.close(); }
}
const eq = (a, b, m) => { if (a !== b) throw new Error((m || 'khác') + ': nhận ' + JSON.stringify(a) + ', mong ' + JSON.stringify(b)); };
const ok = (c, m) => { if (!c) throw new Error(m || 'điều kiện sai'); };
const has = (s, re, m) => { if (!(re instanceof RegExp ? re.test(s) : s.includes(re))) throw new Error((m || 'thiếu') + ': ' + re + ' ⟂ ' + String(s).replace(/\s+/g, ' ').slice(0, 260)); };
const no = (s, re, m) => { if (re instanceof RegExp ? re.test(s) : s.includes(re)) throw new Error((m || 'không được có') + ': ' + re); };
const done = async (file) => { for (const q of queue) await q(); if (browser) await browser.close(); const pass = results.filter(r => r[1]).length; results.forEach(r => console.log((r[1] ? 'ĐẠT  ' : 'TRƯỢT') + ' ' + r[0] + (r[1] ? '' : ' → ' + r[2]))); console.log(`TỔNG: ${pass} đạt, ${results.length - pass} trượt / ${results.length}`); if (file) require('fs').writeFileSync(file, JSON.stringify({ at: new Date().toISOString(), pass, total: results.length, results }, null, 1)); process.exit(pass === results.length ? 0 : 1); };
module.exports = { T, go, txt, main, act, clickText, fill, login, eq, ok, has, no, done, open, results };
