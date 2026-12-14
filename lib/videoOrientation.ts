import { closeSync, fstatSync, openSync, readSync } from "fs";
import path from "path";

type Size = { width: number; height: number };

const cache = new Map<string, boolean>();

function readTrackSizes(file: Buffer): Size[] {
  const sizes: Size[] = [];
  const type = Buffer.from("tkhd");
  let offset = file.indexOf(type);
  while (offset !== -1) {
    const version = file[offset + 4];
    const widthAt = offset + (version === 1 ? 92 : 80);
    if (widthAt + 8 <= file.length) {
      let width = file.readUInt32BE(widthAt) / 65536;
      let height = file.readUInt32BE(widthAt + 4) / 65536;
      const matrixAt = widthAt - 36;
      const a = file.readInt32BE(matrixAt) / 65536;
      const b = file.readInt32BE(matrixAt + 4) / 65536;
      if (Math.abs(a) < 0.5 && Math.abs(b) > 0.5) {
        const swapped = width;
        width = height;
        height = swapped;
      }
      if (width > 0 && height > 0) sizes.push({ width, height });
    }
    offset = file.indexOf(type, offset + 4);
  }
  return sizes;
}

function scan(fd: number, start: number, length: number): Size[] {
  const buf = Buffer.alloc(length);
  const bytes = readSync(fd, buf, 0, length, start);
  return readTrackSizes(buf.subarray(0, bytes));
}

export function videoIsPortrait(src: string): boolean {
  const cached = cache.get(src);
  if (cached !== undefined) return cached;
  let portrait = false;
  try {
    const fd = openSync(path.join(process.cwd(), "public", src), "r");
    try {
      const size = fstatSync(fd).size;
      const window = Math.min(size, 4 * 1024 * 1024);
      const found = [...scan(fd, 0, window), ...scan(fd, Math.max(0, size - window), window)];
      const frame = found.sort((a, b) => b.width * b.height - a.width * a.height)[0];
      portrait = !!frame && frame.height > frame.width;
    } finally {
      closeSync(fd);
    }
  } catch {
    portrait = false;
  }
  cache.set(src, portrait);
  return portrait;
}
