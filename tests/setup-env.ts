// Chỉ dùng giá trị giả từ .env.example (không cần .env thật).
import fs from 'node:fs';
import path from 'node:path';
const file = path.resolve(process.cwd(), '.env.example');
for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
  const m = /^([A-Z0-9_]+)=(.*)$/.exec(line.trim());
  if (m && process.env[m[1]] === undefined) process.env[m[1]] = m[2];
}
