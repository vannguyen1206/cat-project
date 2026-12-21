// PostgreSQL cục bộ trong thư mục dự án (.local/pgdata). Không cài gì toàn hệ thống.
// Cần chương trình PostgreSQL (initdb, pg_ctl) trong PATH hoặc biến PG_BIN. Cách khác: docker compose up -d db.
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
const cmd = process.argv[2] ?? 'status';
const root = process.cwd();
const dataDir = path.join(root, '.local', 'pgdata');
const port = process.env.DB_PORT ?? '54329';
const bin = (n) => (process.env.PG_BIN ? path.join(process.env.PG_BIN, n) : n);
const asRoot = typeof process.getuid === 'function' && process.getuid() === 0; // chỉ gặp trong container thử
const run = (c, args, opts = {}) => {
  const full = asRoot ? ['runuser', ['-u', 'postgres', '--', c, ...args]] : [c, args];
  return spawnSync(full[0], full[1], { encoding: 'utf8', ...opts });
};
const sh = (c, args) => { const r = run(c, args); if (r.status !== 0) { console.error(r.stdout, r.stderr); process.exit(1); } return r; };
const up = () => run(bin('pg_isready'), ['-h', '127.0.0.1', '-p', port]).status === 0;
if (cmd === 'start') {
  fs.mkdirSync(path.join(root, '.local'), { recursive: true });
  if (asRoot) { spawnSync('chmod', ['755', root]); spawnSync('chown', ['-R', 'postgres', path.join(root, '.local')]); }
  if (!fs.existsSync(path.join(dataDir, 'PG_VERSION'))) sh(bin('initdb'), ['-D', dataDir, '-U', 'cat', '--auth=trust', '-E', 'UTF8']);
  if (!up()) sh(bin('pg_ctl'), ['-D', dataDir, '-o', `-p ${port} -k ${path.join(root, '.local')} -c listen_addresses=127.0.0.1`, '-l', path.join(root, '.local', 'pg.log'), '-w', 'start']);
  for (const name of ['cat_dev']) {
    const exists = run(bin('psql'), ['-h', '127.0.0.1', '-p', port, '-U', 'cat', '-d', 'postgres', '-tAc', `select 1 from pg_database where datname='${name}'`]).stdout.trim();
    if (!exists) sh(bin('createdb'), ['-h', '127.0.0.1', '-p', port, '-U', 'cat', name]);
  }
  console.log(`PostgreSQL cục bộ sẵn sàng ở cổng ${port}`);
} else if (cmd === 'stop') {
  if (fs.existsSync(path.join(dataDir, 'PG_VERSION'))) run(bin('pg_ctl'), ['-D', dataDir, '-m', 'fast', '-w', 'stop']);
  console.log('Đã dừng PostgreSQL cục bộ (nếu đang chạy).');
} else { console.log(up() ? 'đang chạy' : 'không chạy'); process.exit(up() ? 0 : 1); }
