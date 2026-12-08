// Light and dark mode. Follows the device until the visitor presses the switch;
// if the device theme changes later, the site follows the device again.
const root = document.documentElement;
const device = matchMedia('(prefers-color-scheme: light)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

// accent colours are authored for dark mode; these are their readable light-mode partners
const LIGHT = {
  '#ff5a1f': '#d9480f', '#ff9a2e': '#b85c00', '#c6f24e': '#4a7a0c', '#4d9bff': '#1a5fd0',
  '#35e0c2': '#0b7d6b', '#ffd23f': '#8f6400', '#ff4d5e': '#cc1f3a',
};

export const isLight = () => root.dataset.theme === 'light';
export const accentFor = (hex) => (isLight() ? LIGHT[hex] || hex : hex);

const store = {
  get: () => { try { return localStorage.getItem('theme'); } catch { return null; } },
  set: (v) => { try { v ? localStorage.setItem('theme', v) : localStorage.removeItem('theme'); } catch { /* private mode */ } },
};

export function initTheme({ onWave } = {}) {
  const button = document.querySelector('.theme-btn');

  function paint(theme) {
    root.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'light' ? '#f1ece0' : '#0c0b09');
    button.setAttribute('aria-label', `Switch to ${theme === 'light' ? 'dark' : 'light'} mode`);
    dispatchEvent(new Event('themechange'));
  }

  function change(theme) {
    if (theme === root.dataset.theme) return;
    if (reduced) return paint(theme);
    const r = button.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const burst = () => {
      onWave?.();
      const ring = document.createElement('div');
      ring.className = 'theme-ring';
      ring.style.cssText = `left:${x}px;top:${y}px`;
      document.body.append(ring);
      ring.animate([{ transform: 'translate(-50%,-50%) scale(0)', opacity: 1 }, { transform: `translate(-50%,-50%) scale(${radius / 50})`, opacity: 0 }],
        { duration: 1000, easing: 'cubic-bezier(.76,0,.24,1)' }).onfinish = () => ring.remove();
    };
    if (!document.startViewTransition) {
      root.classList.add('theme-fade');
      paint(theme);
      burst();
      return void setTimeout(() => root.classList.remove('theme-fade'), 800);
    }
    // the new theme opens as a growing circle from the switch, while the old page sinks back
    const transition = document.startViewTransition(() => paint(theme));
    transition.ready.then(() => {
      const timing = { duration: 1000, easing: 'cubic-bezier(.76,0,.24,1)' };
      root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] }, { ...timing, pseudoElement: '::view-transition-new(root)' });
      root.animate({ transform: ['scale(1)', 'scale(.94)'], filter: ['blur(0px)', 'blur(6px)'] }, { ...timing, pseudoElement: '::view-transition-old(root)' });
    }).catch(() => {});
    transition.finished.finally(burst);
  }

  button.addEventListener('click', () => {
    const next = isLight() ? 'dark' : 'light';
    store.set(next === (device.matches ? 'light' : 'dark') ? null : next);
    change(next);
  });
  device.addEventListener('change', () => { store.set(null); change(device.matches ? 'light' : 'dark'); });
  addEventListener('storage', (e) => { if (e.key === 'theme') change(e.newValue || (device.matches ? 'light' : 'dark')); });
  paint(root.dataset.theme || 'dark');
}
