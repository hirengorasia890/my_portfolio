// On wide screens every section is one screen. Where a section's content is taller than that, it is
// scaled down until it fits. The column keeps its width, so the text reflows into fewer lines.
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const COLUMNS = '.hero > .col, .project > .col, .block > .col';
const HEADER = 80; // the fixed header
const SMALLEST = 0.6; // never so small that it can't be read

export function fitSections(main) {
  const fit = () => {
    for (const col of main.querySelectorAll(COLUMNS)) {
      col.style.zoom = '';
      col.style.maxWidth = '';
      if (innerWidth < 980) continue; // phones and tablets simply scroll
      if (col.querySelector('.journey')) continue; // numbered steps keep their full size
      const room = innerHeight - HEADER - 24;
      const width = col.offsetWidth;
      for (let z = 0.97; z >= SMALLEST && col.getBoundingClientRect().height > room; z -= 0.03) {
        col.style.zoom = z.toFixed(2);
        col.style.maxWidth = `${width / z}px`;
      }
    }
  };
  let timer;
  let width = innerWidth;
  const again = () => { clearTimeout(timer); timer = setTimeout(() => { fit(); ScrollTrigger.refresh(); }, 150); };
  // a phone's address bar sliding away is also a "resize": only a change of width matters there
  const resized = () => { if (innerWidth >= 980 || innerWidth !== width) again(); width = innerWidth; };
  fit();
  document.fonts.ready.then(again);
  addEventListener('resize', resized);
  return () => { clearTimeout(timer); removeEventListener('resize', resized); };
}
