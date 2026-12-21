// Kho sự kiện bền vững GIẢ cho khung cục bộ: tệp JSONL chỉ-thêm, chuỗi băm HMAC (D-05, data.md 8.1).
import fs from 'node:fs';
import path from 'node:path';
import { createHmac } from 'node:crypto';
export type SinkRecord = { seq: number; eventId: string; type: string; targetRef: string; params: Record<string, string>; keyId: string; prevHash: string; hash: string };
export class DurableEventSink {
  constructor(private file: string, private key: string, private keyId: string) { fs.mkdirSync(path.dirname(file), { recursive: true }); }
  private all(): SinkRecord[] { return fs.existsSync(this.file) ? fs.readFileSync(this.file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l) as SinkRecord) : []; }
  private h(r: Omit<SinkRecord, 'hash'>): string { return createHmac('sha256', this.key).update(JSON.stringify([r.seq, r.eventId, r.type, r.targetRef, r.params, r.keyId, r.prevHash])).digest('hex'); }
  /** Lũy đẳng theo eventId: ghi lại cùng sự kiện không tạo bản mới. */
  append(e: { eventId: string; type: string; targetRef: string; params?: Record<string, string> }): SinkRecord {
    const recs = this.all(); const dup = recs.find((r) => r.eventId === e.eventId); if (dup) return dup;
    const prev = recs[recs.length - 1];
    const base = { seq: (prev?.seq ?? 0) + 1, eventId: e.eventId, type: e.type, targetRef: e.targetRef, params: e.params ?? {}, keyId: this.keyId, prevHash: prev?.hash ?? 'GENESIS' };
    const rec: SinkRecord = { ...base, hash: this.h(base) };
    fs.appendFileSync(this.file, JSON.stringify(rec) + '\n'); return rec;
  }
  /** Kiểm tra chuỗi liền mạch và băm đúng; trả về lỗi đầu tiên hoặc null. */
  verify(expectedMinSeq = 0): string | null {
    const recs = this.all(); let prev = 'GENESIS';
    for (let i = 0; i < recs.length; i++) {
      const r = recs[i]; const { hash, ...base } = r;
      if (r.seq !== i + 1) return `khoảng trống tại seq ${i + 1}`;
      if (r.prevHash !== prev) return `đứt chuỗi tại seq ${r.seq}`;
      if (this.h(base) !== hash) return `băm sai tại seq ${r.seq}`;
      prev = hash;
    }
    if (recs.length < expectedMinSeq) return `nhật ký ngắn hơn mốc đã biết (${recs.length} < ${expectedMinSeq})`;
    return null;
  }
  lastSeq(): number { return this.all().length; }
}
