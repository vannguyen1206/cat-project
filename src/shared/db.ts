import pg from 'pg';
export async function pingDb(url: string): Promise<boolean> {
  const c = new pg.Client({ connectionString: url, connectionTimeoutMillis: 3000 });
  try { await c.connect(); const r = await c.query('select 1 as ok'); return r.rows[0].ok === 1; } finally { await c.end().catch(() => {}); }
}
