/* CAT Studio · quy tắc đặt lịch (hàm thuần, kiểm được bằng node). Cấu hình mốc là ĐỀ XUẤT [Đ] của Review 12/13, chưa được PO duyệt. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.CATBooking = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';
  const MIN = 60000, H = 3600000, TZ = 7 * H;
  const CFG = { respondH: 24, offerH: 12, holdMin: 15, defaultPrepH: 4, capPerDay: 3, gapMin: 0, clarifyMaxH: 12, outputDueDaysDefault: 3 };
  const pad = n => String(n).padStart(2, '0');
  const vn = ms => { const d = new Date(ms + TZ); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), hh: d.getUTCHours(), mm: d.getUTCMinutes(), dow: d.getUTCDay() }; };
  const fmtTime = ms => { const v = vn(ms); return pad(v.hh) + ':' + pad(v.mm); };
  const fmtDate = ms => { const v = vn(ms); return pad(v.d) + '/' + pad(v.m) + '/' + v.y; };
  const fmt = ms => fmtTime(ms) + ' ' + fmtDate(ms) + ' (giờ Việt Nam, UTC+7)';
  const fmtShort = ms => fmtTime(ms) + ' ' + pad(vn(ms).d) + '/' + pad(vn(ms).m);
  const vnMs = (y, m, d, hh, mm) => Date.UTC(y, m - 1, d, hh, mm || 0) - TZ;
  const dayKey = ms => { const v = vn(ms); return v.y + '-' + pad(v.m) + '-' + pad(v.d); };

  /** Mốc cho từng giờ của một đề nghị. prepMin riêng từng gói. */
  function offerDeadlines(sentAt, slots, prepMin) {
    const common = sentAt + CFG.offerH * H;
    return { common, perSlot: slots.map(start => { const complete = start - prepMin * MIN, lim = Math.min(common, complete);
      return { start, complete, freeLatest: lim, holdLatest: lim - CFG.holdMin * MIN }; }) };
  }
  /** Hạn phản hồi yêu cầu: tối đa 24 giờ liên tục từ lúc gửi. */
  const respondDue = sentAt => sentAt + CFG.respondH * H;

  const overlaps = (a0, a1, b0, b1) => a0 < b1 && b0 < a1;
  /** Kiểm 8 điều kiện khi khách chốt. Trả một lý do chính (theo thứ tự), các lý do phụ và câu hiển thị an toàn. */
  function checkConfirm(c) {
    const reasons = [], now = c.now, slot = c.slot, end = slot.start + c.durationMin * MIN;
    const dl = offerDeadlines(c.offer.sentAt, [slot.start], c.prepMin).perSlot[0];
    if (c.client.locked) reasons.push('tai_khoan');
    if (!c.expert.active) reasons.push('chuyen_gia_ngung');
    if (!c.offer.current || c.offer.ver !== c.requestVer) reasons.push('de_nghi_cu');
    const latest = c.mode === 'hold' ? dl.holdLatest : dl.freeLatest;
    if (now > latest) reasons.push('het_han');
    const gap = (c.expert.gapMin || 0) * MIN;
    const busy = c.expert.bookings.concat((c.expert.holds || []).filter(h => h.end && !h.sameOffer));
    if (busy.some(b => overlaps(slot.start, end, b.start, b.end))) reasons.push('chuyen_gia_ban');
    if (c.client.bookings.some(b => overlaps(slot.start, end, b.start, b.end))) reasons.push('khach_trung_lich');
    if (gap && busy.some(b => !overlaps(slot.start, end, b.start, b.end) && overlaps(slot.start - gap, end + gap, b.start, b.end))) reasons.push('thieu_khoang_trong');
    const due = dayKey(slot.start + (c.dueDays || CFG.outputDueDaysDefault) * 24 * H);
    const used = c.expert.bookings.concat(c.expert.holds || []).filter(b => dayKey(b.start + (b.dueDays || CFG.outputDueDaysDefault) * 24 * H) === due && !b.sameOffer).reduce((s, b) => s + (b.outputs || 1), 0);
    if (used + c.outputs > (c.expert.capPerDay ?? CFG.capPerDay)) reasons.push('het_suat_tra_bai');
    const primary = reasons[0] || null;
    const hide = ['chuyen_gia_ban', 'thieu_khoang_trong', 'het_suat_tra_bai'];
    const text = { tai_khoan: 'Không thực hiện được thao tác này với tài khoản hiện tại.', chuyen_gia_ngung: 'Chuyên gia hiện chưa nhận lịch mới.', de_nghi_cu: 'Đề nghị này đã được thay bằng phiên bản mới hoặc không còn mở.',
      het_han: 'Đề nghị đã hết hạn lúc ' + fmtShort(latest) + '. Bạn có thể gửi lại yêu cầu trong cùng chủ đề.', khach_trung_lich: 'Giờ này trùng với lịch hẹn khác của bạn.' };
    return { ok: !primary, primary, secondary: reasons.slice(1), message: primary ? (hide.includes(primary) ? 'Giờ này không còn khả dụng.' : text[primary]) : null, deadline: latest };
  }

  /** Hạn bàn giao: tại hoặc trước hạn là đúng hạn. */
  function handoverState(h, now) {
    const complete = h.required.every(k => h.delivered[k] && h.delivered[k].ok);
    if (complete) { const at = Math.max(...h.required.map(k => h.delivered[k].at)); return { state: 'da_ban_giao', onTime: Math.floor(at / MIN) <= Math.floor(h.due / MIN), at }; }
    const nm = Math.floor(now / MIN), dm = Math.floor(h.due / MIN);
    if (nm < dm) return { state: 'chua_den_han' };
    if (nm === dm) return { state: 'den_han' };
    return { state: 'qua_han' };
  }
  /** Khung trống cho chuyên gia gửi đề nghị: các giờ chẵn 09:00–21:00 trong N ngày tới, bỏ giờ đã có lịch, bỏ giờ không đủ thời gian chuẩn bị. */
  function freeSlots(expertBookings, now, prepMin, days, durationMin, gapMin) {
    const out = [], start = vn(now), gap = (gapMin || 0) * MIN;
    for (let i = 0; i <= days; i++) for (let hh = 9; hh <= 21; hh++) {
      const s = vnMs(start.y, start.m, start.d + i, hh, 0), e = s + durationMin * MIN;
      if (s - prepMin * MIN <= now + 5 * MIN) continue;
      if (expertBookings.some(b => overlaps(s - gap, e + gap, b.start, b.end))) continue;
      out.push(s);
    }
    return out;
  }

  /** Năm chỉ số vận hành (F-14 ĐK 26; design 4a) tính từ danh sách yêu cầu giả. Mẫu số 0 trả null, không bao giờ 0%. */
  function metrics(ys) {
    const nearest = (a, p) => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y); return s[Math.max(0, Math.ceil(p * s.length) - 1)]; };
    const median = a => { if (!a.length) return null; const s = a.slice().sort((x, y) => x - y), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; };
    const resp = ys.filter(y => y.respondH != null).map(y => y.respondH);
    const settled = ys.filter(y => y.settled);
    const tried = ys.filter(y => y.tried), lost = tried.filter(y => y.lostReason === 'tranh_cho');
    const holds = [].concat(...ys.filter(y => !y.free).map(y => (y.holds || []).map(h => h)));
    const ended = holds.filter(h => h.state !== 'cho_doi_soat' && h.state !== 'dang_giu');
    const aband = ended.filter(h => h.state === 'het_han' || h.state === 'bo');
    return {
      cho: { median: median(resp), p90: nearest(resp, 0.9), n: resp.length, chuaPhanHoi: ys.filter(y => y.status === 'cho').length, hetHan: ys.filter(y => y.status === 'het_han').length, rut: ys.filter(y => y.status === 'rut').length },
      luot: { median: median(settled.map(y => y.exchanges)), n: settled.length, khongChot: ys.length - settled.length },
      matGio: { tu: lost.length, mau: tried.length, tyLe: tried.length ? lost.length / tried.length : null, hetHan: tried.filter(y => y.lostReason === 'het_han').length, hetTai: tried.filter(y => y.lostReason === 'het_tai').length },
      boGiu: ys.length && ys.every(y => y.free) ? 'khong_ap_dung' : { tu: aband.length, mau: ended.length, tyLe: ended.length ? aband.length / ended.length : null, choDoiSoat: holds.filter(h => h.state === 'cho_doi_soat').length },
      huyQuaTai: ys.filter(y => y.overloadCancel).length
    };
  }
  return { metrics, CFG, MIN, H, vn, vnMs, fmt, fmtTime, fmtDate, fmtShort, dayKey, offerDeadlines, respondDue, checkConfirm, handoverState, freeSlots, overlaps };
});
