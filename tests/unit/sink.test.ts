import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { DurableEventSink } from '@/fakes/durable-event-sink';
const mk = () => new DurableEventSink(path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'sink-')), 'e.jsonl'), 'k', 'k1');
describe('DurableEventSink (giả, D-05)', () => {
  it('chuỗi băm hợp lệ và ghi lũy đẳng theo eventId', () => {
    const s = mk(); s.append({ eventId: 'a', type: 'delete', targetRef: 'post:1' }); s.append({ eventId: 'b', type: 'narrow_scope', targetRef: 'post:2', params: { to: 'members' } });
    s.append({ eventId: 'a', type: 'delete', targetRef: 'post:1' });
    expect(s.lastSeq()).toBe(2); expect(s.verify()).toBeNull();
  });
  it('phát hiện sửa băm và cắt đuôi so với mốc độc lập', () => {
    const s = mk(); s.append({ eventId: 'a', type: 'delete', targetRef: 'post:1' }); s.append({ eventId: 'b', type: 'delete', targetRef: 'post:2' });
    expect(s.verify(3)).toMatch(/ngắn hơn/);
    const f = (s as unknown as { file: string }).file; fs.writeFileSync(f, fs.readFileSync(f, 'utf8').replace('post:1', 'post:9'));
    expect(s.verify()).toMatch(/băm sai/);
  });
});
