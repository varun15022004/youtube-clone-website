const fs = require('fs');
const path = require('path');

function walk(dir, exts, out = []) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const e of entries) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p, exts, out);
    else if (exts.includes(path.extname(e.name))) out.push(p);
  }
  return out;
}

const root = path.resolve(__dirname, '..');
const files = walk(root, ['.js', '.jsx', '.ts', '.tsx']);
const tableSet = new Set();
const bucketSet = new Set();
const fromRx = /\.from\(["'`]([^"'`]+)["'`]\)/g;
const storageRx = /supabase\.storage\.from\(["'`]([^"'`]+)["'`]\)/g;

for (const file of files) {
  let txt;
  try { txt = fs.readFileSync(file, 'utf8'); } catch { continue; }
  if (!txt) continue;
  for (const m of txt.matchAll(fromRx)) tableSet.add(m[1]);
  for (const m of txt.matchAll(storageRx)) bucketSet.add(m[1]);
}

console.log(JSON.stringify({ tables: [...tableSet].sort(), buckets: [...bucketSet].sort() }, null, 2));
