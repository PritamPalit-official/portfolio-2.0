// Portfolio 2.0 — Strict-CSP Security, Sanitization & Cryptographic Merkle Ledger Utilities

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeUrl(rawUrl, fallback = '#') {
  const s = String(rawUrl || '').trim();
  if (!s) return fallback;
  if (s.startsWith('./') || s.startsWith('../') || s.startsWith('/') || s.startsWith('#')) {
    return s;
  }
  try {
    const parsed = new URL(s);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
  } catch { /* reject malformed URI */ }
  return fallback;
}

export function sanitizeCsvCell(val) {
  const s = String(val ?? '');
  const trimmed = s.trimStart();
  const safe = /^[=+\-@\t\r]/.test(trimmed) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function safeJsonParse(raw, fallback = null) {
  try {
    const parsed = JSON.parse(raw, (key, value) => {
      if (key === '__proto__' || key === 'constructor' || key === 'prototype') return undefined;
      return value;
    });
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

export function escapeRegExp(str) {
  return String(str || '').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function sha256Hex(message) {
  const str = String(message ?? '');
  try {
    if (window.crypto?.subtle) {
      const data = new TextEncoder().encode(str);
      const hashBuf = await window.crypto.subtle.digest('SHA-256', data);
      return Array.from(new Uint8Array(hashBuf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch { /* fallback below */ }
  const utf8 = unescape(encodeURIComponent(str));
  const words = [];
  for (let i = 0; i < utf8.length; i++) words[i >> 2] |= utf8.charCodeAt(i) << ((3 - (i % 4)) * 8);
  words[utf8.length >> 2] |= 0x80 << ((3 - (utf8.length % 4)) * 8);
  words[(((utf8.length + 8) >> 6) + 1) * 16 - 1] = utf8.length * 8;
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  let [h0, h1, h2, h3, h4, h5, h6, h7] = [
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ];
  const rotr = (x, n) => (x >>> n) | (x << (32 - n));
  const w = new Int32Array(64);
  for (let i = 0; i < words.length; i += 16) {
    for (let j = 0; j < 16; j++) w[j] = words[i + j] | 0;
    for (let j = 16; j < 64; j++) {
      const s0 = rotr(w[j - 15], 7) ^ rotr(w[j - 15], 18) ^ (w[j - 15] >>> 3);
      const s1 = rotr(w[j - 2], 17) ^ rotr(w[j - 2], 19) ^ (w[j - 2] >>> 10);
      w[j] = (w[j - 16] + s0 + w[j - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = [h0, h1, h2, h3, h4, h5, h6, h7];
    for (let j = 0; j < 64; j++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (h + S1 + ch + K[j] + w[j]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0;
      d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h0 = (h0 + a) | 0; h1 = (h1 + b) | 0; h2 = (h2 + c) | 0; h3 = (h3 + d) | 0;
    h4 = (h4 + e) | 0; h5 = (h5 + f) | 0; h6 = (h6 + g) | 0; h7 = (h7 + h) | 0;
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7].map((v) => (v >>> 0).toString(16).padStart(8, '0')).join('');
}

const merkleChain = [];
const GENESIS_PAYLOAD = 'ATELIER_2.0_SOVEREIGN_GENESIS';
let genesisHashPromise = null;

export async function recordMerkleEvent(action, detail = '') {
  if (!genesisHashPromise) genesisHashPromise = sha256Hex(GENESIS_PAYLOAD);
  const prevHash = merkleChain.length ? merkleChain[merkleChain.length - 1].hash : await genesisHashPromise;
  const ts = new Date().toISOString();
  const hash = await sha256Hex(`${prevHash}|${ts}|${action}|${detail}`);
  const entry = { seq: merkleChain.length + 1, ts, action, detail, prevHash, hash };
  merkleChain.push(entry);
  if (merkleChain.length > 40) merkleChain.shift();
  return entry;
}

export async function verifyMerkleChain(entries = merkleChain) {
  if (!entries.length) {
    const gen = await sha256Hex(GENESIS_PAYLOAD);
    return { valid: true, root: gen, count: 0, brokenAt: -1 };
  }
  for (let i = 0; i < entries.length; i++) {
    const item = entries[i];
    const expectedPrev = i === 0 ? await sha256Hex(GENESIS_PAYLOAD) : entries[i - 1].hash;
    if (item.prevHash !== expectedPrev) return { valid: false, root: item.hash, count: entries.length, brokenAt: i + 1 };
    const recomputed = await sha256Hex(`${item.prevHash}|${item.ts}|${item.action}|${item.detail}`);
    if (recomputed !== item.hash) return { valid: false, root: item.hash, count: entries.length, brokenAt: i + 1 };
  }
  return { valid: true, root: entries[entries.length - 1].hash, count: entries.length, brokenAt: -1 };
}

export function getMerkleChainSnapshot() {
  return merkleChain.map((e) => ({ ...e }));
}
