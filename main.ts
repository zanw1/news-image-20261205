// news-image-20261205 — main.ts
// Copies the pre-rendered 5 December 2026 world-news front page (entry.png)
// to the grader's output directory, after a self-check that the image meets
// the contest gate: a whole PNG, at most 1024x1024 pixels, at most 1 MiB,
// with a valid chunk structure and no trailing bytes.
// Node 22+, standard library only. Deterministic: both runs write the
// same bytes (a byte-for-byte copy of entry.png). Tested on Node v24.22.1:
// two runs, exit 0, empty stderr, outputs byte-identical to entry.png.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1024 * 1024;
const MAX_SIDE = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const targetPath = join(outDir, "entry.png");

function fail(message: string): never {
  process.stderr.write(`refusing to write entry.png: ${message}\n`);
  process.exit(1);
}

// --- CRC-32 (IEEE 802.3) for the PNG chunk walk ---------------------------
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c >>> 0;
}
function crc32(bytes: Uint8Array): number {
  let c = 0xffffffff;
  for (const b of bytes) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function u32be(bytes: Uint8Array, at: number): number {
  return (
    ((bytes[at] << 24) | (bytes[at + 1] << 16) | (bytes[at + 2] << 8) | bytes[at + 3]) >>>
    0
  );
}

// --- Gate self-check ------------------------------------------------------
const png = readFileSync(sourcePath);

if (png.length > MAX_BYTES) {
  fail(`entry.png is ${png.length} bytes, over the ${MAX_BYTES} byte cap`);
}
const PNG_MAGIC = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
if (!PNG_MAGIC.every((b, i) => png[i] === b)) {
  fail("entry.png does not start with the PNG signature");
}
if (png.length < 8 + 25) fail("entry.png is too short to hold an IHDR chunk");

const ihdrLength = u32be(png, 8);
const ihdrType = Buffer.from(png.subarray(12, 16)).toString("latin1");
if (ihdrLength !== 13 || ihdrType !== "IHDR") {
  fail("first chunk is not a 13-byte IHDR chunk");
}
const width = u32be(png, 16);
const height = u32be(png, 20);
if (width > MAX_SIDE || height > MAX_SIDE) {
  fail(`image is ${width}x${height}, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
}
if (width === 0 || height === 0) fail("image has a zero dimension");

let offset = 8;
let sawIEND = false;
while (offset + 12 <= png.length) {
  const length = u32be(png, offset);
  const type = Buffer.from(png.subarray(offset + 4, offset + 8)).toString("latin1");
  const dataStart = offset + 8;
  const dataEnd = dataStart + length;
  const crcEnd = dataEnd + 4;
  if (crcEnd > png.length) fail(`chunk ${type} at ${offset} runs past end of file`);
  const stored = u32be(png, dataEnd);
  const computed = crc32(png.subarray(offset + 4, dataEnd));
  if (stored !== computed) fail(`chunk ${type} at ${offset} has a bad CRC`);
  if (type === "IEND") {
    sawIEND = true;
    if (crcEnd !== png.length) fail("trailing bytes after IEND");
    break;
  }
  offset = crcEnd;
}
if (!sawIEND) fail("no IEND chunk found");

// --- Hand in ----------------------------------------------------------------
mkdirSync(outDir, { recursive: true });
writeFileSync(targetPath, png);
