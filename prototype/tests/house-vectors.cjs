// Chạy house-vectors.json (H-01..H-12) trên hàm chia nhà của BẢN MẪU. Chỉ kiểm bước chia nhà với kinh độ giả lập; không chứng minh vị trí thiên thể hay điểm Mọc.
const { chromium } = require('playwright'); const path = require('path'); const fs = require('fs');
const hv = JSON.parse(fs.readFileSync(process.argv[2] || path.resolve(__dirname, '../../docs/test-data/CAT_Test_Data_01/house-vectors.json'), 'utf8'));
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME_PATH || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await b.newPage(); await p.goto('file://' + path.resolve(__dirname, '../index.html'));
  let bad = 0; const out = [];
  for (const t of hv) {
    const r = await p.evaluate((t) => ({ w: houseOf(t.pointDeg, 'astro.whole_sign', t.ascDeg), e: houseOf(t.pointDeg, 'astro.equal', t.ascDeg) }), t);
    const ok = r.w === t.wholeSign && r.e === t.equalFromAsc; if (!ok) bad++; out.push({ id: t.id, ok, got: r, want: [t.wholeSign, t.equalFromAsc] });
    console.log((ok ? 'PASS ' : 'FAIL ') + 'TESTDATA/' + t.id + ' asc=' + t.ascDeg + ' điểm=' + t.pointDeg + ' Whole ' + r.w + '/' + t.wholeSign + ' Equal ' + r.e + '/' + t.equalFromAsc);
  }
  fs.writeFileSync(path.resolve(__dirname, '../screens/house-vectors-ket-qua.json'), JSON.stringify(out, null, 1)); await b.close(); console.log(bad ? 'CÓ LỖI' : 'TẤT CẢ ĐẠT'); process.exit(bad ? 1 : 0);
})();
