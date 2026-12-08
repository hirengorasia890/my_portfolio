import gsap from 'gsap';
import { fine, reduced } from './env.js';

let cursor;
export function resetCursor() {
  if (!cursor) return;
  cursor.classList.remove('big', 'label');
  cursor.firstElementChild.textContent = '';
}

// follows whichever matching element is under the pointer, on any page
function follow(selector, move, leave) {
  let active = null;
  const release = () => { if (active) leave(active); active = null; };
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest?.(selector) ?? null;
    if (el !== active) release();
    active = el;
    if (el) move(el, e);
  });
  document.documentElement.addEventListener('pointerleave', release);
}

// cursor, magnetic buttons, 3D tilt (mouse only)
export function initPointer() {
  if (!fine || reduced || cursor) return;
  document.body.classList.add('has-cursor');
  cursor = document.querySelector('.cursor');
  const x = gsap.quickTo(cursor, 'x', { duration: 0.08, ease: 'power2' });
  const y = gsap.quickTo(cursor, 'y', { duration: 0.08, ease: 'power2' });
  addEventListener('pointermove', (e) => { x(e.clientX); y(e.clientY); cursor.classList.add('seen'); });
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest('a, button, input, [data-cursor]');
    cursor.classList.toggle('big', !!t);
    cursor.classList.toggle('off', !!t?.closest('.btn, .pill, .vs-switch')); // buttons use the hand pointer, so their words stay readable
    const label = t?.closest('[data-cursor]')?.dataset.cursor || '';
    cursor.classList.toggle('label', !!label);
    cursor.firstElementChild.textContent = label;
  });
  follow('[data-magnetic]', (el, e) => {
    const r = el.getBoundingClientRect();
    gsap.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.2, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.3 });
  }, (el) => gsap.to(el, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.35)' }));
  follow('.tilt, .value-grid article, .stats > div', (el, e) => {
    const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${px * 100}%`);
    el.style.setProperty('--my', `${py * 100}%`);
    gsap.to(el, { rotateY: (px - 0.5) * 10, rotateX: (0.5 - py) * 9, transformPerspective: 900, duration: 0.4 });
  }, (el) => gsap.to(el, { rotateY: 0, rotateX: 0, duration: 0.9, ease: 'elastic.out(1, 0.4)' }));
}
