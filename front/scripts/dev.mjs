import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const nextBin = require.resolve('next/dist/bin/next');

const rawArgs = process.argv.slice(2);
let port = process.env.PORT || '3000';
let hostname = process.env.HOSTNAME || '0.0.0.0';
const passThrough = [];

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];
  if (arg === '--port' || arg === '-p') {
    if (rawArgs[i + 1]) {
      port = rawArgs[i + 1];
      i += 1;
    }
    continue;
  }
  if (arg.startsWith('--port=')) {
    port = arg.slice('--port='.length);
    continue;
  }
  if (arg === '--host' || arg === '--hostname' || arg === '-H') {
    if (rawArgs[i + 1]) {
      hostname = rawArgs[i + 1];
      i += 1;
    }
    continue;
  }
  if (arg.startsWith('--host=')) {
    hostname = arg.slice('--host='.length);
    continue;
  }
  if (arg.startsWith('--hostname=')) {
    hostname = arg.slice('--hostname='.length);
    continue;
  }
  passThrough.push(arg);
}

const child = spawn(
  process.execPath,
  [nextBin, 'dev', '-p', String(port), '-H', String(hostname), ...passThrough],
  {
    stdio: 'inherit',
    env: process.env,
  }
);

for (const sig of ['SIGINT', 'SIGTERM']) {
  process.on(sig, () => {
    if (!child.killed) {
      child.kill(sig);
    }
  });
}

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
