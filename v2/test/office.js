'use strict';
// A helper for API checks: starts a real box office on a free port, with its own SQLite file.
//   const office = await startOffice(t);       stops by itself when the test ends
//   await office.buy('dana', { kind: 'vip' })  -> { status, body }
//   await office.get('/stats')                 -> { status, body }
//   await office.restart()                     same file, new process
const { spawn } = require('node:child_process');
const fs = require('node:fs');
const net = require('node:net');
const os = require('node:os');
const path = require('node:path');

const SERVER = path.join(__dirname, '..', 'server.js');

function freePort() {
  return new Promise((resolve, reject) => {
    const s = net.createServer();
    s.listen(0, '127.0.0.1', () => { const { port } = s.address(); s.close(() => resolve(port)); });
    s.on('error', reject);
  });
}

async function startOffice(t, env = {}) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'office-'));
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  let child = null;

  async function start() {
    child = spawn(process.execPath, [SERVER], {
      env: { ...process.env, HOST: '127.0.0.1', PORT: String(port), STORE: 'sqlite', DB_FILE: path.join(dir, 'tickets.db'),
        WARMUP_MS: '0', QR_MS: '0', OFFICE_ID: process.env.OFFICE_ID || 'T-0000', ...env },
      stdio: ['ignore', 'ignore', 'inherit'],
    });
    for (let i = 0; i < 100; i++) {
      try { if ((await fetch(`${base}/ready`)).ok) return; } catch { /* not listening yet */ }
      await new Promise((r) => setTimeout(r, 50));
    }
    throw new Error('the box office did not start');
  }
  async function stop() {
    if (!child || child.exitCode !== null) return;
    const done = new Promise((r) => child.once('exit', r));
    child.kill('SIGTERM');
    await done;
  }
  async function get(p) {
    const r = await fetch(base + p);
    return { status: r.status, body: await r.json() };
  }

  await start();
  t.after(async () => { await stop(); fs.rmSync(dir, { recursive: true, force: true }); });
  return {
    url: base,
    get,
    buy: (name, query = {}) => get('/buy?' + new URLSearchParams({ name, ...query })),
    restart: async () => { await stop(); await start(); },
  };
}

module.exports = { startOffice };
