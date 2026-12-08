import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { fine, reduced } from './env.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

// smooth scroll (mouse devices; touch keeps native scrolling)
export let lenis;
if (!reduced && fine) {
  lenis = new Lenis({ lerp: 0.09 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}

export const scrollToEl = (el) => (lenis ? lenis.scrollTo(el, { duration: 1.4 }) : el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' }));
export const scrollToTop = () => (lenis ? lenis.scrollTo(0) : scrollTo(0, 0));

// no animation: used right after the page content has been swapped
export function jumpTo(y) {
  if (!lenis) return scrollTo(0, y);
  lenis.resize();
  lenis.scrollTo(y, { immediate: true, force: true });
}
