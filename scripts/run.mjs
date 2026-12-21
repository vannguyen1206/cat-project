// RUN: bật PostgreSQL cục bộ rồi chạy ứng dụng nền; ghi pid vào .local/app.pid. STOP: scripts/stop.mjs
import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
fs.mkdirSync('.local', { recursive: true });
const r = spawnSync(process.execPath, ['scripts/db.mjs', 'start'], { stdio: 'inherit' }); if (r.status !== 0) process.exit(1);
const out = fs.openSync('.local/app.log', 'a');
const nextBin = process.platform === 'win32' ? 'node_modules\\.bin\\next.cmd' : 'node_modules/.bin/next';
const child = spawn(nextBin, ['dev', '-p', '3100', '-H', '127.0.0.1'], { detached: true, stdio: ['ignore', out, out], shell: process.platform === 'win32' });
fs.writeFileSync('.local/app.pid', String(child.pid)); child.unref();
console.log(`Ứng dụng đang chạy nền (pid ${child.pid}). Mở: http://127.0.0.1:3100  (kiểm tra: /api/health)`);
