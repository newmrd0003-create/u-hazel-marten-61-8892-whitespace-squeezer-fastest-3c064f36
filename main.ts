import * as fs from 'node:fs';

let inPath: string;
let outPath: string | null = null;
if (process.argv[2]) {
  inPath = process.argv[2];
} else {
  const name = fs.readdirSync('/input').find((n) => n.endsWith('.in')) as string;
  inPath = '/input/' + name;
  outPath = '/output/' + name.slice(0, -3) + '.out';
}
const buf = fs.readFileSync(inPath);
const b = new Uint8Array(buf.buffer, buf.byteOffset, buf.length);
const kind = new Uint8Array(256);
kind[32] = 1; kind[9] = 1; kind[10] = 2;
let w = 0, pending = 0, lineStart = 1;
for (let r = 0; r < b.length; r++) {
  const c = b[r];
  const k = kind[c];
  if (k === 0) {
    if (pending) { b[w++] = 32; pending = 0; }
    lineStart = 0;
    b[w++] = c;
  } else if (k === 2) {
    pending = 0; lineStart = 1; b[w++] = 10;
  } else if (!lineStart) {
    pending = 1;
  }
}
const out = buf.subarray(0, w);
if (outPath) fs.writeFileSync(outPath, out);
else fs.writeSync(1, out);
