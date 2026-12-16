#!/usr/bin/env node
/**
 * Ensures npm scripts run on a supported Node version.
 *
 * Astro 7 requires Node >= 22.23.4. If the current shell is on an older
 * nvm-managed version, this guard re-runs the requested npm script with the
 * correct Node binary instead of failing with Astro's version error.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { delimiter, join } from 'node:path';
import { spawn } from 'node:child_process';

const script = process.argv[2];
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const required = (pkg.engines?.node || '>=22.23.4').replace(/^[^\d]*/, '');
const current = process.versions.node;

function parse(version) {
  return version.replace(/^v/, '').split('.').map((part) => Number.parseInt(part, 10) || 0);
}

function gte(version, minimum) {
  const a = parse(version);
  const b = parse(minimum);
  for (let i = 0; i < 3; i++) {
    if (a[i] > b[i]) return true;
    if (a[i] < b[i]) return false;
  }
  return true;
}

if (gte(current, required)) process.exit(0);

if (process.env.SAMANA_NODE_GUARD === '1') {
  console.error(
    `\nThis project requires Node >= ${required}, but the re-run is still using v${current}.\n` +
      'Install the required version and try again:\n\n' +
      `  nvm install ${required}\n  nvm use ${required}\n`,
  );
  process.exit(1);
}

const nvmDir = process.env.NVM_DIR || join(homedir(), '.nvm');
const versionsDir = join(nvmDir, 'versions', 'node');

function findNode() {
  const exact = join(versionsDir, `v${required}`, 'bin');
  if (existsSync(join(exact, 'node'))) return exact;

  if (!existsSync(versionsDir)) return null;

  const candidates = readdirSync(versionsDir)
    .filter((name) => /^v\d+\.\d+\.\d+$/.test(name))
    .filter((name) => gte(name.slice(1), required))
    .sort((a, b) => {
      const pa = parse(a);
      const pb = parse(b);
      for (let i = 0; i < 3; i++) {
        if (pa[i] !== pb[i]) return pb[i] - pa[i];
      }
      return 0;
    });

  for (const name of candidates) {
    const bin = join(versionsDir, name, 'bin');
    if (existsSync(join(bin, 'node'))) return bin;
  }

  return null;
}

const bin = findNode();

if (!bin) {
  console.error(
    `\nThis project requires Node >= ${required}, but you are running v${current}.\n` +
      'No compatible nvm installation was found. Install it with:\n\n' +
      `  nvm install ${required}\n  nvm use ${required}\n`,
  );
  process.exit(1);
}

if (!script) {
  console.error(`Re-run with a script name, for example: node scripts/ensure-node.mjs build`);
  process.exit(1);
}

console.log(
  `[ensure-node] Node v${current} is below the required >= ${required}. ` +
    `Re-running "${script}" with ${bin}...`,
);

const child = spawn(process.platform === 'win32' ? 'npm.cmd' : 'npm', ['run', script], {
  stdio: 'inherit',
  env: {
    ...process.env,
    PATH: `${bin}${delimiter}${process.env.PATH ?? ''}`,
    SAMANA_NODE_GUARD: '1',
  },
});

child.on('exit', (code, signal) => {
  if (signal) process.kill(process.pid, signal);
  process.exit(code ?? 1);
});
