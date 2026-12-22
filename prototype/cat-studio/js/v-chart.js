/* CAT Studio · Lá số (chiêm tinh) và thần số học tính cục bộ, có luận giải mẫu. Ngày giờ sinh KHÔNG được lưu. */
(function (root) {
  'use strict';
  const C = root.CAT, UI = root.CATUI, A = C.A, D = C.D, B = C.B, esc = UI.esc, ALL = UI.ALL;
  const S = () => C.state();
  UI.newCf = () => ({ kind: null, f: { date: '', time: '', noTime: false, city: '', lat: '', lon: '', method: '', name: '' }, res: null, stale: false, fit: {} });
  UI.cf = UI.cf || UI.newCf();
  const FIT = [['phu_hop', 'Phù hợp'], ['mot_phan', 'Một phần'], ['chua_phu_hop', 'Chưa phù hợp'], ['chua_chac', 'Chưa chắc']];
  const TEST = UI.chip('Thử nghiệm', 'warn');
  const MONTHS = ['', 'tháng 1', 'tháng 2', 'tháng 3', 'tháng 4', 'tháng 5', 'tháng 6', 'tháng 7', 'tháng 8', 'tháng 9', 'tháng 10', 'tháng 11', 'tháng 12'];

  function wheel(r) {
    const asc = r.noTime ? 0 : r.asc, pos = (x, rad) => { const a = (180 + asc - x) * Math.PI / 180; return [210 + rad * Math.cos(a), 210 - rad * Math.sin(a)]; };
    let svg = '<svg viewBox="0 0 420 420" role="img" aria-label="Vòng hoàng đạo. Số trong chấm tròn trùng với bảng bên dưới.">', ab = ['BD', 'KN', 'ST', 'CG', 'SƯ', 'XN', 'TB', 'BC', 'NM', 'MK', 'BB', 'SN'];
    [195, 160, 52].forEach(rr => svg += '<circle cx="210" cy="210" r="' + rr + '" fill="' + (rr === 195 ? '#f5f2ea' : '#fff') + '" stroke="#5a5e75"/>');
    for (let i = 0; i < 12; i++) { const [x1, y1] = pos(i * 30, 160), [x2, y2] = pos(i * 30, 195), [tx, ty] = pos(i * 30 + 15, 178); svg += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#5a5e75"/><text x="' + tx + '" y="' + ty + '" font-size="12" font-weight="700" fill="#222640" text-anchor="middle" dominant-baseline="central">' + ab[i] + '</text>'; }
    if (!r.noTime) r.cusps.forEach((c, i) => { const [x1, y1] = pos(c, 52), [x2, y2] = pos(c, 160), [tx, ty] = pos(c + 15, 66); svg += '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#9aa0b8" stroke-dasharray="3 3"/><text x="' + tx + '" y="' + ty + '" font-size="11" fill="#5a5e75" text-anchor="middle" dominant-baseline="central">' + (i + 1) + '</text>'; });
    const used = [];
    r.planets.forEach((p, i) => { let rad = 138; while (used.some(u => u.rad === rad && Math.abs(A.norm(p.lon - u.lon + 180) - 180) < 9) && rad > 80) rad -= 20; used.push({ lon: p.lon, rad });
      const [x, y] = pos(p.lon, rad), [tx, ty] = pos(p.lon, 160); svg += '<line x1="' + x + '" y1="' + y + '" x2="' + tx + '" y2="' + ty + '" stroke="#a8512f"/><circle cx="' + x + '" cy="' + y + '" r="11" fill="#fbe9dc" stroke="#a8512f"/><text x="' + x + '" y="' + y + '" font-size="12" font-weight="700" fill="#222640" text-anchor="middle" dominant-baseline="central">' + p.idx + '</text>'; });
    if (!r.noTime) { const [ax, ay] = pos(r.asc, 205), [mx, my] = pos(r.mc, 205); svg += '<text x="' + Math.max(14, ax) + '" y="' + ay + '" font-size="13" font-weight="700" fill="#1f6b45" dominant-baseline="central">ASC</text><text x="' + mx + '" y="' + my + '" font-size="13" font-weight="700" fill="#4b3a7a" text-anchor="middle" dominant-baseline="central">MC</text>'; }
    return svg + '</svg>';
  }
  const fmtLon = l => A.fmtDeg(l);
  function insightCard(i, idx) {
    const f = UI.cf.fit[i.key] || {};
    return '<article class="card" id="ins-' + i.key + '"><div class="row between"><h3>' + esc(i.title) + '</h3>' + TEST + '</div><dl style="margin:0">' +
      [['Dữ kiện', i.fact], ['Nhận định', i.claim], ['Trường phái', i.school], ['Cách hiểu', i.meaning], ['Biểu hiện có thể gặp', i.shows], ['Ví dụ phản chứng', i.counter], ['Câu hỏi tự đối chiếu', i.ask]].map(x => '<dt class="sm"><b>' + x[0] + '</b></dt><dd style="margin:0 0 8px">' + esc(x[1]) + '</dd>').join('') + '</dl>' +
      '<p class="sm"><b>Mức phù hợp với tôi</b> (chỉ là cảm nhận của tôi, không phải bằng chứng cho phương pháp)</p><div class="fit" role="group" aria-label="Mức phù hợp">' + FIT.map(x => '<button type="button" aria-pressed="' + (f.fit === x[0]) + '" data-act="chart-fit" data-k="' + i.key + '" data-v="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>' +
      '<label for="ex-' + i.key + '">Ví dụ của riêng tôi</label><textarea id="ex-' + i.key + '" data-act-input="1" data-ex="' + i.key + '">' + esc(f.example || '') + '</textarea>' +
      '<div class="row" style="margin-top:8px">' + UI.btn('Lưu ý này vào ghi chú', 'chart-save', { k: i.key }) + UI.btn('Hỏi AI từ ý này', 'chart-ask', { k: i.key }, 'sec') + '</div></article>';
  }
  function resultHtml() {
    const x = UI.cf.res; if (!x) return '';
    if (x.kind === 'num') {
      const n = x.num, ins = [D.numInsight('life', n.methodA.life, 'Đường đời theo cách A = ' + n.methodA.life + ' (cách B = ' + n.methodB.life + ')')]; if (x.expr) ins.push(D.numInsight('expr', x.expr.value, 'Biểu đạt = ' + x.expr.value + ' từ tên “' + x.expr.clean + '”'));
      x.insights = ins;
      return '<section id="result" aria-label="Kết quả thần số học" tabindex="-1"><h2>Thần số học ' + TEST + '</h2><p class="sm">Chỉ dùng ngày sinh' + (x.expr ? ' và họ tên bạn nhập' : '') + '. Không cần giờ, nơi sinh hay giới tính.</p>' +
        '<div class="card"><h3>Đường đời · cách A</h3><p>' + esc(n.methodA.label) + '</p><p>Ngày ' + n.methodA.parts[0] + ', tháng ' + n.methodA.parts[1] + ', năm ' + n.methodA.parts[2] + ' → tổng ' + n.methodA.sum + ' → <b>' + n.methodA.life + '</b></p></div>' +
        '<div class="card"><h3>Đường đời · cách B</h3><p>' + esc(n.methodB.label) + '</p><p>Tổng chữ số = ' + n.methodB.all + ' → <b>' + n.methodB.life + '</b></p><p class="sm">Hai cách là hai trường phái, không trộn. Số 11, 22, 33 được giữ nguyên.</p></div>' +
        (x.expr ? '<div class="card"><h3>Biểu đạt (theo tên)</h3><p class="sm">Chữ Đ tính như D, bỏ dấu, bảng Pythagoras A=1…I=9, J=1…</p><div class="tblwrap"><table><tr>' + x.expr.steps.map(s => '<th>' + s.c + '</th>').join('') + '</tr><tr>' + x.expr.steps.map(s => '<td>' + s.v + '</td>').join('') + '</tr></table></div><p>Tổng ' + x.expr.total + ' → <b>' + x.expr.value + '</b></p></div>' : '') + ins.map(insightCard).join('') + '</section>';
    }
    const r = x.chart; r.planets.forEach((p, i) => p.idx = i + 1);
    let ins = [];
    if (r.noTime) { ins = [D.insightForPlanet(A, 'Sun', r.sun, 'thiếu giờ sinh, vị trí tính cho giữa trưa')]; }
    else { const sun = r.planets[0], moon = r.planets[1]; ins = [D.insightForPlanet(A, 'Sun', sun.lon, 'nhà ' + sun.house), D.insightForPlanet(A, 'Moon', moon.lon, 'nhà ' + moon.house), D.insightForPlanet(A, 'ASC', r.asc, 'ASC ' + (r.method === 'WS' ? 'Cung nguyên' : 'Nhà bằng nhau'))]; }
    x.insights = ins;
    const syn = r.noTime ? null : D.synthesis(A, r.planets[0].lon, r.planets[1].lon);
    const head = r.noTime ? 'Mặt Trời ở ' + A.SIGNS[A.signOf(r.sun)] : 'Mặt Trời ở ' + A.SIGNS[r.planets[0].sign] + ' · Điểm Mọc ở ' + A.SIGNS[A.signOf(r.asc)];
    return '<section id="result" aria-label="Kết quả lá số" tabindex="-1"><div class="row between"><h2>' + esc(head) + '</h2>' + TEST + '</div>' +
      '<p class="sm">' + esc(x.echo) + '</p>' + (r.noTime ? UI.note(esc(r.note) + ' Mặt Trăng có thể ở: <b>' + r.moonSigns.map(s => A.SIGNS[s]).join(' hoặc ') + '</b>. CAT không đoán giờ.', 'warn') : UI.note('Cách chia nhà: <b>' + (r.method === 'WS' ? 'Cung nguyên (Whole Sign)' : 'Nhà bằng nhau (Equal) tính từ ASC') + '</b> ' + TEST + '. Hai cách khác nhau ở ranh giới nhà nên một hành tinh có thể sang nhà khác; vị trí hành tinh trong cung không đổi. Chưa có xác nhận chuyên môn về cách nào.', 'pub')) +
      '<div class="stack"><div class="wheelbox card">' + wheel(r) +
      '<ol class="legend" style="list-style:none">' + r.planets.map(p => '<li>' + p.idx + '. ' + esc(p.name) + '</li>').join('') + '</ol></div>' +
      '<div class="card"><h3>Bảng vị trí</h3><div class="tblwrap"><table><thead><tr><th>#</th><th>Thiên thể</th><th>Vị trí</th>' + (r.noTime ? '' : '<th>Nhà</th>') + '</tr></thead><tbody>' +
      r.planets.map(p => '<tr><td>' + p.idx + '</td><td>' + esc(p.name) + '</td><td>' + esc(fmtLon(p.lon)) + '</td>' + (r.noTime ? '' : '<td>' + p.house + (p.nearCusp ? ' <span class="chip warn">gần ranh giới nhà</span>' : '') + '</td>') + '</tr>').join('') + (r.noTime ? '' : '<tr><td>—</td><td>ASC</td><td>' + esc(fmtLon(r.asc)) + '</td><td>1</td></tr><tr><td>—</td><td>MC</td><td>' + esc(fmtLon(r.mc)) + '</td><td>—</td></tr>') + '</tbody></table></div>' +
      (r.noTime ? '' : '<details><summary>Đỉnh 12 nhà</summary><div class="tblwrap"><table>' + r.cusps.map((c, i) => '<tr><td>Nhà ' + (i + 1) + '</td><td>' + esc(fmtLon(c)) + '</td></tr>').join('') + '</table></div></details>') + '<p class="sm">Làm tròn tới phút cung. Biên 0°/360° và biên nhà được xử lý theo từng đỉnh nhà.</p></div></div>' +
      '<h2>Luận giải mẫu ' + TEST + '</h2>' + UI.note('Nội dung dưới đây là <b>mẫu</b>, chưa có nguồn và chưa có xác nhận chuyên môn. Đây là một lăng kính để tự suy ngẫm, không phải dự báo hay kết luận về bạn.', 'warn') + ins.map(insightCard).join('') +
      (!r.noTime && r.ascNearSignEdge ? UI.note('Điểm Mọc (ASC) nằm sát ranh giới cung (dưới 0,5°). Chênh vài phút giờ sinh có thể đổi cung Mọc và số nhà. Hãy kiểm lại giờ sinh.', 'warn') : '') +
      (syn ? '<article class="card"><div class="row between"><h3>Hai yếu tố cùng xét: ' + esc(syn.rel) + '</h3>' + TEST + '</div><p>' + esc(syn.text) + '</p></article>' : '') + '</section>';
  }
  function form() {
    const f = UI.cf.f, k = UI.cf.kind, e = UI.errs || {};
    if (!k) return '<div class="card"><h2>Bạn muốn xem gì?</h2><div class="row"><button class="btn" data-act="cf-kind" data-k="astro">Lá số chiêm tinh</button><button class="btn sec" data-act="cf-kind" data-k="num">Chỉ thần số học</button></div><p class="sm" style="margin-top:10px">Thần số học chỉ cần ngày sinh (và họ tên nếu muốn chỉ số theo tên). Không hỏi giờ, nơi sinh hay giới tính.</p></div>';
    const cities = '<option value="">— Chọn nơi sinh —</option>' + A.CITIES.map(c => '<option value="' + c.id + '"' + (f.city === c.id ? ' selected' : '') + '>' + c.name + '</option>').join('') + '<option value="manual"' + (f.city === 'manual' ? ' selected' : '') + '>Nhập tay tọa độ</option>';
    let h = '<div class="card cform" id="cform"><div class="row between"><h2>' + (k === 'astro' ? 'Dữ liệu sinh' : 'Thần số học') + '</h2><button class="link" data-act="cf-kind" data-k="">Đổi loại</button></div>' + UI.note('Ngày giờ sinh bạn nhập <b>không được lưu</b> và không được đính vào ghi chú, bài đăng hay yêu cầu.', 'priv') +
      UI.field('cf-date', 'Ngày sinh (ngày/tháng/năm)', f.date, { ph: '14/03/1990', mode: 'numeric', hint: k === 'astro' ? 'Bản thử hỗ trợ sinh ở Việt Nam từ năm 1976.' : 'Bản thử hỗ trợ sinh từ năm 1900.' }) + '<div class="sm" id="date-echo" aria-live="polite"></div>';
    if (k === 'astro') {
      h += '<label><input type="checkbox" id="cf-notime"' + (f.noTime ? ' checked' : '') + '> Tôi không biết giờ sinh</label>' +
        '<div id="time-box"' + (f.noTime ? ' hidden' : '') + '>' + UI.field('cf-time', 'Giờ sinh (24 giờ, HH:MM)', f.time, { ph: '06:30', mode: 'numeric', hint: 'Giờ địa phương. 6 giờ chiều nhập là 18:00.' }) + '<div class="sm" id="utc-echo" aria-live="polite"></div></div>' +
        '<div class="' + (e['cf-city'] || e['cf-lat'] || e['cf-lon'] ? 'field-err' : '') + '"><label for="cf-city">Nơi sinh</label><select id="cf-city">' + cities + '</select>' + (e['cf-city'] ? '<div class="err-t" role="alert">' + esc(e['cf-city']) + '</div>' : '') + '</div>' +
        '<div id="manual-box"' + (f.city === 'manual' ? '' : ' hidden') + '>' + UI.field('cf-lat', 'Vĩ độ (Bắc +)', f.lat, { ph: '21.03', mode: 'decimal' }) + UI.field('cf-lon', 'Kinh độ (Đông +)', f.lon, { ph: '105.85', mode: 'decimal' }) + '</div>' +
        '<small>Tọa độ thành phố là gần đúng (trung tâm). Bạn có thể nhập tay.</small>' +
        '<fieldset class="' + (e['cf-method'] ? 'field-err' : '') + '" id="method-box"' + (f.noTime ? ' hidden' : '') + ' style="border:0;padding:0;margin-top:12px"><legend><b>Chọn cách chia nhà</b> ' + TEST + '</legend><p class="sm">CAT không chọn sẵn. Hai cách cho cùng vị trí hành tinh trong cung nhưng có thể khác số nhà.</p>' +
        [['WS', 'Cung nguyên (Whole Sign)', 'Mỗi nhà là trọn một cung; nhà 1 là cả cung có điểm Mọc.'], ['EQ', 'Nhà bằng nhau (Equal)', 'Mỗi nhà rộng 30°, tính từ đúng độ của điểm Mọc.']].map(m => '<label class="slot"><input type="radio" name="cf-method" value="' + m[0] + '"' + (f.method === m[0] ? ' checked' : '') + '><b>' + m[1] + '</b> ' + TEST + '<br><span class="sm">' + m[2] + '</span></label>').join('') + (e['cf-method'] ? '<div class="err-t" role="alert" id="cf-method-e">' + esc(e['cf-method']) + '</div>' : '') + '</fieldset>';
    } else h += UI.field('cf-name', 'Họ tên khai sinh (tùy chọn, chỉ cho chỉ số theo tên)', f.name, { hint: 'Bỏ trống nếu chỉ muốn đường đời.' });
    return h + '<div class="err-t" id="cf-summary" role="alert">' + (Object.keys(e).length ? 'Có ' + Object.keys(e).length + ' chỗ cần sửa, xem các ô được đánh dấu phía trên.' : '') + '</div><button class="btn acc" data-act="cf-calc" id="cf-calc">' + (k === 'astro' ? 'Tính lá số' : 'Tính thần số học') + '</button></div>';
  }
  UI.route('la-so', ALL, () => {
    UI.cf.fit = UI.cf.fit || {}; const st = UI.cf.stale ? UI.note('Bạn đã đổi dữ liệu nhập. Kết quả cũ không còn hiệu lực. Bấm tính lại để xem kết quả mới.', 'warn') : '';
    return '<h1 id="h1" tabindex="-1">Lá số và thần số học</h1><p>Tính ngay trên máy bạn, không gửi dữ liệu đi đâu.</p><div class="' + (UI.cf.res ? 'split' : '') + '"><div>' + form() + '</div><div id="resultbox">' + st + resultHtml() + '</div></div>';
  });
  const readForm = () => { const f = UI.cf.f; const g = id => { const el = document.getElementById(id); return el ? (el.type === 'checkbox' ? el.checked : el.value) : undefined; };
    f.date = g('cf-date') ?? f.date; f.time = g('cf-time') ?? f.time; f.noTime = g('cf-notime') ?? f.noTime; f.city = g('cf-city') ?? f.city; f.lat = g('cf-lat') ?? f.lat; f.lon = g('cf-lon') ?? f.lon; f.name = g('cf-name') ?? f.name;
    const m = document.querySelector('input[name=cf-method]:checked'); f.method = m ? m.value : (document.getElementById('method-box') ? '' : f.method); };
  UI.acts['cf-kind'] = d => { UI.cf.kind = d.k || null; UI.cf.res = null; UI.cf.stale = false; UI.render(true); };
  UI.acts['cf-calc'] = () => {
    readForm(); const f = UI.cf.f, now = new Date(C.now()); UI.errs = {}; UI.cf.stale = false;
    const v = UI.cf.kind === 'astro' ? A.validateAstro({ date: f.date, time: f.time, noTime: f.noTime, city: f.city, lat: f.lat, lon: f.lon, method: f.method }, now) : A.validateNumerology({ date: f.date, name: f.name }, now);
    if (!v.ok) { v.errors.forEach(e => { const id = { date: 'cf-date', time: 'cf-time', place: 'cf-city', lat: 'cf-lat', lon: 'cf-lon', method: 'cf-method', name: 'cf-name' }[e.field] || 'cf-date'; UI.errs[id] = UI.errs[id] || e.msg; }); UI.cf.res = null; UI.focus = Object.keys(UI.errs)[0] === 'cf-method' ? 'method-box' : Object.keys(UI.errs)[0]; UI.render(true); return; }
    const d = v.value.date;
    if (UI.cf.kind === 'num') { UI.cf.res = { kind: 'num', num: A.numerologyDate(d), expr: v.value.name || null }; }
    else { let chart; try { chart = A.chart(v.value); } catch (e) { UI.errs['cf-date'] = 'Không tính được: ' + e.message + '. Thử lại hoặc đổi dữ liệu.'; UI.render(true); return; }
      const echo = 'Bạn nhập: ngày ' + d.d + ' ' + MONTHS[d.m] + ' năm ' + d.y + (v.value.noTime ? ' · không biết giờ sinh' : ' · ' + String(v.value.time.hh).padStart(2, '0') + ':' + String(v.value.time.mm).padStart(2, '0') + ' giờ địa phương · ' + v.value.utc.toISOString().slice(0, 16).replace('T', ' ') + ' UTC') + ' · nơi sinh ' + v.value.place.name + (v.value.noTime ? '' : ' · ' + (v.value.method === 'WS' ? 'Cung nguyên' : 'Nhà bằng nhau'));
      UI.cf.res = { kind: 'astro', chart, echo, method: v.value.method }; }
    UI.cf.fit = {}; UI.focus = 'result'; UI.focusStart = true; UI.render(true);
  };
  // phản hồi tức thì khi nhập: xác nhận dạng chữ của ngày, giờ UTC; đổi đầu vào làm kết quả cũ mất hiệu lực
  UI.after = function () {
    const form = document.getElementById('cform'); if (!form) return;
    const upd = () => { readForm(); const f = UI.cf.f, de = document.getElementById('date-echo'), ue = document.getElementById('utc-echo'), pd = A.parseDate(f.date, new Date(C.now()));
      if (de) de.textContent = f.date.trim() ? (pd.ok ? 'Bạn nhập: ngày ' + pd.d + ', ' + MONTHS[pd.m] + ', năm ' + pd.y + '.' : '') : '';
      if (ue) { const pt = A.parseTime(f.time); ue.textContent = pd.ok && pt.ok && !f.noTime ? 'Giờ 24 giờ ' + String(pt.hh).padStart(2, '0') + ':' + String(pt.mm).padStart(2, '0') + ' (UTC+7) = ' + A.toUTC(pd, pt.hh, pt.mm).toISOString().slice(0, 16).replace('T', ' ') + ' UTC.' : ''; } };
    form.addEventListener('input', ev => { upd(); if (UI.cf.res) { UI.cf.res = null; UI.cf.stale = true; const rb = document.getElementById('resultbox'); if (rb) rb.innerHTML = UI.note('Bạn đã đổi dữ liệu nhập. Kết quả cũ không còn hiệu lực. Bấm tính lại để xem kết quả mới.', 'warn'); } });
    form.addEventListener('change', ev => { const t = ev.target; if (t.id === 'cf-notime') { document.getElementById('time-box').hidden = t.checked; const mb = document.getElementById('method-box'); if (mb) mb.hidden = t.checked; } if (t.id === 'cf-city') document.getElementById('manual-box').hidden = t.value !== 'manual'; });
    upd();
  };
  document.addEventListener('input', e => { const t = e.target; if (t.dataset && t.dataset.ex) { UI.cf.fit = UI.cf.fit || {}; UI.cf.fit[t.dataset.ex] = UI.cf.fit[t.dataset.ex] || {}; UI.cf.fit[t.dataset.ex].example = t.value; } });
  UI.acts['chart-fit'] = d => { UI.cf.fit[d.k] = UI.cf.fit[d.k] || {}; UI.cf.fit[d.k].fit = d.v; UI.cf.fit[d.k].example = (document.getElementById('ex-' + d.k) || {}).value || UI.cf.fit[d.k].example; UI.render(true); };
  const saveChartIfNeeded = () => {
    const u = C.user(), x = UI.cf.res; if (!u) return null;
    const sig = x.kind === 'astro' ? JSON.stringify([x.method, x.chart.planets.map(p => Math.round(p.lon * 100))]) : JSON.stringify(x.num);
    if (UI.cf.savedSig === sig && UI.cf.savedId && S().charts.some(c => c.id === UI.cf.savedId)) return S().charts.find(c => c.id === UI.cf.savedId);
    const parent = UI.cf.savedId && S().charts.find(c => c.id === UI.cf.savedId && c.owner === u.id && c.label.startsWith(x.kind === 'astro' ? 'Chiêm' : 'Thần')), reason = parent ? (parent.method !== (x.method || null) ? 'doi_phuong_phap' : 'sua_dau_vao') : 'lan_dau';
    const summary = x.kind === 'astro' ? (x.chart.noTime ? ['Mặt Trời: ' + A.fmtDeg(x.chart.sun)] : ['Mặt Trời: ' + A.fmtDeg(x.chart.planets[0].lon), 'Mặt Trăng: ' + A.fmtDeg(x.chart.planets[1].lon), 'ASC: ' + A.fmtDeg(x.chart.asc)]) : ['Đường đời A: ' + x.num.methodA.life, 'Đường đời B: ' + x.num.methodB.life].concat(x.expr ? ['Biểu đạt: ' + x.expr.value] : []);
    const ch = C.saveChart(u.id, { label: x.kind === 'astro' ? 'Chiêm tinh · ' + (x.method === 'WS' ? 'Cung nguyên' : x.method === 'EQ' ? 'Nhà bằng nhau' : 'không giờ sinh') : 'Thần số học', method: x.method || null, summary, reason, parent: parent ? parent.id : null });
    UI.cf.savedId = ch.id; UI.cf.savedSig = sig; return ch;
  };
  UI.acts['chart-save'] = d => {
    const u = C.user(); const x = UI.cf.res; if (!x) return;
    if (!u) { UI.go(UI.loginHref('#/la-so')); UI.toast('Đăng nhập (giả) để lưu. Kết quả đang xem sẽ mất nếu tải lại vì ngày giờ sinh không được lưu.'); return; }
    const ins = x.insights.find(i => i.key === d.k), f = UI.cf.fit[d.k] || {}, ex = (document.getElementById('ex-' + d.k) || {}).value || f.example || '';
    const ch = saveChartIfNeeded();
    const res = C.saveNote(u.id, { kind: 'chart', title: ins.title, topic: 'Lá số', refs: [{ t: 'chart', id: ch.id, ver: ch.ver, key: d.k }], insight: ins, fit: f.fit || null, example: ex, own: '' });
    UI.toast(res.dup ? 'Ý này của phiên bản lá số này đã có trong ghi chú.' : 'Đã lưu ý này. Ghi chú không chứa họ tên, ngày giờ sinh hay tọa độ.'); if (res.dup) return; UI.go('#/ho-so/ghi-chu/' + res.id);
  };
  UI.acts['chart-ask'] = d => {
    const u = C.user(), x = UI.cf.res; if (!u) { UI.go(UI.loginHref('#/la-so')); return; }
    const ins = x.insights.find(i => i.key === d.k), ch = saveChartIfNeeded();
    const s = C.newAI(u.id, 'Hỏi từ ý: ' + ins.title, [{ ref: { t: 'chart', id: ch.id, ver: ch.ver, key: d.k }, label: 'Ý đã chọn từ lá số: ' + ins.title, text: ins.claim, full: ins.claim, sel: [0], kind: 'insight' }]);
    UI.go('#/hoi-ai/' + s.id);
  };
  UI.acts['note-fit'] = d => { const n = S().notes.find(x => x.id === d.id); n.fit = d.v; n.example = (document.getElementById('note-ex') || {}).value ?? n.example; C.save(); UI.render(true); };
  UI.acts['note-ex'] = d => { const n = S().notes.find(x => x.id === d.id); n.example = UI.v('note-ex'); C.save(); UI.toast('Đã lưu ví dụ.'); };
})(self);
