// Kiểm tra hướng phụ thuộc giữa mô-đun (D-01, design.md "Mô-đun và phụ thuộc").
import { it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
const ALLOWED: Record<string, string[]> = {
  policy: [], identity: ['policy'], calc: ['policy'], profile: ['identity', 'calc', 'policy'], kb: ['policy'],
  ai: ['kb', 'profile', 'policy'], community: ['identity', 'kb', 'policy'], expert: ['identity', 'policy'],
  booking: ['expert', 'identity', 'profile', 'policy'], lifecycle: Object.keys({ policy: 1, identity: 1, calc: 1, profile: 1, kb: 1, ai: 1, community: 1, expert: 1, booking: 1, notification: 1, admin: 1, ops: 1 }),
  notification: ['identity', 'policy'], admin: ['identity', 'profile', 'kb', 'ai', 'community', 'expert', 'booking', 'policy'], ops: [],
};
const root = path.resolve('src/modules');
const files = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(d, e.name)) : e.name.endsWith('.ts') ? [path.join(d, e.name)] : []));
it('đủ 13 mô-đun theo thiết kế', () => { expect(fs.readdirSync(root).sort()).toEqual(Object.keys(ALLOWED).sort()); });
it('không có cạnh nhập ngoài danh sách cho phép', () => {
  const bad: string[] = [];
  for (const mod of Object.keys(ALLOWED)) for (const f of files(path.join(root, mod))) {
    const src = fs.readFileSync(f, 'utf8');
    for (const m of src.matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)) {
      let spec = m[1];
      if (spec.startsWith('.')) spec = path.relative(path.resolve('src'), path.resolve(path.dirname(f), spec)).split(path.sep).join('/');
      else if (spec.startsWith('@/')) spec = spec.slice(2);
      const t = /^modules\/([a-z]+)/.exec(spec)?.[1];
      if (t && t !== mod && !ALLOWED[mod].includes(t)) bad.push(`${mod} -> ${t} (${path.relative(root, f)})`);
      if (/^(app|fakes)\//.test(spec)) bad.push(`${mod} -> ${spec.split('/')[0]} (mô-đun không được nhập app hoặc fakes)`);
    }
  }
  expect(bad).toEqual([]);
});
it('ai và calc không nhập nhau', () => { expect(ALLOWED.ai).not.toContain('calc'); expect(ALLOWED.calc).not.toContain('ai'); });
