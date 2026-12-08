import { memo, useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';

const roles = ['Automation that nurtures revenue', 'Systems with a single source of truth', 'Vision that identifies', 'Research published by IEEE'];

// opening sequence: counts to 100 while the name is written on screen (first visit only)
function Loader({ onReveal, onGone }) {
  const box = useRef(null);

  useLayoutEffect(() => {
    const el = box.current;
    const n = { v: 0 };
    let timeline;
    const ctx = gsap.context(() => {
      const count = el.querySelector('#count'), bar = el.querySelector('.l-bar');
      timeline = gsap.timeline({ onComplete: onGone })
        .to(n, { v: 100, duration: 3.4, ease: 'power1.inOut', onUpdate: () => { count.textContent = Math.round(n.v); bar.style.transform = `scaleX(${n.v / 100})`; } }, 0)
        .to('.l-rule', { scaleX: 1, duration: 1.2, ease: 'expo.inOut', stagger: 0.12 }, 0.05)
        .to('.l-name > span > i', { y: 0, duration: 1.1, ease: 'expo.out', stagger: 0.18 }, 0.35)
        .fromTo('.l-presents', { opacity: 0, letterSpacing: '0.35em' }, { opacity: 1, letterSpacing: '0em', duration: 1.1, ease: 'expo.out' }, 1.15);
      roles.slice(1).forEach((_, i) => timeline.to('.l-role > div', { yPercent: (-100 * (i + 1)) / roles.length, duration: 0.35, ease: 'expo.inOut' }, 1.45 + i * 0.65));
      timeline.to('.l-center', { y: -60, opacity: 0, duration: 0.55, ease: 'power3.in' }, 3.55)
        .to(el, { yPercent: -100, duration: 0.85, ease: 'expo.inOut' }, 3.85)
        .add(onReveal, 4.2); // the page starts moving while the curtain is still lifting
    }, el);
    // a tap or key press skips ahead
    const skip = () => { if (timeline.time() < 3.5) timeline.seek(3.5); };
    el.addEventListener('pointerdown', skip);
    addEventListener('keydown', skip);
    return () => { el.removeEventListener('pointerdown', skip); removeEventListener('keydown', skip); ctx.revert(); };
  }, [onReveal, onGone]);

  return (
    <div className="loader" aria-hidden="true" ref={box}>
      <div className="l-top"><span>Portfolio 2026</span><span>Kutch, Gujarat, India</span></div>
      <div className="l-center">
        <i className="l-rule"></i>
        <p className="l-name"><span><i>Hiren</i></span><span><i><em>Gorasia</em></i></span></p>
        <i className="l-rule"></i>
        <p className="l-presents">presenting selected work</p>
        <div className="l-role"><div>{roles.map((r) => <span key={r}>{r}</span>)}</div></div>
      </div>
      <div className="l-bottom"><span>AI/ML &amp; software engineer</span><span className="l-count"><span id="count">0</span></span></div>
      <i className="l-bar"></i>
    </div>
  );
}

export default memo(Loader);
