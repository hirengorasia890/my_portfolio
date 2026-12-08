// One particle cloud that changes shape as the page scrolls.
// Each page only builds the shapes its sections name in data-shape.
import * as THREE from 'three';
import gsap from 'gsap';
import { isLight, accentFor } from './theme.js';

const rand = (a = 1, b = -a) => b + Math.random() * (a - b);
const TAU = Math.PI * 2;

function fill(n, fn) {
  const a = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) a.set(fn(i, n), i * 3);
  return a;
}

// The particle portrait: points scattered over the person in the photo, raised like a relief.
// `tone` (0 dark to 1 light) decides how visible each point is, so the photo reads as stipple.
const HEIGHT = 6.6;
let pcols = new Float32Array(0); // colour and coverage of each particle's spot in the photo
function portrait(n, photo) {
  pcols = new Float32Array(n * 4);
  const W = photo ? HEIGHT * photo.w / photo.h : 5.6;
  return fill(n, (i) => {
    let u, v;
    if (photo) {
      const k = i % photo.count;
      u = photo.u[k] + (Math.random() - 0.5) * photo.cell * 0.6 / photo.w;
      v = photo.v[k] + (Math.random() - 0.5) * photo.cell * 0.6 / photo.h;
      pcols.set(photo.col.subarray(k * 4, k * 4 + 4), i * 4);
    } else { // no photo: a soft oval
      const a = rand(TAU, 0), r = Math.sqrt(Math.random()) * 0.45;
      u = 0.5 + Math.cos(a) * r; v = 0.45 + Math.sin(a) * r * 1.2;
      pcols.set([0.7, 0.7, 0.7, 1], i * 4);
    }
    // flat, at the same depth as the picture, so both are exactly the same size
    return [(u - 0.5) * W, -(v - 0.5) * HEIGHT, 0.3];
  });
}

function boxSurface(w, h, d) {
  const p = [rand(w / 2), rand(h / 2), rand(d / 2)];
  const axis = (Math.random() * 3) | 0;
  p[axis] = (Math.random() < 0.5 ? -1 : 1) * [w, h, d][axis] / 2;
  if (Math.random() < 0.45) { // bias toward edges so the silhouette reads clearly
    const o = (axis + 1) % 3;
    p[o] = Math.sign(p[o] || 1) * [w, h, d][o] / 2;
  }
  return p;
}

function camera(n) {
  const tilt = -0.28;
  const rot = ([x, y, z]) => [x * Math.cos(tilt) - y * Math.sin(tilt), x * Math.sin(tilt) + y * Math.cos(tilt), z];
  return fill(n, () => {
    const k = Math.random();
    if (k < 0.34) return rot(boxSurface(3.4, 1.35, 1.35));
    if (k < 0.42) { const [x, y, z] = boxSurface(3.8, 0.14, 1.65); return rot([x + 0.25, y + 0.85, z]); }
    if (k < 0.58) { // lens
      const a = rand(TAU, 0), r = Math.random() < 0.5 ? 0.52 : Math.random() < 0.5 ? 0.3 : Math.sqrt(Math.random()) * 0.18;
      return rot([1.72 + (r > 0.4 ? rand(0.4, 0) : 0.4), Math.cos(a) * r, Math.sin(a) * r]);
    }
    if (k < 0.7) { // bracket
      const t = Math.random(), a = rand(TAU, 0);
      return [-0.9 - t * 1.1 + Math.cos(a) * 0.13, -0.5 - t * 1.25, Math.sin(a) * 0.13];
    }
    if (k < 0.76) { const [x, y, z] = boxSurface(0.2, 1.6, 1.2); return [x - 2.1, y - 1.75, z]; }
    const ring = 1 + ((Math.random() * 3) | 0), r = ring * 0.6, a = rand(0.75); // signal arcs
    return [2.0 + Math.cos(a - 0.28) * r + rand(0.03), -0.55 + Math.sin(a - 0.28) * r + rand(0.03), rand(0.06)];
  });
}

function lattice(n) {
  const cells = [];
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) cells.push([x, y, z]);
  const S = 1.55, s = 0.72;
  return fill(n, (i) => {
    if (Math.random() < 0.8) {
      const c = cells[i % 27];
      const p = [rand(s / 2), rand(s / 2), rand(s / 2)];
      const free = (Math.random() * 3) | 0;
      for (let k = 0; k < 3; k++) if (k !== free || Math.random() < 0.12) p[k] = Math.sign(p[k] || 1) * s / 2;
      return [c[0] * S + p[0], c[1] * S + p[1], c[2] * S + p[2]];
    }
    const p = [0, 1, 2].map(() => (((Math.random() * 3) | 0) - 1) * S);
    p[(Math.random() * 3) | 0] = rand(S);
    return p;
  });
}

function browser(n) {
  const line = (x1, y1, x2, y2, z) => { const t = Math.random(); return [x1 + (x2 - x1) * t + rand(0.015), y1 + (y2 - y1) * t + rand(0.015), z]; };
  const rect = (x, y, w, h, z) => {
    const k = (Math.random() * 4) | 0;
    if (k === 0) return line(x, y, x + w, y, z);
    if (k === 1) return line(x, y + h, x + w, y + h, z);
    if (k === 2) return line(x, y, x, y + h, z);
    return line(x + w, y, x + w, y + h, z);
  };
  const solid = (x, y, w, h, z) => [x + Math.random() * w, y + Math.random() * h, z + rand(0.03)];
  return fill(n, () => {
    const k = Math.random();
    if (k < 0.26) return rect(-3.1, -2.1, 6.2, 4.2, 0);
    if (k < 0.32) return line(-3.1, 1.55, 3.1, 1.55, 0);
    if (k < 0.35) return [-2.8 + ((Math.random() * 3) | 0) * 0.3 + rand(0.06), 1.83 + rand(0.06), 0];
    if (k < 0.53) return solid(-2.7, 0.55, 2.9, 0.42, 0.55);
    if (k < 0.62) return solid(-2.7, 0.02, 2.2, 0.26, 0.55);
    if (k < 0.72) return solid(-2.7, -0.62, 1.1, 0.36, 0.95);
    if (k < 0.82) return rect(0.7, -0.62, 2.0, 1.75, 0.8);
    if (k < 0.87) return solid(0.85, -0.5, 1.7, 0.7, 0.8);
    const c = (Math.random() * 3) | 0;
    return rect(-2.7 + c * 1.85, -1.8, 1.65, 0.85, 0.35 + c * 0.12);
  });
}

function lungs(n) {
  const branches = [];
  const grow = (p, dir, len, depth) => {
    const q = [p[0] + dir[0] * len, p[1] + dir[1] * len, p[2] + dir[2] * len];
    branches.push([p, q, depth]);
    if (depth <= 0) return;
    for (const s of [-1, 1]) {
      const d = [dir[0] + s * rand(0.9, 0.35), dir[1] + rand(0.55), dir[2] + rand(0.7)];
      const l = Math.hypot(...d);
      grow(q, d.map((v) => v / l), len * 0.76, depth - 1);
    }
  };
  branches.push([[0, 3, 0], [0, 1.2, 0], 6]);
  grow([0, 1.2, 0], [-0.85, -0.52, 0], 0.95, 4);
  grow([0, 1.2, 0], [0.85, -0.52, 0], 0.95, 4);
  return fill(n, () => {
    if (Math.random() < 0.36) {
      const [p, q, depth] = branches[(Math.random() * branches.length) | 0];
      const t = Math.random(), w = 0.012 + depth * 0.018;
      return [0, 1, 2].map((k) => p[k] + (q[k] - p[k]) * t + rand(w));
    }
    const side = Math.random() < 0.5 ? -1 : 1;
    const u = rand(1), a = rand(TAU, 0), r = Math.sqrt(1 - u * u);
    const h = (u + 1) / 2;
    const width = 1.45 * (1 - h * 0.45);
    let x = r * Math.cos(a) * width;
    const y = u * 2.45 - 0.25;
    const z = r * Math.sin(a) * 0.95 * (1 - h * 0.3);
    const inner = x * side < 0;
    if (inner) x *= 0.42;
    const notch = side > 0 && y < -0.7 && inner ? 0.45 : 0;
    return [side * (1.55 - h * 0.35 + notch) + x, y + (u < -0.6 ? 0.2 - Math.abs(x) * 0.18 : 0), z];
  });
}

function globe(n) {
  return fill(n, (i) => {
    if (i % 5 === 0) {
      const a = rand(TAU, 0), r = 4.4 + rand(0.25);
      return [Math.cos(a) * r, Math.sin(a) * r * 0.22, Math.sin(a) * r];
    }
    const y = 1 - (i / (n - 1)) * 2, r = Math.sqrt(1 - y * y), a = i * 2.399963;
    return [Math.cos(a) * r * 2.9, y * 2.9, Math.sin(a) * r * 2.9];
  });
}

// funnel is animated in the shader
const funnel = (n) => fill(n, () => [(((Math.random() * 6) | 0) / 6) * TAU + rand(0.22), Math.random(), Math.random()]);

// Marketing Hub, as the product works: four platforms stream into one dashboard, and you can ask the
// Growth agent about it. It is drawn on a 2D canvas (scene units, y upwards) and the particles are
// scattered over the drawing. The third number says how a particle moves: 0 still, 10 data on its way,
// 20 the trend line, 30+ a bar, 40+ a typing dot, 50+ a platform.
const FEEDS = [2.05, 0.7, -0.65, -2.0]; // height of each platform

// Its words are not made of particles: scattered dots can't draw small letters cleanly. They are real
// text on a sharp, transparent sheet laid over the drawing.
function hubWords() {
  const S = 260, W = 7.5, H = 6; // pixels per unit, and the size of the sheet in units
  const c = document.createElement('canvas');
  c.width = W * S; c.height = H * S;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.textBaseline = 'middle';
  const text = (words, x, y, size, align = 'center') => {
    g.font = `700 ${size * S}px "Bricolage Grotesque Variable", sans-serif`;
    g.textAlign = align;
    g.fillText(words, (W / 2 + x) * S, (H / 2 - y) * S);
  };
  [['SEARCH', 'CONSOLE'], ['GOOGLE', 'ANALYTICS'], ['GOOGLE', 'ADS'], ['META', 'ADS']].forEach(([first, second], k) => {
    text(first, -2.83, FEEDS[k] + 0.16, 0.25);
    text(second, -2.83, FEEDS[k] - 0.17, 0.25);
  });
  text('ONE DASHBOARD', 3.35, 2.51, 0.25, 'right');
  text('Why did leads drop?', 1.9, -1.03, 0.29);
  text('Growth agent', -0.6, -2.1, 0.3, 'left');
  return { canvas: c, width: W, height: H };
}

function hub(n) {
  const S = 120, W = 900, H = 720;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  const spots = [];
  const draw = (kind, paint) => {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.clearRect(0, 0, W, H);
    g.setTransform(S, 0, 0, -S, W / 2, H / 2);
    g.strokeStyle = g.fillStyle = '#fff';
    g.lineWidth = 0.05; g.lineCap = g.lineJoin = 'round';
    paint();
    const px = g.getImageData(0, 0, W, H).data;
    for (let i = 0; i < W * H; i++) if (px[i * 4 + 3] > 128) spots.push([(i % W + 0.5 - W / 2) / S, (H / 2 - ((i / W) | 0) - 0.5) / S, kind]);
  };
  const box = (x, y, w, h, r = 0.18) => { g.beginPath(); g.roundRect(x, y, w, h, r); g.stroke(); };
  FEEDS.forEach((y, k) => draw(50 + k, () => box(-3.68, y - 0.45, 1.7, 0.9)));
  draw(0, () => { // the dashboard window
    box(-0.85, -0.3, 4.4, 3.05, 0.22);
    g.beginPath(); g.moveTo(-0.85, 2.27); g.lineTo(3.55, 2.27); g.stroke();
    for (let i = 0; i < 3; i++) { g.beginPath(); g.arc(-0.55 + i * 0.24, 2.51, 0.07, 0, TAU); g.fill(); }
    g.lineWidth = 0.025;
    g.beginPath(); g.moveTo(-0.55, 1.07); g.lineTo(3.25, 1.07); g.moveTo(-0.55, -0.1); g.lineTo(3.25, -0.1); g.stroke();
  });
  draw(20, () => {
    g.lineWidth = 0.085;
    g.beginPath(); g.moveTo(-0.5, 1.3);
    [[0.05, 1.55], [0.6, 1.42], [1.15, 1.78], [1.7, 1.62], [2.25, 1.98], [2.7, 1.84], [3.2, 2.1]].forEach(([x, y]) => g.lineTo(x, y));
    g.stroke();
  });
  [0.3, 0.46, 0.4, 0.6, 0.55, 0.74, 0.88].forEach((h, i) => draw(30 + i, () => g.fillRect(-0.45 + i * 0.54, -0.1, 0.3, h)));
  draw(0, () => { // the message box: a question
    box(0.25, -1.4, 3.3, 0.74, 0.3);
    g.beginPath(); g.moveTo(3.05, -1.4); g.lineTo(3.4, -1.62); g.lineTo(3.32, -1.37); g.stroke();
  });
  draw(0, () => { // and the agent, replying
    box(-0.85, -2.85, 2.9, 1.08, 0.3);
    g.beginPath(); g.moveTo(-0.5, -2.85); g.lineTo(-0.82, -3.0); g.lineTo(-0.74, -2.78); g.stroke();
  });
  [0, 1, 2].forEach((i) => draw(40 + i, () => { g.beginPath(); g.arc(-0.46 + i * 0.36, -2.52, 0.11, 0, TAU); g.fill(); }));

  return fill(n, (i) => {
    if (i % 9 === 0) return [Math.random(), (Math.random() * 4) | 0, 10]; // data on its way: [progress, platform, 10]
    const [x, y, kind] = spots[(Math.random() * spots.length) | 0];
    return [x + rand(0.5 / S), y + rand(0.5 / S), kind];
  });
}

const BUILD = { portrait, camera, lattice, browser, funnel, lungs, globe, hub };
const ANIMATED = ['funnel', 'hub'];
const HUB = Object.keys(BUILD).indexOf('hub');

const vertexShader = (names) => /* glsl */ `
  ${names.map((_, i) => `attribute vec3 p${i};`).join('\n  ')}
  attribute float seed;
  attribute vec4 pcol;
  uniform float uFrom, uTo, uMix, uTime, uSize, uScatter, uLung, uWave, uInk, uLight, uCalm, uSpread;
  uniform vec3 uBase, uAccent;
  varying vec3 vTone;
  varying float vTint, vVis;
  uniform vec2 uMouse;
  varying float vSeed, vGlow, vFade;

  vec3 funnel(vec3 s) {
    float t = fract(s.y + uTime * (0.07 + s.z * 0.025));
    float spread = pow(1.0 - min(t / 0.72, 1.0), 1.35);
    float ang = s.x + t * 4.2 + uTime * 0.15;
    float rad = spread * 3.4 + 0.09 + (s.z - 0.5) * (0.12 + spread * 0.55);
    float y = 3.1 - t * 6.2;
    if (t > 0.82) { // delivered: splits into email and WhatsApp streams
      float k = (t - 0.82) / 0.18;
      float side = s.z > 0.5 ? 1.0 : -1.0;
      return vec3(side * k * k * 2.2 + (s.z - 0.5) * 0.25, y, sin(ang) * 0.12);
    }
    return vec3(cos(ang) * rad, y, sin(ang) * rad);
  }

  float hubGlow = 0.0;
  vec3 hub(vec3 s) {
    hubGlow = 0.0;
    float kind = floor(s.z + 0.5);
    if (kind == 10.0) { // packets of data from a platform into the dashboard
      float y0 = s.y < 0.5 ? ${FEEDS[0].toFixed(2)} : s.y < 1.5 ? ${FEEDS[1].toFixed(2)} : s.y < 2.5 ? ${FEEDS[2].toFixed(2)} : ${FEEDS[3].toFixed(2)};
      float y1 = 1.15 + y0 * 0.36;
      float t = fract(floor(s.x * 4.0) / 4.0 + uTime * 0.22 + s.y * 0.13 + fract(s.x * 4.0) * 0.09);
      float q = 1.0 - t;
      vec2 p = q * q * q * vec2(-1.93, y0) + 3.0 * q * q * t * vec2(-1.3, y0) + 3.0 * q * t * t * vec2(-1.55, y1) + t * t * t * vec2(-0.9, y1);
      hubGlow = 1.0;
      return vec3(p.x, p.y + sin(s.x * 913.0) * 0.035, 0.0);
    }
    vec3 p = vec3(s.xy, 0.0);
    if (kind == 20.0) { // light runs along the trend line
      hubGlow = max(0.35, smoothstep(0.5, 0.0, abs(s.x - (fract(uTime * 0.28) * 5.6 - 1.2))));
    } else if (kind >= 50.0) { // each platform lights as it sends
      hubGlow = smoothstep(0.55, 1.0, sin(uTime * 1.6 - (kind - 50.0) * 1.5708));
    } else if (kind >= 40.0) { // the agent is typing
      float hop = max(0.0, sin(uTime * 5.0 - (kind - 40.0) * 1.1));
      p.y += hop * 0.13;
      hubGlow = 0.3 + hop;
    } else if (kind >= 30.0) { // bars keep updating
      p.y = -0.1 + (s.y + 0.1) * (0.86 + 0.18 * sin(uTime * 1.3 + (kind - 30.0) * 1.7));
      hubGlow = 0.25;
    }
    return p;
  }

  vec3 shape(int i) {
    vec3 r = p0;
    ${names.map((n, i) => `if (i == ${i}) r = ${ANIMATED.includes(n) ? `${n}(p${i})` : `p${i}`};`).join('\n    else ')}
    return r;
  }

  void main() {
    float t = smoothstep(0.0, 1.0, clamp((uMix - seed * 0.35) / 0.65, 0.0, 1.0));
    vec3 pos = mix(shape(int(uFrom + 0.5)), shape(int(uTo + 0.5)), t);

    float wP = (int(uFrom + 0.5) == 0 ? 1.0 - t : 0.0) + (int(uTo + 0.5) == 0 ? t : 0.0);
    float burst = sin(t * 3.14159) * step(0.5, abs(uTo - uFrom));
    float crisp = (int(uFrom + 0.5) == ${HUB} ? 1.0 - t : 0.0) + (int(uTo + 0.5) == ${HUB} ? t : 0.0);
    pos += vec3(
      sin(seed * 91.0 + uTime * 0.9 + pos.y),
      cos(seed * 57.0 + uTime * 0.7 + pos.z),
      sin(seed * 33.0 + uTime * 0.8 + pos.x)
    ) * (0.025 * (1.0 - wP) * (1.0 - 0.7 * crisp) + burst * 0.6 + uScatter * uSpread * (2.0 + seed * 7.0));

    // shock wave when the colour theme changes
    float ring = smoothstep(1.1, 0.0, abs(length(pos) - uWave * 8.0)) * step(0.001, uWave) * (1.0 - uWave);
    pos += normalize(pos + 0.0001) * ring * 1.8;

    // scan plane sweeping the lungs
    float scan = sin(uTime * 0.8) * 2.7;
    vGlow = max(uLung * smoothstep(0.22, 0.0, abs(pos.y - scan)), ring * 1.5);
    pos *= 1.0 + uLung * sin(uTime * 1.4) * 0.025;

    // the portrait (shape 0): dark features are drawn sparse and pale ones dense on black, the other way round on paper
    vVis = mix(1.0, pow(pcol.a, 1.6), wP); // dots overlap, so faded spots are thinned a bit more
    vTone = pcol.rgb;
    vTint = wP;

    float wH = (int(uFrom + 0.5) == ${HUB} ? 1.0 - t : 0.0) + (int(uTo + 0.5) == ${HUB} ? t : 0.0);
    vGlow = max(vGlow, hubGlow * wH);

    vec4 world = modelMatrix * vec4(pos, 1.0);
    // the pointer lifts nearby points towards the viewer; pushing them sideways piled them into a bright ring
    float push = smoothstep(1.6, 0.0, length(world.xy - uMouse)) * (1.0 - vTint);
    world.z += push * 1.1;
    world.xy += (world.xy - uMouse) * push * 0.1;
    vGlow = max(vGlow, push * 0.3);

    vGlow *= uCalm; // behind text the moving highlights are turned down

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * mix(1.0, uInk, 0.6) * mix(0.55 + seed * 0.9 + vGlow * 1.2, 0.95, vTint) * mix(1.0, uLight > 0.5 ? 1.3 : 1.4, vTint) * mix(1.0, 0.72, wH) / -mv.z;
    vSeed = seed;
    vFade = smoothstep(19.0, 8.0, -mv.z);
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uBase, uAccent;
  uniform float uAlpha, uBoost, uInk, uDense, uShare;
  varying vec3 vTone;
  varying float vTint, vVis;
  varying float vSeed, vGlow, vFade;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    vec3 col = vSeed > uShare ? uAccent : uBase;
    col = mix(col, vTone, vTint);
    col = mix(col, uAccent * uBoost, clamp(vGlow, 0.0, 1.0));
    gl_FragColor = vec4(col, smoothstep(0.5, mix(0.08, 0.4, vTint), d) * mix(min(1.0, (0.28 + vFade * 0.62) * uInk), 0.95, vTint) * uAlpha * uDense * vVis);
  }
`;

const DENSE = { browser: 0.45, lattice: 0.7, hub: 0.6, funnel: 0.8 };

export const SHAPES = Object.keys(BUILD);

// keys: one entry per page section, in order: { i: shape index, side, dim, accent }
export function createScene(canvas, { keys: first, photo = null, reduced = false }) {
  const names = SHAPES;
  let keys = first;
  let showing = keys[0], bridge = null; // bridge: the shape left behind by the previous page
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  } catch {
    canvas.remove();
    return null;
  }
  const small = Math.min(screen.width, screen.height) < 700;
  const N = small ? 22000 : Math.min(150000, photo ? photo.count : 70000);
  const dpr = Math.min(devicePixelRatio, small ? 1.25 : 1.75); // phones: fewer pixels to fill, so scrolling stays smooth
  renderer.setPixelRatio(dpr);

  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(42, 1, 0.1, 60);
  cam.position.z = 13;
  const halfH = Math.tan(THREE.MathUtils.degToRad(21)) * cam.position.z;

  const geo = new THREE.BufferGeometry();
  const shapes = names.map((n) => BUILD[n](N, photo));
  geo.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3));
  shapes.forEach((a, i) => geo.setAttribute('p' + i, new THREE.BufferAttribute(a, 3)));
  geo.setAttribute('pcol', new THREE.BufferAttribute(pcols, 4));
  geo.setAttribute('seed', new THREE.BufferAttribute(Float32Array.from({ length: N }, Math.random), 1));

  const uniforms = {
    uFrom: { value: 0 }, uTo: { value: 0 }, uMix: { value: 0 }, uTime: { value: 0 },
    uScatter: { value: reduced ? 0 : 1 }, uLung: { value: 0 }, uLight: { value: 0 }, uWave: { value: 0 }, uBoost: { value: 1.5 }, uInk: { value: 1 }, uCalm: { value: 1 }, uSpread: { value: 1 },
    uSize: { value: 40 }, uAlpha: { value: 0 }, uMouse: { value: new THREE.Vector2(99, 99) },
    uBase: { value: new THREE.Color() }, uAccent: { value: new THREE.Color() }, uDense: { value: 1 }, uShare: { value: 0.7 },
  };
  const material = new THREE.ShaderMaterial({
    uniforms, vertexShader: vertexShader(names), fragmentShader,
    transparent: true, depthWrite: false,
  });
  const points = new THREE.Points(geo, material);
  points.frustumCulled = false;
  const group = new THREE.Group();
  group.add(points);
  scene.add(group);

  let picture = null;
  if (photo?.image) {
    const texture = new THREE.CanvasTexture(photo.image);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = renderer.capabilities.getMaxAnisotropy();
    picture = new THREE.Mesh(
      new THREE.PlaneGeometry(HEIGHT * photo.w / photo.h, HEIGHT),
      new THREE.MeshBasicMaterial({ map: texture, transparent: true, opacity: 0, depthWrite: false }),
    );
    picture.position.z = 0.3; // level with the particles that gather into it
    picture.renderOrder = -1;
    group.add(picture);
  }

  const sheet = hubWords();
  const sheetMap = new THREE.CanvasTexture(sheet.canvas);
  sheetMap.colorSpace = THREE.SRGBColorSpace;
  sheetMap.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const words = new THREE.Mesh(
    new THREE.PlaneGeometry(sheet.width, sheet.height),
    new THREE.MeshBasicMaterial({ map: sheetMap, transparent: true, opacity: 0, depthWrite: false }),
  );
  words.renderOrder = 1; // over the particles
  words.visible = false;
  group.add(words);

  // glowing points on dark paper, inked points on light paper
  let light = false;
  function paint() {
    light = isLight();
    material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    uniforms.uBase.value.set(light ? '#3a342b' : '#d9d2c3');
    uniforms.uBoost.value = light ? 0.9 : 1.5;
    uniforms.uInk.value = light ? 1.4 : 1;
    uniforms.uShare.value = light ? 0.28 : 0.7; // on paper, colour reads cleaner than grey ink
    uniforms.uLight.value = light ? 1 : 0;
    words.material.color.set(light ? '#2b261d' : '#fff4c2');
  }
  paint();

  const mouse = new THREE.Vector2(), ndc = new THREE.Vector2(9, 9);
  const want = { index: 0, p: 0 };
  const accentA = new THREE.Color(), accentB = new THREE.Color();
  let baseSize = 40;
  let progress = null, halfW = 8, wide = true, lastW = 0, lastH = 0, side = keys[0].side;

  function resize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    wide = innerWidth >= 980;
    if (!wide || !w || (w === lastW && h === lastH)) return; // small screens size the renderer as they draw
    lastW = w; lastH = h;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    halfW = halfH * cam.aspect;
    baseSize = (small ? 36 : 44) * dpr * Math.min(1.35, Math.max(0.7, h / 850));
  }
  addEventListener('resize', resize);
  resize();

  if (matchMedia('(pointer: fine)').matches) {
    addEventListener('pointermove', (e) => ndc.set(e.clientX / innerWidth * 2 - 1, -(e.clientY / innerHeight * 2 - 1)), { passive: true });
    document.addEventListener('pointerleave', () => ndc.set(9, 9));
  }

  // on touch screens a sideways swipe over the portrait turns it; letting go brings it back to the front
  let swipeFrom = null, swipe = 0;
  const release = () => { swipeFrom = null; swipe = 0; };
  addEventListener('pointerdown', (e) => { if (e.pointerType === 'touch' && e.target.closest('.stage-gap')) swipeFrom = e.clientX; }, { passive: true });
  addEventListener('pointermove', (e) => { if (swipeFrom !== null) swipe = (e.clientX - swipeFrom) / innerWidth * 3; }, { passive: true });
  addEventListener('pointerup', release);
  addEventListener('pointercancel', release);
  const turn = new THREE.Vector2(); // how far the portrait is turned: x around the upright axis, y nodding

  const clock = new THREE.Timer();
  // ---------- small screens ----------
  // There the page scrolls on its own, and a canvas that tries to chase it always trails behind. So every
  // window gets its own picture, which is part of the page and scrolls with it. One hidden renderer paints
  // them all: each once, then only the one in view keeps moving.
  // Text without a window of its own (contact, tools, the reading parts of project pages) gets what a PC
  // shows there: the shape moving faintly behind the words, on the fixed canvas that is otherwise unseen.
  let panes = [], drawn = 0;
  let behindKey = null; // shape wanted behind the text now on screen
  let backKey = null, shown = false, hideAt = 0; // what the fixed canvas is showing
  const watch = new IntersectionObserver((entries) => entries.forEach((e) => {
    const pane = panes.find((p) => p.el === e.target);
    if (pane) pane.seen = e.isIntersecting ? e.intersectionRatio : 0;
  }), { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] });

  function setPanes(list) {
    panes.forEach((p) => { watch.unobserve(p.el); p.canvas.remove(); });
    panes = list.map(({ el, key }) => {
      const picture2d = document.createElement('canvas');
      el.append(picture2d);
      watch.observe(el);
      return { el, key, canvas: picture2d, seen: null, fresh: true }; // seen: not yet known
    });
  }

  // which window to paint now, if any
  function nextPane() {
    const fresh = panes.find((p) => p.fresh && p.seen !== null && p.el.clientWidth);
    if (fresh) return fresh;
    const inView = panes.reduce((best, p) => (p.seen > (best?.seen ?? 0.05) ? p : best), null);
    // the portrait is a still photograph once its finished frame has been painted
    if (inView?.still) return null;
    return inView;
  }

  function frame(now) {
    let pane = null, back = null, entry = null;
    if (!wide) {
      // The photograph first gathers from the whole screen, as on a PC: while it does, it is drawn on the
      // full-screen canvas over its window, and then handed to the window. Scrolling hands it over at once.
      const face = panes.find((p) => names[p.key.i] === 'portrait');
      if (face?.seen && scrollY < 10 && uniforms.uScatter.value >= 0.005) entry = face;
      canvas.classList.toggle('enter', !!entry);
      if (entry) { entry.fresh = true; shown = false; canvas.classList.remove('behind', 'fade'); }
    }
    if (!wide && !entry) {
      if (now - drawn < 30) return; // thirty a second is plenty, and leaves the phone time to scroll
      // never behind a window that is on screen, so there is no second, faint copy of any shape
      const wanted = panes.every((p) => p.seen !== null && p.seen < 0.08) ? behindKey : null;
      // the canvas is free for painting windows only while it cannot be seen
      if (!shown) pane = panes.find((p) => p.fresh && p.seen !== null && p.el.clientWidth) ?? null;
      if (!pane) {
        if (wanted) {
          backKey = wanted; shown = true; hideAt = 0;
          canvas.classList.add('behind', 'fade');
        } else if (shown) {
          if (!hideAt) { hideAt = now + 450; canvas.classList.remove('behind'); } // keeps moving while it fades
          else if (now > hideAt) shown = false;
        }
        if (shown) back = backKey;
        else pane = nextPane();
      }
      if (!pane && !back) return; // nothing on screen to draw
      drawn = now;
    }
    // a window out of sight is painted already assembled
    const scatterNow = uniforms.uScatter.value;
    if (pane && !pane.seen) uniforms.uScatter.value = 0;
    clock.update(now);
    const dt = Math.min(clock.getDelta(), 1); // real elapsed time, so slow devices still keep up
    const time = reduced ? 0 : clock.getElapsed();
    const ease = 1 - Math.exp(-dt * (reduced ? 40 : 4));

    // a running position along the page keeps the morph smooth even when scrolling fast
    const target = want.index + want.p;
    progress = progress === null ? target : progress + (target - progress) * ease;
    const at = Math.min(keys.length - 1, Math.max(0, Math.ceil(progress - 1e-4)));
    let to = keys[at], from = keys[Math.max(0, at - 1)];
    let mix = at === 0 ? 0 : Math.min(1, Math.max(0, progress - (at - 1)));
    if (bridge) { // a new page: the particles travel from the old shape straight into the new one
      bridge.t = Math.min(1, bridge.t + dt / (reduced ? 0.01 : 1.2));
      to = mix < 0.5 ? from : to;
      from = bridge.from;
      mix = THREE.MathUtils.smoothstep(bridge.t, 0, 1);
      if (bridge.t === 1) bridge = null;
    }
    const still = (entry ?? pane)?.key ?? back; // on small screens one shape is drawn as it is, without morphing
    if (still) {
      bridge = null;
      from = to = still;
      mix = 0;
    }
    showing = mix < 0.5 ? from : to;
    const blend = (a, b) => THREE.MathUtils.lerp(a, b, mix);

    uniforms.uFrom.value = from.i;
    uniforms.uTo.value = to.i;
    uniforms.uMix.value = mix;
    uniforms.uTime.value = time;
    uniforms.uAccent.value.copy(accentA.set(accentFor(from.accent)).lerp(accentB.set(accentFor(to.accent)), mix));
    const lung = names.indexOf('lungs');
    uniforms.uLung.value = blend(from.i === lung ? 1 : 0, to.i === lung ? 1 : 0);

    let x = 0, y = 0, scale, alpha, apparent;
    if (wide) {
      side += (blend(from.side, to.side) - side) * ease;
      x = side * halfW * 0.48;
      const tight = innerWidth < 1300; // small laptops: keep the shape clear of the text column
      x = side * halfW * (tight ? 0.55 : 0.48);
      scale = Math.min(1, halfW / 8.6) * 1 * (tight ? 0.82 : 1);
      alpha = blend(from.dim, to.dim) * 0.95;
      // keep the whole portrait inside the right edge of the screen
      const faceShare = blend(names[from.i] === 'portrait' ? 1 : 0, names[to.i] === 'portrait' ? 1 : 0);
      scale *= 1 + 0.2 * faceShare; // the face is the point of the page: show it large
      x = THREE.MathUtils.lerp(x, Math.min(x, halfW - 3.1 * scale), faceShare);
      if (from.side * to.side < 0) alpha *= 0.15 + 0.85 * Math.min(1, side * side); // fade while crossing over the text
    } else {
      const box = pane ? pane.el : canvas;
      let w = box.clientWidth, h = box.clientHeight;
      if (w !== lastW || h !== lastH) {
        lastW = w; lastH = h;
        renderer.setSize(w, h, false);
        cam.aspect = w / h;
        cam.updateProjectionMatrix();
        halfW = halfH * cam.aspect;
      }
      scale = Math.min(halfW / 4.1, (2 * halfH) / 6.2);
      if (names[to.i] === 'funnel') scale *= 0.94; // the tallest shape
      // Behind words: the airy globe shows as strongly as on a PC (a phone has fewer points, so on black
      // they need more light); the solid shapes stay faint, so the text over them is easy to read
      if (pane || entry) alpha = 0.95;
      else if (names[back.i] === 'globe') alpha = light ? 0.3 : 0.75;
      else alpha = Math.min(back.dim, light ? 0.17 : 0.24) * 0.95;
      if (entry) { // the same size and place as in its window, on the larger canvas
        const r = entry.el.getBoundingClientRect(), tall = h;
        h = r.height;
        scale = Math.min(halfH * r.width / r.height / 4.1, (2 * halfH) / 6.2) * h / tall;
        x = ((r.left + r.width / 2) / w * 2 - 1) * halfW;
        y = (1 - (r.top + r.height / 2) / tall * 2) * halfH;
        apparent = scale * tall / innerHeight;
      } else apparent = scale * h / innerHeight; // how big the shape really is on screen, which sets the point size
      baseSize = 36 * dpr * Math.min(1.35, Math.max(0.7, innerHeight / 850));
    }
    uniforms.uCalm.value = back && names[back.i] !== 'globe' ? 0.15 : 1;
    uniforms.uSpread.value = entry ? 2.4 : 1; // drawn small on a tall screen, so thrown further to fill it
    group.position.set(x, y, 0);
    group.scale.setScalar(scale);
    apparent ??= scale;
    uniforms.uSize.value = baseSize * (light ? 0.4 + 0.6 * apparent : 0.55 + 0.45 * apparent); // smaller shapes get finer points
    // shapes drawn with lines pack points tightly and would burn out to white when glowing
    const dense = THREE.MathUtils.lerp(DENSE[names[from.i]] ?? 1, DENSE[names[to.i]] ?? 1, mix);
    uniforms.uDense.value = light ? dense * 1.15 : (1 + dense) / 2; // faint points vanish on black, so thin them less
    // When the face has arrived, the real photograph takes over and the particles step aside, so nothing
    // is drawn on top of it. Particles are only seen while it assembles or changes into another shape.
    const faceNow = blend(names[from.i] === 'portrait' ? 1 : 0, names[to.i] === 'portrait' ? 1 : 0);
    const follow = wide ? Math.min(1, ease * 2) : 1; // on small screens a picture is complete in one pass
    if (picture) {
      const arrived = THREE.MathUtils.smoothstep(faceNow, 0.75, 1) * (1 - THREE.MathUtils.smoothstep(uniforms.uScatter.value, 0.01, 0.2));
      const strength = 1;
      picture.material.opacity += (arrived * strength - picture.material.opacity) * follow;
      picture.visible = picture.material.opacity > 0.003;
      alpha *= 1 - arrived;
    }
    // the hub's words appear once the shape has formed, and fade with it when it sits behind page text
    const hubNow = blend(names[from.i] === 'hub' ? 1 : 0, names[to.i] === 'hub' ? 1 : 0);
    const written = THREE.MathUtils.smoothstep(hubNow, 0.7, 1) * (1 - THREE.MathUtils.smoothstep(uniforms.uScatter.value, 0.01, 0.2)) * Math.min(1, alpha / 0.8);
    words.material.opacity += (written - words.material.opacity) * follow;
    words.visible = words.material.opacity > 0.003;
    uniforms.uAlpha.value += (alpha - uniforms.uAlpha.value) * follow;

    mouse.lerp(ndc, Math.min(1, ease * 2));
    uniforms.uMouse.value.set(mouse.x * halfW, mouse.y * halfH);
    const calm = Math.abs(ndc.x) > 2 ? 0 : 1;
    // the portrait faces the visitor and turns only as they move it; every other shape sways to show its depth
    const face = names.indexOf('portrait');
    const flat = THREE.MathUtils.lerp(from.i === face ? 1 : 0, to.i === face ? 1 : 0, mix);
    // the photo keeps its true colours: glow (additive) would burn skin to white, so use plain blending while it is shown
    material.blending = light || flat > 0.5 ? THREE.NormalBlending : THREE.AdditiveBlending;
    const clamp = THREE.MathUtils.clamp;
    const scrolled = wide ? 0 : clamp(scrollY / innerHeight * 1.6, 0, 0.9); // on phones, scrolling turns it too
    const aimX = swipeFrom !== null ? clamp(swipe, -1.2, 1.2) : scrolled + calm * clamp((ndc.x - x / halfW) * 1.1, -1.1, 1.1);
    const aimY = calm * clamp((y / halfH - ndc.y) * 0.5, -0.5, 0.5);
    turn.x += (aimX - turn.x) * Math.min(1, ease * 2);
    turn.y += (aimY - turn.y) * Math.min(1, ease * 2);
    const faceCamera = -Math.atan2(x, cam.position.z); // cancels the side view caused by sitting off centre
    // the words in the Marketing Hub shape must stay readable, so it hardly turns
    const level = THREE.MathUtils.lerp(names[from.i] === 'hub' ? 0.15 : 1, names[to.i] === 'hub' ? 0.15 : 1, mix);
    group.rotation.y = THREE.MathUtils.lerp((Math.sin(time * 0.28) * 0.4 + mouse.x * 0.35 * calm) * level, 0, flat);
    group.rotation.x = THREE.MathUtils.lerp(-mouse.y * 0.18 * calm + 0.06, 0, flat);
    if (!pane) { renderer.render(scene, cam); return; }
    renderer.render(scene, cam);
    pane.still = names[pane.key.i] === 'portrait' && uniforms.uScatter.value < 0.005;
    uniforms.uScatter.value = scatterNow;
    if (pane.canvas.width !== canvas.width || pane.canvas.height !== canvas.height) {
      pane.canvas.width = canvas.width;
      pane.canvas.height = canvas.height;
    }
    const g = pane.canvas.getContext('2d');
    g.clearRect(0, 0, canvas.width, canvas.height);
    g.drawImage(canvas, 0, 0);
    pane.fresh = false;
  }
  renderer.setAnimationLoop(frame);

  // a turned phone needs its pictures painted again
  let paneWidth = innerWidth;
  addEventListener('resize', () => {
    if (innerWidth === paneWidth) return;
    paneWidth = innerWidth;
    panes.forEach((p) => { p.fresh = true; });
  });

  addEventListener('themechange', () => {
    paint();
    panes.forEach((p) => { p.fresh = true; });
    if (wide) renderer.render(scene, cam);
  });

  return {
    setKeys(next) {
      bridge = { from: showing, t: 0 };
      behindKey = null;
      keys = next;
      progress = null;
      Object.assign(want, { index: 0, p: 0 });
    },
    // index: section being left, p: how far towards the next one. setPanes: the windows of small screens
    set(index, p) { resize(); Object.assign(want, { index, p }); },
    setPanes,
    behind(key) { behindKey = key; },
    assemble() { gsap.to(uniforms.uScatter, { value: 0, duration: 2.2, ease: 'expo.out' }); },
    wave() { gsap.fromTo(uniforms.uWave, { value: 0.001 }, { value: 1, duration: 1.6, ease: 'power2.out', onComplete: () => { uniforms.uWave.value = 0; } }); },
  };
}
