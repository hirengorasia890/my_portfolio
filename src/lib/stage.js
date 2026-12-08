import { createScene, SHAPES } from '../scene.js';
import { portrait } from './portrait.js';
import { reduced } from './env.js';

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

  // small screens: each empty window gets its own picture of its section's shape
  scene?.setPanes([...main.querySelectorAll('.stage-gap')].map((el) => ({ el, key: keys[sections.indexOf(el.closest('[data-shape]'))] })));
  const progress = document.querySelector('.progress'), header = document.querySelector('.top');

  const update = () => {
    const vh = innerHeight;
    let from = 0, p = 0;
    // the shape morphs while the next section's top travels from the bottom of the screen upwards
    for (let i = 1; i < sections.length; i++) {
      const t = Math.min(1, Math.max(0, (vh * 0.75 - sections[i].getBoundingClientRect().top) / (vh * 0.5)));
      if (t > 0) { from = i - 1; p = t; }
    }
    scene?.set(from, p);
    // small screens: text with no window of its own has its section's shape behind it, as on a PC
    const reading = sections.find((s) => { const r = s.getBoundingClientRect(); return r.top <= vh / 2 && r.bottom > vh / 2; });
    const plain = reading && reading.dataset.shape !== 'portrait' && !reading.querySelector('.stage-gap');
    scene?.behind(plain ? keys[sections.indexOf(reading)] : null);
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
