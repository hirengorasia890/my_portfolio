import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Smote() {
  const canvas = useRef(null);
  const state = useRef({ p: 0 });
  const redraw = useRef(() => {});
  const [balanced, setBalanced] = useState(false);

  useEffect(() => {
    const c = canvas.current;
    const g = c.getContext('2d');
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const cloud = (cx, count, s) => Array.from({ length: count }, () => {
      const a = rnd() * Math.PI * 2, r = Math.sqrt(rnd()) * s;
      return [cx + Math.cos(a) * r, 0.47 + Math.sin(a) * r * 1.5];
    });
    const major = cloud(0.28, 90, 0.2), minor = cloud(0.73, 14, 0.18);
    const synth = Array.from({ length: 76 }, (_, i) => {
      const a = minor[i % minor.length];
      const near = minor.filter((p) => p !== a).sort((p, q) => Math.hypot(p[0] - a[0], p[1] - a[1]) - Math.hypot(q[0] - a[0], q[1] - a[1]));
      const b = near[(rnd() * 4) | 0], t = rnd();
      return { from: a, to: [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] };
    });
    function draw() {
      const css = getComputedStyle(c), ink = css.getPropertyValue('--paper'), hot = css.getPropertyValue('--hot');
      const w = c.clientWidth, h = c.clientHeight, k = Math.min(devicePixelRatio, 2);
      if (!w) return;
      c.width = w * k; c.height = h * k; g.scale(k, k);
      const dot = ([x, y], color, ring) => {
        g.beginPath(); g.arc(x * w, y * h, 3.4, 0, 7);
        if (ring) { g.strokeStyle = color; g.lineWidth = 1.4; g.stroke(); } else { g.fillStyle = color; g.fill(); }
      };
      major.forEach((p) => dot(p, ink));
      synth.forEach((s, i) => {
        const t = Math.max(0, Math.min(1, state.current.p * 1.8 - (i / synth.length) * 0.8));
        if (t > 0) dot([s.from[0] + (s.to[0] - s.from[0]) * t, s.from[1] + (s.to[1] - s.from[1]) * t], hot, true);
      });
      minor.forEach((p) => dot(p, hot));
      g.font = '11px "JetBrains Mono Variable", monospace';
      g.fillStyle = css.getPropertyValue('--muted');
      g.fillText('majority class', 4, h - 6);
      g.textAlign = 'right';
      g.fillText('minority class', w - 4, h - 6);
      g.textAlign = 'left';
    }

    redraw.current = draw;
    const watch = new ResizeObserver(draw);
    watch.observe(c);
    addEventListener('themechange', draw);
    return () => { watch.disconnect(); removeEventListener('themechange', draw); gsap.killTweensOf(state.current); };
  }, []);

  function toggle() {
    setBalanced(!balanced);
    gsap.to(state.current, { p: balanced ? 0 : 1, duration: 1.6, ease: 'power2.inOut', overwrite: true, onUpdate: () => redraw.current() });
  }

  return (
    <div className="smote reveal"><canvas ref={canvas} height="260" aria-label="Illustration of SMOTE adding synthetic samples to a small class"></canvas><div><p className="mono">How SMOTE works (illustration)</p><p>It synthesises new samples between genuine neighbours in the minority class, so the model can no longer overlook it.</p><button type="button" className="btn" onClick={toggle}>{balanced ? 'Reset' : 'Restore class balance'}</button></div></div>
  );
}
