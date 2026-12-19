// Woven-thread portraits for 身體記得.
// Usage:  node scripts/make-portraits.mjs sea radio rose
// For each id it uses portraits-private/<id>.jpg (or .jpeg/.png/.webp) if present,
// otherwise a placeholder silhouette. Output: public/images/stories/<id>.svg
// The original photo is never copied into public/.
import fs from 'node:fs';
import path from 'node:path';

const W = 400, H = 500, ROWS = 44, COLS = 44;
const IN = 'portraits-private', OUT = 'public/images/stories';
fs.mkdirSync(OUT, { recursive: true });

const ids = process.argv.slice(2);
if (!ids.length) { console.log('Usage: node scripts/make-portraits.mjs <id> [<id> ...]'); process.exit(1); }

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (x) => x * x * (3 - 2 * x);
const f = (n) => Math.round(n * 10) / 10;

function placeholder(u, v) {
  const head = ((u - .5) / .17) ** 2 + ((v - .36) / .22) ** 2;
  const neck = Math.abs(u - .5) < .07 && v > .5 && v < .68 ? .6 : 99;
  const shoulders = ((u - .5) / .42) ** 2 + ((v - 1.02) / .36) ** 2;
  const d = Math.min(head, neck, shoulders);
  let dark = 1 - smooth(clamp((d - .8) / .4));
  if (head < 1 && v < .3) dark = Math.min(1, dark + .2); // hair
  return dark * (.55 + .35 * (1 - u));                  // light from the right
}

async function fromPhoto(file) {
  let sharp;
  try { sharp = (await import('sharp')).default; }
  catch { console.error('This needs "sharp". Run: npm install --save-dev sharp'); process.exit(1); }
  const cropped = await sharp(file).rotate()
    .resize(W, H, { fit: 'cover', position: sharp.strategy.attention }).toBuffer();
  const { data, info } = await sharp(cropped).resize(COLS, ROWS, { fit: 'fill' })
    .greyscale().normalise().removeAlpha().raw().toBuffer({ resolveWithObject: true });
  return (u, v) => {
    const x = Math.min(COLS - 1, Math.round(u * (COLS - 1)));
    const y = Math.min(ROWS - 1, Math.floor(v * ROWS));
    const g = data[(y * COLS + x) * info.channels] / 255;
    const vig = 1 - smooth(clamp((((u - .5) / .5) ** 2 + ((v - .45) / .6) ** 2 - .55) / .5));
    return (1 - g) * vig;
  };
}

function curve(pts, move) {
  let d = (move ? 'M' : 'L') + f(pts[0][0]) + ' ' + f(pts[0][1]);
  for (let k = 1; k < pts.length - 1; k++) {
    const mx = (pts[k][0] + pts[k + 1][0]) / 2, my = (pts[k][1] + pts[k + 1][1]) / 2;
    d += ` Q${f(pts[k][0])} ${f(pts[k][1])} ${f(mx)} ${f(my)}`;
  }
  const last = pts[pts.length - 1];
  return d + ` L${f(last[0])} ${f(last[1])}`;
}

function svg(dark) {
  const gap = H / ROWS, minW = gap * .12, maxW = gap * .9;
  const rows = [];
  for (let r = 0; r < ROWS; r++) {
    const yc = (r + .5) * gap, v = (r + .5) / ROWS, top = [], bot = [];
    for (let i = 0; i < COLS; i++) {
      const u = i / (COLS - 1);
      const w = minW + Math.pow(clamp(dark(u, v)), 1.15) * (maxW - minW);
      top.push([u * W, yc - w / 2]);
      bot.push([u * W, yc + w / 2]);
    }
    rows.push(`<path class="${r % 2 ? 'r' : 'l'}" style="--i:${r}" d="${curve(top, true)} ${curve(bot.reverse(), false)} Z"/>`);
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}"><g fill="currentColor">${rows.join('')}</g></svg>\n`;
}

for (const id of ids) {
  const photo = ['jpg', 'jpeg', 'png', 'webp', 'JPG', 'JPEG', 'PNG']
    .map((e) => path.join(IN, `${id}.${e}`)).find((p) => fs.existsSync(p));
  const dark = photo ? await fromPhoto(photo) : placeholder;
  fs.writeFileSync(path.join(OUT, `${id}.svg`), svg(dark));
  console.log(`✓ ${id}: ${photo ? 'woven from ' + photo : 'placeholder silhouette'}`);
}
