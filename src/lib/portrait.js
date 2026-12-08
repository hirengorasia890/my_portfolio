import faceUrl from '../assets/face.jpg';

// Reads the portrait photo and cuts away the white backdrop. The 3D scene shows that picture, and
// builds the particles it assembles from out of the same pixels.
export let portrait = null;

const CELL = 2; // photo pixels per particle

export async function loadPortrait() {
  try {
    const img = new Image();
    img.src = faceUrl;
    await img.decode();
    const w = img.naturalWidth, h = img.naturalHeight;
    const c = document.createElement('canvas');
    c.width = w; c.height = h;
    const g = c.getContext('2d', { willReadFrequently: true });
    g.drawImage(img, 0, 0);
    const px = g.getImageData(0, 0, w, h).data;

    const lum = new Float32Array(w * h);
    const plain = new Uint8Array(w * h); // pale and colourless: could be backdrop
    for (let i = 0; i < w * h; i++) {
      const r = px[i * 4], gr = px[i * 4 + 1], b = px[i * 4 + 2];
      lum[i] = (0.299 * r + 0.587 * gr + 0.114 * b) / 255;
      plain[i] = lum[i] > 0.85 && Math.max(r, gr, b) - Math.min(r, gr, b) < 40 ? 1 : 0;
    }
    // the backdrop is the pale area connected to the picture's edge
    const backdrop = new Uint8Array(w * h);
    const stack = [];
    const push = (x, y) => { const i = y * w + x; if (plain[i] && !backdrop[i]) { backdrop[i] = 1; stack.push(i); } };
    for (let x = 0; x < w; x++) { push(x, 0); push(x, h - 1); }
    for (let y = 0; y < h; y++) { push(0, y); push(w - 1, y); }
    while (stack.length) {
      const i = stack.pop(), x = i % w, y = (i / w) | 0;
      if (x > 0) push(x - 1, y);
      if (x < w - 1) push(x + 1, y);
      if (y > 0) push(x, y - 1);
      if (y < h - 1) push(x, y + 1);
    }

    const blur = (src, r) => {
      const t = new Float32Array(w * h), o = new Float32Array(w * h);
      for (let y = 0; y < h; y++) {
        let a = 0;
        for (let x = -r; x <= r; x++) a += src[y * w + Math.min(w - 1, Math.max(0, x))];
        for (let x = 0; x < w; x++) { t[y * w + x] = a / (2 * r + 1); a += src[y * w + Math.min(w - 1, x + r + 1)] - src[y * w + Math.max(0, x - r)]; }
      }
      for (let x = 0; x < w; x++) {
        let a = 0;
        for (let y = -r; y <= r; y++) a += t[Math.min(h - 1, Math.max(0, y)) * w + x];
        for (let y = 0; y < h; y++) { o[y * w + x] = a / (2 * r + 1); a += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x]; }
      }
      return o;
    };

    // the same photo with the backdrop cut away: this is what the visitor actually sees.
    // The cut is pulled in a little and softened so no white rim is left around the hair.
    const solid = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) solid[i] = backdrop[i] ? 0 : 1;
    const edge = blur(solid, 2);
    const cut = g.getImageData(0, 0, w, h);
    const ramp = (t) => { const k = Math.min(1, Math.max(0, t)); return k * k * (3 - 2 * k); };
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        const fade = ramp(Math.min(x, w - 1 - x) / (w * 0.12)) * ramp((h - 1 - y) / (h * 0.3));
        cut.data[i * 4 + 3] = 255 * ramp((edge[i] - 0.55) / 0.4) * fade;
      }
    }
    g.putImageData(cut, 0, 0);
    // The particles are taken from that very picture, with its colours and its fade, so that
    // the dotted face has the same skin tone and the same shirt cut as the photograph.
    const us = [], vs = [], cs = [];
    for (let cy = 0; cy + CELL <= h; cy += CELL) {
      for (let cx = 0; cx + CELL <= w; cx += CELL) {
        let r = 0, gr = 0, b = 0, a = 0;
        for (let y = cy; y < cy + CELL; y++) for (let x = cx; x < cx + CELL; x++) {
          const i = (y * w + x) * 4, k = cut.data[i + 3];
          r += px[i] * k; gr += px[i + 1] * k; b += px[i + 2] * k; a += k;
        }
        const cover = a / (CELL * CELL * 255);
        if (cover < 0.04) continue;
        us.push((cx + CELL / 2) / w); vs.push((cy + CELL / 2) / h);
        cs.push(r / (a * 255), gr / (a * 255), b / (a * 255), cover);
      }
    }
    // shuffle, so any number of particles taken from the start still covers the whole picture
    const count = us.length, order = Array.from({ length: count }, (_, i) => i);
    for (let i = count - 1; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [order[i], order[j]] = [order[j], order[i]]; }
    const u = new Float32Array(count), v = new Float32Array(count), col = new Float32Array(count * 4);
    order.forEach((o, i) => { u[i] = us[o]; v[i] = vs[o]; col.set(cs.slice(o * 4, o * 4 + 4), i * 4); });
    portrait = { w, h, cell: CELL, count, u, v, col, image: c };
  } catch {
    portrait = null; // the scene falls back to a plain oval
  }
  return portrait;
}
