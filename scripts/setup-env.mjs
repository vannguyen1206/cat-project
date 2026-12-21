import fs from 'node:fs';
if (!fs.existsSync('.env')) { fs.copyFileSync('.env.example', '.env'); console.log('Đã tạo .env từ .env.example (giá trị giả).'); }
else console.log('.env đã có, giữ nguyên.');
fs.mkdirSync('.local', { recursive: true });
