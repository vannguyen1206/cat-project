import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
if (fs.existsSync('.local/app.pid')) {
  const pid = Number(fs.readFileSync('.local/app.pid', 'utf8'));
  try { if (process.platform === 'win32') spawnSync('taskkill', ['/PID', String(pid), '/T', '/F']); else process.kill(-pid, 'SIGTERM'); console.log('Đã dừng ứng dụng, pid', pid); } catch { console.log('Ứng dụng không còn chạy.'); }
  fs.rmSync('.local/app.pid');
}
spawnSync(process.execPath, ['scripts/db.mjs', 'stop'], { stdio: 'inherit' });
