import { createScene, SHAPES } from '../scene.js';
import { portrait } from './portrait.js';
import { narrow, reduced } from './env.js';

let scene;
export const wave = () => scene?.wave();
export const assemble = () => scene?.assemble();

// Connects the page now on screen to the 3D stage. The canvas and particles live on
// between pages, so a new page only hands over its list of shapes.
export function followPage(main) {
  const sections = [...main.querySelectorAll('[data-shape]')];
  const keys = sections.map((s) => ({
    i: SHAPES.indexOf(s.dataset.shape),
    side: +s.dataset.side,
    dim: +(s.dataset.dim ?? 1),
    accent: s.dataset.accent,
  }));
  if (scene === undefined) scene = createScene(document.querySelector('#gl'), { keys, photo: portrait, reduced });
  else scene?.setKeys(keys);

  const gaps = [...main.querySelectorAll('.stage-gap')];
  const progress = document.querySelector('.progress'), header = document.querySelector('.top');

  const update = () => {
    const vh = innerHeight;
    let from = 0, p = 0;
    // the shape morphs while the next section's top travels from the bottom of the screen upwards
    for (let i = 1; i < sections.length; i++) {
      const t = Math.min(1, Math.max(0, (vh * 0.75 - sections[i].getBoundingClientRect().top) / (vh * 0.5)));
      if (t > 0) { from = i - 1; p = t; }
    }
    // on small screens the shape lives in its own empty window and scrolls with it
    let anchor = null;
    if (narrow.matches) {
      let best = 0;
      for (const gap of gaps) {
        const r = gap.getBoundingClientRect();
        const seen = (Math.min(r.bottom, vh) - Math.max(r.top, 0)) / r.height;
        if (seen > best) { best = seen; anchor = { center: (r.top + r.height / 2) / vh, height: r.height / vh, seen, section: sections.indexOf(gap.closest('[data-shape]')) }; }
      }
    }
    // the window on screen always holds its own section's shape, never a half-finished mix
    if (anchor && anchor.section >= 0 && anchor.seen > 0.25) { from = anchor.section; p = 0; }
    scene?.set(from, p, anchor);
    const max = document.documentElement.scrollHeight - vh;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    header.classList.toggle('solid', scrollY > 30);
  };

  addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  const grown = new ResizeObserver(update);
  grown.observe(main);
  update();
  return () => { removeEventListener('scroll', update); removeEventListener('resize', update); grown.disconnect(); };
}
