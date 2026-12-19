// Locks (encrypts) the 身體記得 stories with a password.
//   node scripts/lock-stories.mjs          asks for a password, writes public/stories-locked.json
//   node scripts/lock-stories.mjs --open   publishes WITHOUT a password (when the stories are approved)
// The password is never saved anywhere.
import fs from 'node:fs';
import path from 'node:path';
import { webcrypto as wc } from 'node:crypto';
import { pathToFileURL } from 'node:url';

const OPEN = process.argv.includes('--open');
const SRC = 'src/data/stories.ts';
const OUT = 'public/stories-locked.json';
const STATUS = 'src/data/stories-status.json';
const PORTRAITS = 'public/images/stories';
const ITER = 600000;

async function loadStories() {
  let esb;
  try { esb = await import('esbuild'); } catch { console.error('Needs esbuild. Run: npm install --save-dev esbuild'); process.exit(1); }
  const transform = esb.transform || (esb.default && esb.default.transform);
  const { code } = await transform(fs.readFileSync(SRC, 'utf8'), { loader: 'ts', format: 'esm' });
  const tmp = path.resolve('.stories-tmp.mjs');
  fs.writeFileSync(tmp, code);
  try { return await import(pathToFileURL(tmp).href + '?t=' + Date.now()); }
  finally { fs.unlinkSync(tmp); }
}

function askHidden(question) {
  return new Promise((resolve) => {
    process.stdout.write(question);
    const stdin = process.stdin;
    if (stdin.isTTY) stdin.setRawMode(true);
    stdin.resume();
    stdin.setEncoding('utf8');
    let pw = '';
    const onData = (chunk) => {
      for (const c of chunk) {
        if (c === '\r' || c === '\n') {
          if (stdin.isTTY) stdin.setRawMode(false);
          stdin.pause();
          stdin.removeListener('data', onData);
          process.stdout.write('\n');
          resolve(pw);
          return;
        }
        if (c === '\u0003') { process.stdout.write('\n'); process.exit(1); }
        if (c === '\u007f' || c === '\b') {
          if (pw.length) { pw = pw.slice(0, -1); process.stdout.write('\b \b'); }
          continue;
        }
        pw += c;
        process.stdout.write('*');
      }
    };
    stdin.on('data', onData);
  });
}

console.log('Reading the stories…');
const mod = await loadStories();
console.log('Found ' + mod.stories.length + ' stories.');
const stories = mod.stories.filter((s) => s.publish);
const portraits = {};
for (const s of stories) {
  const f = path.join(PORTRAITS, `${s.id}.svg`);
  if (fs.existsSync(f)) portraits[s.id] = fs.readFileSync(f, 'utf8');
}
const content = { stories, contexts: mod.contexts || {}, portraits };

if (OPEN) {
  fs.writeFileSync(OUT, JSON.stringify({ v: 1, open: true, content }));
  fs.writeFileSync(STATUS, JSON.stringify({ locked: false }, null, 2) + '\n');
  console.log(`✓ ${stories.length} stories published WITHOUT a password. The link on the 身知年華 page will appear.`);
  process.exit(0);
}

const pw = await askHidden('Password: ');
const pw2 = await askHidden('Type it again: ');
if (!pw || pw !== pw2) { console.error('⚠ The two passwords did not match (or were empty). Nothing changed.'); process.exit(1); }
if (pw.length < 12) console.warn('⚠ Short passwords are easy to guess. A long phrase is safer.');

const enc = new TextEncoder();
const salt = wc.getRandomValues(new Uint8Array(16));
const iv = wc.getRandomValues(new Uint8Array(12));
const baseKey = await wc.subtle.importKey('raw', enc.encode(pw), 'PBKDF2', false, ['deriveKey']);
const key = await wc.subtle.deriveKey({ name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' },
  baseKey, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
const json = JSON.stringify(content);
const cipher = new Uint8Array(await wc.subtle.encrypt({ name: 'AES-GCM', iv }, key, enc.encode(json)));
const check = new TextDecoder().decode(await wc.subtle.decrypt({ name: 'AES-GCM', iv }, key, cipher));
if (check !== json) { console.error('⚠ Self-check failed. Nothing written.'); process.exit(1); }

const b64 = (u) => Buffer.from(u).toString('base64');
fs.writeFileSync(OUT, JSON.stringify({ v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), data: b64(cipher) }));
fs.writeFileSync(STATUS, JSON.stringify({ locked: true }, null, 2) + '\n');
console.log(`✓ ${stories.length} stories locked. Only the locked copy (${OUT}) will be published.`);
