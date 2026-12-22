/* CAT Studio · tính lá số và thần số học cục bộ (không gọi dịch vụ). Dữ liệu giả khi thử.
   Phụ thuộc: Astronomy Engine (MIT, kèm trong astronomy.js). Mọi kết quả là THỬ NGHIỆM, chưa có xác nhận chuyên môn. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./astronomy.js'));
  else root.CATAstro = factory(root.Astronomy);
})(typeof self !== 'undefined' ? self : this, function (Astronomy) {
  'use strict';
  const rad = Math.PI / 180;
  const norm = x => ((x % 360) + 360) % 360;
  const SIGNS = ['Bạch Dương', 'Kim Ngưu', 'Song Tử', 'Cự Giải', 'Sư Tử', 'Xử Nữ', 'Thiên Bình', 'Bọ Cạp', 'Nhân Mã', 'Ma Kết', 'Bảo Bình', 'Song Ngư'];
  const ELEMENT = ['Lửa', 'Đất', 'Khí', 'Nước'];       // chỉ số cung % 4
  const MODALITY = ['Khởi xướng', 'Cố định', 'Linh hoạt']; // chỉ số cung % 3
  const BODIES = [['Sun', 'Mặt Trời'], ['Moon', 'Mặt Trăng'], ['Mercury', 'Sao Thủy'], ['Venus', 'Sao Kim'], ['Mars', 'Sao Hỏa'],
    ['Jupiter', 'Sao Mộc'], ['Saturn', 'Sao Thổ'], ['Uranus', 'Thiên Vương'], ['Neptune', 'Hải Vương'], ['Pluto', 'Diêm Vương']];
  const CITIES = [
    { id: 'hn', name: 'Hà Nội', lat: 21.03, lon: 105.85 }, { id: 'hcm', name: 'TP. Hồ Chí Minh', lat: 10.78, lon: 106.70 },
    { id: 'dn', name: 'Đà Nẵng', lat: 16.05, lon: 108.22 }, { id: 'hue', name: 'Huế', lat: 16.46, lon: 107.59 },
    { id: 'ct', name: 'Cần Thơ', lat: 10.03, lon: 105.78 }, { id: 'hp', name: 'Hải Phòng', lat: 20.84, lon: 106.69 }];
  const SUPPORT = { minYear: 1976, tz: 7, lat: [8, 24], lon: [102, 110] };

  const signOf = lon => Math.floor(norm(lon) / 30);
  const degIn = lon => norm(lon) % 30;
  const fmtDeg = lon => { const d = degIn(lon), w = Math.floor(d), m = Math.floor((d - w) * 60); return w + '°' + String(m).padStart(2, '0') + '′ ' + SIGNS[signOf(lon)]; };

  function daysInMonth(y, m) { return new Date(Date.UTC(y, m, 0)).getUTCDate(); }

  /** Ngày dạng chữ dd/mm/yyyy. Trả {ok, y,m,d} hoặc {ok:false, field:'date', msg}. */
  function parseDate(text, now) {
    const t = String(text || '').trim();
    if (!t) return { ok: false, field: 'date', msg: 'Nhập ngày sinh theo dạng ngày/tháng/năm, ví dụ 14/03/1990.' };
    const m = /^(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4})$/.exec(t);
    if (!m) return { ok: false, field: 'date', msg: 'Ngày sinh cần theo dạng ngày/tháng/năm, ví dụ 14/03/1990.' };
    const d = +m[1], mo = +m[2], y = +m[3];
    if (mo < 1 || mo > 12) return { ok: false, field: 'date', msg: 'Tháng phải từ 1 đến 12. Bạn đang nhập ngày trước, tháng sau.' };
    if (d < 1 || d > daysInMonth(y, mo)) return { ok: false, field: 'date', msg: 'Tháng ' + mo + '/' + y + ' không có ngày ' + d + '.' + (mo === 2 && d === 29 ? ' ' + y + ' không phải năm nhuận.' : '') };
    const nowD = new Date((now || new Date()).getTime() + 7 * 3600000);
    if (Date.UTC(y, mo - 1, d) > Date.UTC(nowD.getUTCFullYear(), nowD.getUTCMonth(), nowD.getUTCDate())) return { ok: false, field: 'date', msg: 'Ngày sinh nằm trong tương lai.' };
    return { ok: true, y, m: mo, d };
  }
  /** Giờ 24 giờ HH:MM. Từ chối AM/PM. */
  function parseTime(text) {
    const t = String(text || '').trim();
    if (!t) return { ok: false, field: 'time', msg: 'Nhập giờ sinh theo 24 giờ (ví dụ 06:30), hoặc chọn “Tôi không biết giờ sinh”.' };
    if (/[ap]\.?m\.?/i.test(t) || /sáng|chiều|tối|đêm/i.test(t)) return { ok: false, field: 'time', msg: 'CAT dùng giờ 24 giờ. Ví dụ 6 giờ chiều nhập là 18:00.' };
    const m = /^(\d{1,2})[:h.](\d{2})$/.exec(t);
    if (!m || +m[1] > 23 || +m[2] > 59) return { ok: false, field: 'time', msg: 'Giờ sinh cần theo dạng 24 giờ HH:MM, từ 00:00 đến 23:59.' };
    return { ok: true, hh: +m[1], mm: +m[2] };
  }
  function parsePlace(cityId, latText, lonText) {
    if (!cityId) return { ok: false, field: 'place', msg: 'Chọn nơi sinh trong danh sách hoặc nhập tay tọa độ.' };
    if (cityId !== 'manual') {
      const c = CITIES.find(x => x.id === cityId);
      if (!c) return { ok: false, field: 'place', msg: 'Chọn nơi sinh trong danh sách hoặc nhập tay.' };
      return { ok: true, lat: c.lat, lon: c.lon, name: c.name, approx: true };
    }
    const lat = Number(String(latText).replace(',', '.')), lon = Number(String(lonText).replace(',', '.'));
    if (String(latText).trim() === '' || String(lonText).trim() === '' || !isFinite(lat) || !isFinite(lon)) return { ok: false, field: 'lat', msg: 'Nhập vĩ độ và kinh độ bằng số thập phân, ví dụ 21.03 và 105.85.' };
    if (lat < -90 || lat > 90) return { ok: false, field: 'lat', msg: 'Vĩ độ phải từ −90 đến 90.' };
    if (lon < -180 || lon > 180) return { ok: false, field: 'lon', msg: 'Kinh độ phải từ −180 đến 180.' };
    if (lat < SUPPORT.lat[0] || lat > SUPPORT.lat[1] || lon < SUPPORT.lon[0] || lon > SUPPORT.lon[1]) return { ok: false, field: 'lat', msg: 'Tọa độ này nằm ngoài Việt Nam. Bản thử chỉ hỗ trợ nơi sinh ở Việt Nam (UTC+7), chưa hỗ trợ múi giờ quốc tế.' };
    return { ok: true, lat, lon, name: 'Nhập tay', approx: false };
  }
  /** Kiểm toàn bộ đầu vào chiêm tinh. Trả {ok, errors:[{field,msg}], value}. */
  function validateAstro(f, now) {
    const errors = [], v = {};
    const d = parseDate(f.date, now); if (!d.ok) errors.push(d); else {
      v.date = d;
      if (d.y < SUPPORT.minYear) errors.push({ field: 'date', msg: 'Bản thử chỉ hỗ trợ sinh từ năm ' + SUPPORT.minYear + ' ở Việt Nam. Trước đó múi giờ và giờ địa phương khác nhau theo thời kỳ, CAT chưa tính.' });
    }
    if (!f.noTime) { const t = parseTime(f.time); if (!t.ok) errors.push(t); else v.time = t; }
    const p = parsePlace(f.city, f.lat, f.lon); if (!p.ok) errors.push(p); else v.place = p;
    if (!f.noTime && !f.method) errors.push({ field: 'method', msg: 'Chọn một cách chia nhà. CAT không chọn sẵn.' });
    if (!f.noTime && f.method && !['WS', 'EQ'].includes(f.method)) errors.push({ field: 'method', msg: 'Cách chia nhà này chưa được hỗ trợ.' });
    v.method = f.noTime ? null : f.method; v.noTime = !!f.noTime;
    if (v.date && v.time && !errors.length) {
      const utc = toUTC(v.date, v.time.hh, v.time.mm); v.utc = utc;
      if (utc.getTime() > (now || new Date()).getTime()) errors.push({ field: 'date', msg: 'Thời điểm sinh nằm trong tương lai.' });
    }
    return { ok: errors.length === 0, errors, value: v };
  }
  function toUTC(d, hh, mm) { return new Date(Date.UTC(d.y, d.m - 1, d.d, hh - SUPPORT.tz, mm)); }

  function lonOf(body, date) { return norm(Astronomy.Ecliptic(Astronomy.GeoVector(body, date, true)).elon); }
  function angles(date, lat, lon) {
    const t = Astronomy.MakeTime(date);
    const theta = (Astronomy.SiderealTime(t) * 15 + lon) * rad, e = Astronomy.e_tilt(t).tobl * rad;
    const asc = norm(Math.atan2(Math.cos(theta), -Math.sin(theta) * Math.cos(e) - Math.tan(lat * rad) * Math.sin(e)) / rad);
    let mc = norm(Math.atan2(Math.sin(theta), Math.cos(theta) * Math.cos(e)) / rad);
    return { asc, mc };
  }
  /** Tính lá số. noTime: chỉ Mặt Trời; Mặt Trăng trả khoảng có thể. */
  function chart(v) {
    if (v.noTime) {
      const noon = new Date(Date.UTC(v.date.y, v.date.m - 1, v.date.d, 12 - SUPPORT.tz, 0));
      const start = new Date(Date.UTC(v.date.y, v.date.m - 1, v.date.d, -SUPPORT.tz, 0));
      const moonSigns = new Set(); let moonLons = [];
      for (let i = 0; i < 96; i++) { const l = lonOf('Moon', new Date(start.getTime() + i * 15 * 60000)); moonLons.push(l); moonSigns.add(signOf(l)); }
      const planets = BODIES.filter(b => b[0] !== 'Moon').map(b => ({ key: b[0], name: b[1], lon: lonOf(b[0], noon) }));
      const sun = lonOf('Sun', noon);
      const sunSigns = new Set([signOf(lonOf('Sun', start)), signOf(lonOf('Sun', new Date(start.getTime() + 86399000)))]);
      return { noTime: true, utc: null, planets: planets.map(p => ({ ...p, sign: signOf(p.lon), deg: degIn(p.lon), house: null })), sun, sunSigns: [...sunSigns],
        moonSigns: [...moonSigns].sort((a, b) => a - b), note: 'Thiếu giờ sinh nên CAT không tính ASC, MC và nhà. Mặt Trăng đổi cung trong ngày được liệt kê theo mẫu mỗi 15 phút, mẫu này không bảo đảm bắt hết mọi thời điểm đổi cung.' };
    }
    const date = v.utc || toUTC(v.date, v.time.hh, v.time.mm);
    const { asc, mc } = angles(date, v.place.lat, v.place.lon);
    const first = v.method === 'WS' ? 30 * Math.floor(asc / 30) : asc;
    const cusps = Array.from({ length: 12 }, (_, i) => norm(first + 30 * i));
    const planets = BODIES.map(b => { const l = lonOf(b[0], date); return { key: b[0], name: b[1], lon: l, sign: signOf(l), deg: degIn(l), house: Math.floor(norm(l - first) / 30) + 1, nearCusp: nearCusp(l, cusps) }; });
    return { noTime: false, utc: date, asc, mc, method: v.method, first, cusps, planets, ascNearSignEdge: Math.min(degIn(asc), 30 - degIn(asc)) < 0.5 };
  }
  function nearCusp(l, cusps) { return cusps.some(c => Math.abs(norm(l - c + 180) - 180) < 1); }

  /* ---------- thần số học ---------- */
  const reduce = n => { while (n > 9 && ![11, 22, 33].includes(n)) n = [...String(n)].reduce((s, c) => s + +c, 0); return n; };
  const digitsSum = n => [...String(n)].reduce((s, c) => s + +c, 0);
  function numerologyDate(d) {
    const parts = [d.d, d.m, d.y].map(reduce), sum = parts.reduce((a, b) => a + b, 0);
    const all = digitsSum(d.d) + digitsSum(d.m) + digitsSum(d.y);
    return { methodA: { parts, sum, life: reduce(sum), label: 'Rút gọn từng phần (ngày, tháng, năm) rồi cộng' }, methodB: { all, life: reduce(all), label: 'Cộng mọi chữ số của ngày sinh rồi rút gọn' } };
  }
  function normName(name) {
    const clean = String(name || '').trim().toUpperCase().replace(/Đ/g, 'D').normalize('NFD').replace(/\p{M}/gu, '');
    const letters = clean.replace(/[\s'’\-]/g, '');
    if (!letters) return { ok: false, msg: 'Nhập họ tên khai sinh để tính chỉ số theo tên.' };
    if (!/^[A-Z]+$/.test(letters)) return { ok: false, msg: 'Họ tên chỉ nên có chữ cái, khoảng trắng, dấu nháy hoặc gạch nối.' };
    return { ok: true, clean, letters };
  }
  function expression(name) {
    const n = normName(name); if (!n.ok) return n;
    const steps = [...n.letters].map(c => ({ c, v: (c.charCodeAt(0) - 65) % 9 + 1 }));
    const total = steps.reduce((s, x) => s + x.v, 0);
    return { ok: true, clean: n.clean, steps, total, value: reduce(total) };
  }
  function validateNumerology(f, now) {
    const errors = [], v = {};
    const d = parseDate(f.date, now); if (!d.ok) errors.push(d); else if (d.y < 1900) errors.push({ field: 'date', msg: 'Bản thử chỉ hỗ trợ sinh từ năm 1900.' }); else v.date = d;
    if (String(f.name || '').trim()) { const e = expression(f.name); if (!e.ok) errors.push({ field: 'name', msg: e.msg }); else v.name = e; }
    return { ok: !errors.length, errors, value: v };
  }
  return { SIGNS, ELEMENT, MODALITY, BODIES, CITIES, SUPPORT, norm, signOf, degIn, fmtDeg, parseDate, parseTime, parsePlace, validateAstro, validateNumerology, chart, angles, lonOf, toUTC, reduce, numerologyDate, expression, normName };
});
