import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { lenis } from './scroll.js';
import { narrow, reduced } from './env.js';

// All scroll animation for one page. Returns the function that removes it again.
export function animatePage(main) {
  const $ = (s) => main.querySelector(s);
  const $$ = (s) => [...main.querySelectorAll(s)];

  if (reduced) {
    $$('[data-count]').forEach((el) => { el.textContent = el.dataset.count; });
    $$('.compare, .journey li').forEach((el) => el.classList.add('lit'));
    return () => {};
  }

  const ctx = gsap.context(() => {
    if ($('.hero .c')) gsap.from($$('.hero .c'), { yPercent: 115, rotate: 6, duration: 1, ease: 'expo.out', stagger: { amount: 0.7 } });
    if ($('.hero .reveal')) gsap.from($$('.hero .reveal'), { y: 24, opacity: 0, duration: 0.8, delay: 0.35, stagger: 0.09, clearProps: 'all' });

    $$('h2').forEach((h) => gsap.from(h.querySelectorAll('.c'), {
      yPercent: 115, opacity: 0, duration: 0.8, ease: 'expo.out', stagger: { amount: 0.5 },
      scrollTrigger: { trigger: h, start: 'top 92%' },
    }));
    $$('.reveal').filter((el) => !el.closest('.hero')).forEach((el) => gsap.from(el, {
      y: 44, opacity: 0, duration: 0.9, ease: 'power3.out', clearProps: 'transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 94%' },
    }));
    // word by word as you scroll: on a phone this repaints the paragraph all the way, so it is left whole
    if ($('[data-words]') && !narrow.matches) gsap.fromTo($$('.statement .word'), { opacity: 0.28 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: $('.statement .big-text'), start: 'top 92%', end: 'center 58%', scrub: true },
    });
    $$('.num').forEach((el) => gsap.fromTo(el, { yPercent: 30 }, { yPercent: -30, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } }));
    if ($('.browser')) gsap.fromTo($('.browser-view img'), { scale: 1.15 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: $('.browser'), start: 'top bottom', end: 'center center', scrub: true } });
    $$('.journey li, .compare').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 80%', onEnter: () => el.classList.add('lit') }));
    $$('[data-count]').forEach((el) => {
      const o = { v: 0 }, dec = +(el.dataset.dec || 0);
      gsap.to(o, { v: +el.dataset.count, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 95%' }, onUpdate: () => { el.textContent = o.v.toFixed(dec); } });
    });

    // marquees speed up with scroll velocity
    const rows = [...$$('.marquee-track').map((el) => ({ el, dir: -1 })), ...$$('.tool-row').map((el) => ({ el, dir: +el.dataset.dir }))];
    if (!rows.length) return undefined;
    const copies = [];
    rows.forEach((r) => {
      const originals = [...r.el.children];
      for (let n = 0; n < 2; n++) originals.forEach((child) => copies.push(r.el.appendChild(child.cloneNode(true))));
      r.x = 0;
    });
    // measured only when a row changes size: asking every frame forces the browser to lay the page out again
    const sizes = new ResizeObserver(() => rows.forEach((r) => { r.third = r.el.scrollWidth / 3; }));
    rows.forEach((r) => { r.third = r.el.scrollWidth / 3; sizes.observe(r.el); });
    document.fonts.ready.then(() => rows.forEach((r) => { r.third = r.el.scrollWidth / 3; }));
    const tick = (_, ms) => {
      const v = Math.abs(lenis?.velocity || 0);
      rows.forEach((r) => {
        const { third } = r;
        if (!third) return;
        r.x += r.dir * (0.045 + v * 0.01) * Math.min(ms, 50);
        r.x = ((r.x % third) - third) % third;
        r.el.style.transform = `translate3d(${r.x}px,0,0)`;
      });
    };
    gsap.ticker.add(tick);
    return () => { sizes.disconnect(); gsap.ticker.remove(tick); copies.forEach((c) => c.remove()); };
  }, main);

  return () => ctx.revert();
}
