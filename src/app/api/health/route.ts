import { startupChecks } from '@/shared/startup';
export const dynamic = 'force-dynamic';
export async function GET() {
  const r = await startupChecks();
  return Response.json({ ok: r.config && r.db && r.sink, ...r }, { status: r.config && r.db && r.sink ? 200 : 503 });
}
