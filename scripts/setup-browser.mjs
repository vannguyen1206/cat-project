// Prepares the browser used by e2e tests.
// If CHROME_PATH points to a working Chrome/Chromium, use it. Otherwise download Playwright's Chromium.
import { existsSync, accessSync, constants } from 'node:fs';
import { spawnSync } from 'node:child_process';

const p = process.env.CHROME_PATH;
if (p) {
  try {
    accessSync(p, constants.X_OK);
    const r = spawnSync(p, ['--version'], { encoding: 'utf8' });
    if (r.status === 0) {
      console.log(`[setup-browser] using CHROME_PATH: ${r.stdout.trim()} (skip download)`);
      process.exit(0);
    }
    console.error(`[setup-browser] CHROME_PATH does not run (exit ${r.status}). Falling back to download.`);
  } catch {
    console.error(`[setup-browser] CHROME_PATH not executable: ${p}. Falling back to download.`);
  }
}
const r = spawnSync('npx', ['playwright', 'install', 'chromium'], { stdio: 'inherit', shell: process.platform === 'win32' });
if (r.status !== 0) {
  console.error('[setup-browser] FAILED to install Chromium. Set CHROME_PATH to a local Chrome, or fix network access. e2e tests need a browser.');
  process.exit(1);
}
