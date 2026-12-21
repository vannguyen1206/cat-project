import { it, expect } from 'vitest';
import { pingDb } from '@/shared/db';
import { startupChecks } from '@/shared/startup';
it('PostgreSQL cục bộ trả lời', async () => { expect(await pingDb(process.env.DATABASE_URL!)).toBe(true); });
it('kiểm tra khởi động đạt khi cấu hình giả', async () => { const r = await startupChecks(); expect(r).toMatchObject({ config: true, db: true, sink: true }); });
it('từ chối nhà cung cấp thật trong khung', async () => {
  const old = process.env.AI_PROVIDER; process.env.AI_PROVIDER = 'anthropic';
  try { const r = await startupChecks(); expect(r.config).toBe(false); } finally { process.env.AI_PROVIDER = old; }
});
