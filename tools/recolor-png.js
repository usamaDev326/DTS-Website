// Recolors the orange-branded decorative PNG icons that ship with the
// Technofy template to DTS blue, by rewriting pixel data directly
// (not a CSS filter — this produces exact, verifiable output).
// Run: node tools/recolor-png.js

const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const IMG_DIR = path.join(__dirname, '..', 'assets', 'images');

const FILES = [
  'about-dot.png', 'about-imagecircle.png', 'about-layer.png', 'about-leftcircle.png',
  'about-rightcircle.png', 'about-rightimage.png', 'achievement-awardicon.png',
  'achievement-clienticon.png', 'achievement-projecticon.png', 'achievement-teamicon.png',
  'banner-circleleft.png', 'banner-circleright.png', 'banner-dotleft.png', 'banner-dotright.png',
  'banner-layerright.png', 'banner-line.png', 'button-arrow.png', 'contact-email.png',
  'contact-location.png', 'contact-phone.png', 'footer-callicon.png', 'footer-dotimage.png',
  'footer-emailicon.png', 'footer-leftimage.png', 'footer-leftlayer.png', 'nav-phoneimage.png',
  'offer-bottomlayer.png', 'offer-circleimage.png', 'offer-icon1.png', 'offer-icon2.png',
  'offer-icon3.png', 'offer-toplayer.png', 'service-dotimage.png', 'service-leftlayer.png',
  'service-rightcircle.png', 'service-rightlayer.png', 'sub-bannerleftlayer.png', 'sub-bannerrightlayer.png',
];

// ---------------------------------------------------------------------------
// CRC32
// ---------------------------------------------------------------------------
const CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    table[n] = c >>> 0;
  }
  return table;
})();
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// ---------------------------------------------------------------------------
// PNG chunk parsing
// ---------------------------------------------------------------------------
function readChunks(buf) {
  const chunks = [];
  let off = 8; // skip signature
  while (off < buf.length) {
    const len = buf.readUInt32BE(off);
    const type = buf.toString('ascii', off + 4, off + 8);
    const data = buf.subarray(off + 8, off + 8 + len);
    chunks.push({ type, data });
    off += 8 + len + 4; // length + type + data + crc
  }
  return chunks;
}

function buildChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crc]);
}

// ---------------------------------------------------------------------------
// PNG scanline filtering (unfilter + refilter with type 0 = None)
// ---------------------------------------------------------------------------
function paeth(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function unfilter(raw, width, height, bpp) {
  const stride = width * bpp;
  const out = Buffer.alloc(height * stride);
  let srcOff = 0;
  for (let y = 0; y < height; y++) {
    const filterType = raw[srcOff]; srcOff += 1;
    const rowStart = y * stride;
    const prevRowStart = (y - 1) * stride;
    for (let x = 0; x < stride; x++) {
      const rawByte = raw[srcOff + x];
      const a = x >= bpp ? out[rowStart + x - bpp] : 0;
      const b = y > 0 ? out[prevRowStart + x] : 0;
      const c = (y > 0 && x >= bpp) ? out[prevRowStart + x - bpp] : 0;
      let val;
      switch (filterType) {
        case 0: val = rawByte; break;
        case 1: val = rawByte + a; break;
        case 2: val = rawByte + b; break;
        case 3: val = rawByte + Math.floor((a + b) / 2); break;
        case 4: val = rawByte + paeth(a, b, c); break;
        default: throw new Error('Unknown filter type ' + filterType);
      }
      out[rowStart + x] = val & 0xff;
    }
    srcOff += stride;
  }
  return out;
}

function refilterNone(pixels, width, height, bpp) {
  const stride = width * bpp;
  const out = Buffer.alloc(height * (stride + 1));
  for (let y = 0; y < height; y++) {
    out[y * (stride + 1)] = 0; // filter type None
    pixels.copy(out, y * (stride + 1) + 1, y * stride, y * stride + stride);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Color math
// ---------------------------------------------------------------------------
function rgbToHsl(r, g, b) {
  r /= 255; g /= 255; b /= 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b);
  let h, s; const l = (max + min) / 2;
  if (max === min) { h = 0; s = 0; }
  else {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    switch (max) {
      case r: h = ((g - b) / d + (g < b ? 6 : 0)); break;
      case g: h = (b - r) / d + 2; break;
      default: h = (r - g) / d + 4;
    }
    h *= 60;
  }
  return [h, s, l];
}
function hue2rgb(p, q, t) {
  if (t < 0) t += 1;
  if (t > 1) t -= 1;
  if (t < 1 / 6) return p + (q - p) * 6 * t;
  if (t < 1 / 2) return q;
  if (t < 2 / 3) return p + (q - p) * (2 / 3 - t) * 6;
  return p;
}
function hslToRgb(h, s, l) {
  h = ((h % 360) + 360) % 360 / 360;
  if (s === 0) { const v = Math.round(l * 255); return [v, v, v]; }
  const q = l < 0.5 ? l * (1 + s) : l + s - l * s;
  const p = 2 * l - q;
  return [
    Math.round(hue2rgb(p, q, h + 1 / 3) * 255),
    Math.round(hue2rgb(p, q, h) * 255),
    Math.round(hue2rgb(p, q, h - 1 / 3) * 255),
  ];
}

// Brand target: DTS blue #17569e -> hue ~211, sat ~72%
const TARGET_HUE = 211;
function recolorPixel(r, g, b) {
  const [h, s, l] = rgbToHsl(r, g, b);
  // Only touch pixels that are actually orange-ish and have real saturation —
  // leaves black/white/grey line-art and anti-aliased edges untouched.
  if (s < 0.12) return [r, g, b];
  if (h < 3 || h > 55) return [r, g, b];
  // Preserve lightness (so gradients/shading survive), shift hue to brand
  // blue, and lightly lift saturation so it doesn't look washed out.
  const newSat = Math.min(1, s * 1.05 + 0.05);
  return hslToRgb(TARGET_HUE, newSat, l);
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------
function recolorFile(file) {
  const filePath = path.join(IMG_DIR, file);
  const buf = fs.readFileSync(filePath);
  const sig = buf.subarray(0, 8);
  const chunks = readChunks(buf);
  const ihdrChunk = chunks.find(c => c.type === 'IHDR');
  const width = ihdrChunk.data.readUInt32BE(0);
  const height = ihdrChunk.data.readUInt32BE(4);
  const bitDepth = ihdrChunk.data.readUInt8(8);
  const colorType = ihdrChunk.data.readUInt8(9);

  if (bitDepth !== 8 || (colorType !== 6 && colorType !== 2)) {
    console.log('SKIP (unsupported format)', file, { bitDepth, colorType });
    return;
  }
  const bpp = colorType === 6 ? 4 : 3;

  const idat = Buffer.concat(chunks.filter(c => c.type === 'IDAT').map(c => c.data));
  const raw = zlib.inflateSync(idat);
  const pixels = unfilter(raw, width, height, bpp);

  for (let i = 0; i < pixels.length; i += bpp) {
    const [nr, ng, nb] = recolorPixel(pixels[i], pixels[i + 1], pixels[i + 2]);
    pixels[i] = nr; pixels[i + 1] = ng; pixels[i + 2] = nb;
  }

  const refiltered = refilterNone(pixels, width, height, bpp);
  const newIdat = zlib.deflateSync(refiltered, { level: 9 });

  const outChunks = [];
  for (const c of chunks) {
    if (c.type === 'IDAT') {
      if (!outChunks.some(x => x._newIdat)) {
        outChunks.push({ buf: buildChunk('IDAT', newIdat), _newIdat: true });
      }
      continue;
    }
    outChunks.push({ buf: buildChunk(c.type, c.data) });
  }

  const out = Buffer.concat([sig, ...outChunks.map(c => c.buf)]);
  fs.writeFileSync(filePath, out);
  console.log('recolored', file);
}

FILES.forEach(f => {
  try { recolorFile(f); } catch (e) { console.log('ERROR', f, e.message); }
});
console.log('\nDone.');
