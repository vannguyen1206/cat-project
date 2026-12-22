// Chạy toàn bộ kiểm của bản mẫu CAT Studio và ghi JSON kết quả một lần.
const { spawnSync } = require('child_process'); const fs = require('fs'); const path = require('path');
const out = { at: new Date().toISOString(), files: {}, total: 0, pass: 0 };
const run = (name, cmd, args) => { const r = spawnSync(cmd, args, { cwd: __dirname, env: process.env, encoding: 'utf8', timeout: 600000 }); const txt = r.stdout + r.stderr; const m = /TỔNG: (\d+) đạt, (\d+) trượt \/ (\d+)/.exec(txt) || /(\d+)\/(\d+)\s*$/m.exec(txt); out.files[name] = { exit: r.status, tail: txt.trim().split('\n').slice(-3) };
  const mm = /TỔNG: (\d+) đạt, (\d+) trượt \/ (\d+)/.exec(txt); if (mm) { out.files[name].pass = +mm[1]; out.files[name].total = +mm[3]; out.pass += +mm[1]; out.total += +mm[3]; } };
for (const f of ['j1', 'j2', 'j3', 'j4', 'j5', 'j6', 'j7', 'j8', 'label', 'a11y']) run(f, 'node', [f + '.cjs']);
const a = spawnSync('node', ['astro.test.cjs'], { cwd: __dirname, encoding: 'utf8' }); const b = spawnSync('node', ['booking.test.cjs'], { cwd: __dirname, encoding: 'utf8' });
out.astro = a.stdout.trim().split('\n').slice(-2); out.booking = b.stdout.trim().split('\n').slice(-1); out.astroExit = a.status; out.bookingExit = b.status;
fs.writeFileSync(path.resolve(__dirname, 'ket-qua-r13.json'), JSON.stringify(out, null, 1)); console.log(JSON.stringify(out, null, 1));
process.exit(out.pass === out.total && !a.status && !b.status ? 0 : 1);
