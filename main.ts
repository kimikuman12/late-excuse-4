// The funniest one-line excuse for being late.
// Candidates drafted and weighed for wit + believability + real voice:
//  1. bus chased two blocks in office shoes, lost to 12 mph
//  2. neighbour's toddler, a rock named Greg, 14 minutes
//  3. cat sat on both clean shirts, now 2-0, wearing shirt one
//  4. Smart car parallel-parking into a two-bus space, nobody honked
//  5. dad's 1998 shortcut is a housing estate now, got the full tour  <-- winner
//  6. three alarms: snoozed, negotiated, third filed a complaint
//  7. helped an old lady cross, she helped me back (wrong way)
//  8. train stopped so long a stranger learned my childhood nickname
//  9. GPS said "recalculating" so disappointed I apologised to it
// 10. waved back at a stranger, kept walking wrong way to commit
// Winner: concrete date, clean reversal, sendable to a real boss.
import { mkdirSync, writeFileSync } from "node:fs";
import { deflateSync } from "node:zlib";

const LINE =
  "Sorry I'm late \u2014 I took the shortcut my dad has sworn by since 1998. It's a housing estate now. I got the full tour.";

// ---- gate output first: /output/entry.txt (1..140 chars) ----
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
console.log(LINE);
console.log(`chars=${[...LINE].length}`);

// ---- everything below is best-effort; grader repo may be read-only ----
type RGB = [number, number, number];
const W = 1200, H = 675;
const px = new Uint8Array(W * H * 3);
function set(x: number, y: number, c: RGB) {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 3;
  px[i] = c[0]; px[i + 1] = c[1]; px[i + 2] = c[2];
}
function rect(x: number, y: number, w: number, h: number, c: RGB) {
  for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) set(i, j, c);
}
function disc(cx: number, cy: number, r: number, c: RGB) {
  for (let j = cy - r; j <= cy + r; j++)
    for (let i = cx - r; i <= cx + r; i++)
      if ((i - cx) ** 2 + (j - cy) ** 2 <= r * r) set(i, j, c);
}
function ring(cx: number, cy: number, r: number, t: number, c: RGB) {
  for (let j = cy - r; j <= cy + r; j++)
    for (let i = cx - r; i <= cx + r; i++) {
      const d = Math.sqrt((i - cx) ** 2 + (j - cy) ** 2);
      if (d <= r && d >= r - t) set(i, j, c);
    }
}
function line(x0: number, y0: number, x1: number, y1: number, t: number, c: RGB) {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (let s = 0; s <= steps; s++)
    disc(Math.round(x0 + ((x1 - x0) * s) / steps), Math.round(y0 + ((y1 - y0) * s) / steps), t, c);
}

// 5x7 block font, rows top-to-bottom, '#' = ink
const FONT: Record<string, string[]> = {
  A: [".###.", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  B: ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
  C: [".####", "#....", "#....", "#....", "#....", "#....", ".####"],
  D: ["####.", "#...#", "#...#", "#...#", "#...#", "#...#", "####."],
  E: ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  F: ["#####", "#....", "#....", "####.", "#....", "#....", "#...."],
  G: [".####", "#....", "#....", "#.###", "#...#", "#...#", ".###."],
  H: ["#...#", "#...#", "#...#", "#####", "#...#", "#...#", "#...#"],
  I: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "#####"],
  J: ["..###", "...#.", "...#.", "...#.", "...#.", "#..#.", ".##.."],
  K: ["#...#", "#..#.", "#.#..", "##...", "#.#..", "#..#.", "#...#"],
  L: ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  M: ["#...#", "##.##", "#.#.#", "#.#.#", "#...#", "#...#", "#...#"],
  N: ["#...#", "##..#", "#.#.#", "#..##", "#...#", "#...#", "#...#"],
  O: [".###.", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  P: ["####.", "#...#", "#...#", "####.", "#....", "#....", "#...."],
  Q: [".###.", "#...#", "#...#", "#...#", "#.#.#", "#..#.", ".##.#"],
  R: ["####.", "#...#", "#...#", "####.", "#.#..", "#..#.", "#...#"],
  S: [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
  T: ["#####", "..#..", "..#..", "..#..", "..#..", "..#..", "..#.."],
  U: ["#...#", "#...#", "#...#", "#...#", "#...#", "#...#", ".###."],
  V: ["#...#", "#...#", "#...#", "#...#", "#...#", ".#.#.", "..#.."],
  W: ["#...#", "#...#", "#...#", "#.#.#", "#.#.#", "##.##", "#...#"],
  X: ["#...#", ".#.#.", "..#..", "..#..", "..#..", ".#.#.", "#...#"],
  Y: ["#...#", "#...#", ".#.#.", "..#..", "..#..", "..#..", "..#.."],
  Z: ["#####", "....#", "...#.", "..#..", ".#...", "#....", "#####"],
  "1": ["..#..", ".##..", "..#..", "..#..", "..#..", "..#..", "#####"],
  "9": [".###.", "#...#", "#...#", ".####", "....#", "....#", ".###."],
  "8": [".###.", "#...#", "#...#", ".###.", "#...#", "#...#", ".###."],
  "'": ["..#..", "..#..", ".#...", ".....", ".....", ".....", "....."],
  ".": [".....", ".....", ".....", ".....", ".....", ".##..", ".##.."],
  "-": [".....", ".....", ".....", "#####", ".....", ".....", "....."],
  "!": ["..#..", "..#..", "..#..", "..#..", "..#..", ".....", "..#.."],
  " ": [".....", ".....", ".....", ".....", ".....", ".....", "....."],
};
function text(s: string, x: number, y: number, scale: number, c: RGB) {
  let cx = x;
  for (const ch of s.toUpperCase()) {
    const glyph = FONT[ch] ?? FONT[" "];
    for (let r = 0; r < 7; r++)
      for (let col = 0; col < 5; col++)
        if (glyph[r][col] === "#") rect(cx + col * scale, y + r * scale, scale, scale, c);
    cx += 6 * scale;
  }
  return cx - x;
}
function textWidth(s: string, scale: number) { return s.length * 6 * scale - scale; }
function centered(s: string, y: number, scale: number, c: RGB) {
  text(s, Math.round((W - textWidth(s, scale)) / 2), y, scale, c);
}

// ---- PNG encoder (stdlib zlib only) ----
const CRC_TABLE = (() => {
  const t = new Int32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (const b of buf) c = CRC_TABLE[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type: string, data: Buffer): Buffer {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}
function encodePng(): Buffer {
  const raw = Buffer.alloc(H * (1 + W * 3));
  for (let y = 0; y < H; y++) {
    raw[y * (1 + W * 3)] = 0;
    Buffer.from(px.buffer, y * W * 3, W * 3).copy(raw, y * (1 + W * 3) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0); ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; ihdr[9] = 2; // 8-bit truecolor
  return Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function drawScene() {
  const ink: RGB = [18, 22, 38], paper: RGB = [255, 243, 214];
  const red: RGB = [214, 48, 49], teal: RGB = [0, 150, 136], amber: RGB = [245, 166, 35];
  rect(0, 0, W, H, paper);
  rect(0, 0, W, 18, red); rect(0, H - 18, W, 18, red);
  // housing-estate rooftops along the bottom
  const roof: RGB = [90, 70, 60], wall: RGB = [232, 213, 183];
  for (let i = 0; i < 8; i++) {
    const hx = 30 + i * 148, hy = 520 + (i % 2) * 22;
    rect(hx, hy + 40, 110, 110, wall);
    for (let r = 0; r < 42; r++) rect(hx - 6 + r, hy + 40 - r, 122 - 2 * r, 2, roof);
    rect(hx + 18, hy + 70, 22, 26, amber); rect(hx + 68, hy + 70, 22, 26, teal);
    rect(hx + 44, hy + 104, 24, 46, ink);
  }
  // clock tucked into the top-left margin, hands at "very late"
  disc(72, 92, 56, [255, 255, 255]);
  ring(72, 92, 56, 9, ink);
  for (let h = 0; h < 12; h++) {
    const a = (h * Math.PI) / 6;
    disc(Math.round(72 + 40 * Math.sin(a)), Math.round(92 - 40 * Math.cos(a)), 4, ink);
  }
  line(72, 92, 72, 54, 5, ink);
  line(72, 92, 104, 108, 5, red);
  disc(72, 92, 8, red);
  // the line, thumbnail-legible and fully inside the frame
  centered("SORRY I'M LATE", 56, 11, ink);
  centered("I TOOK THE SHORTCUT MY DAD", 188, 7, ink);
  centered("HAS SWORN BY SINCE 1998.", 258, 7, red);
  centered("IT'S A HOUSING ESTATE NOW.", 328, 7, ink);
  centered("I GOT THE FULL TOUR.", 402, 8, teal);
}

try {
  drawScene();
  const png = encodePng();
  try { mkdirSync("screenshots", { recursive: true }); writeFileSync("screenshots/hero.png", png); } catch {}
  try { writeFileSync("/output/hero.png", png); } catch {}
  try { writeFileSync("entry.txt", LINE + "\n", "utf8"); } catch {}
  console.log(`hero.png bytes=${png.length}`);
} catch (err) {
  console.log(`screenshot skipped: ${String(err)}`);
}
