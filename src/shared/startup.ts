import fs from 'node:fs';
import path from 'node:path';
import { loadConfig } from './config';
import { pingDb } from './db';
export type StartupReport = { config: boolean; db: boolean; sink: boolean; errors: string[] };
export async function startupChecks(): Promise<StartupReport> {
  const r: StartupReport = { config: false, db: false, sink: false, errors: [] };
  try { const c = loadConfig(); r.config = true;
    try { r.db = await pingDb(c.databaseUrl); } catch (e) { r.errors.push('db: ' + (e as Error).message); }
    try { fs.mkdirSync(path.dirname(c.sinkFile), { recursive: true }); fs.accessSync(path.dirname(c.sinkFile), fs.constants.W_OK); r.sink = true; } catch (e) { r.errors.push('sink: ' + (e as Error).message); }
  } catch (e) { r.errors.push('config: ' + (e as Error).message); }
  return r;
}
