import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigationType } from 'react-router-dom';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Header from './components/Header.jsx';
import Loader from './components/Loader.jsx';
import Home from './pages/Home.jsx';
import Aalvira from './pages/Aalvira.jsx';
import Erp from './pages/Erp.jsx';
import Website from './pages/Website.jsx';
import Vision from './pages/Vision.jsx';
import Marketing from './pages/Marketing.jsx';
import Research from './pages/Research.jsx';
import site from './site.json';
import { reduced } from './lib/env.js';
import { jumpTo, lenis, scrollToEl, scrollToTop } from './lib/scroll.js';
import { assemble, followPage, wave } from './lib/stage.js';
import { animatePage } from './lib/animate.js';
import { fitSections } from './lib/fit.js';
import { initPointer, resetCursor } from './lib/pointer.js';
import { initTheme } from './theme.js';
import { loadPortrait } from './lib/portrait.js';

const pages = { Home, Aalvira, Erp, Website, Vision, Marketing, Research };
const LEAVE = reduced ? 0 : 220; // matches the fade of <main> in style.css

export default function App() {
  const location = useLocation();
  const navigation = useNavigationType();
  const [shown, setShown] = useState(location); // the page on screen, which trails the URL while fading out
  const leaving = location.pathname !== shown.pathname;
  const [fonts, setFonts] = useState(false);
  const [photo, setPhoto] = useState(false);
  const [intro] = useState(() => !reduced && document.documentElement.classList.contains('first'));
  const [revealed, setRevealed] = useState(false);
  const [curtain, setCurtain] = useState(true);
  const [menu, setMenu] = useState(false);
  const main = useRef(null);
  const scrolled = useRef(new Map()); // where each history entry was left, for the back button
  const firstPage = useRef(true);
  const ready = fonts && (!intro || revealed);
  const reveal = useCallback(() => setRevealed(true), []);
  const lift = useCallback(() => { document.documentElement.classList.remove('first'); setCurtain(false); }, []);

  useEffect(() => {
    initTheme({ onWave: wave });
    initPointer();
    sessionStorage.setItem('seen', '1');
    if (!intro) document.documentElement.classList.remove('first');
    // show the words as soon as the display font is in (never wait long for it)
    Promise.race([
      document.fonts.load('800 100px "Bricolage Grotesque Variable"'),
      new Promise((r) => setTimeout(r, 2500)),
    ]).finally(() => setFonts(true));
    // the 3D scene is built from the portrait, so it waits for the photo however long that takes
    loadPortrait().finally(() => setPhoto(true));
  }, [intro]);

  // fade the old page out, then swap
  useEffect(() => {
    if (!leaving) {
      if (location.key !== shown.key) setShown(location);
      return undefined;
    }
    setMenu(false);
    scrolled.current.set(shown.key, scrollY);
    const timer = setTimeout(() => setShown(location), LEAVE);
    return () => clearTimeout(timer);
  }, [location, leaving, shown]);

  // dress the document for the new page and put the scroll where it belongs, before it is painted
  useLayoutEffect(() => {
    const page = site.find((p) => p.path === shown.pathname) ?? site[0];
    document.body.classList.add(page.className);
    document.title = page.title.replaceAll('&amp;', '&');
    document.querySelector('meta[name="description"]')?.setAttribute('content', page.description);
    resetCursor();
    if (!firstPage.current) {
      jumpTo(navigation === 'POP' ? scrolled.current.get(shown.key) ?? 0 : 0);
      main.current.focus({ preventScroll: true });
    }
    firstPage.current = false;
    return () => document.body.classList.remove(page.className);
  }, [shown.pathname]);

  // size the sections first: the particles and the scroll animations read their positions
  useLayoutEffect(() => (fonts ? fitSections(main.current) : undefined), [shown.pathname, fonts]);

  useLayoutEffect(() => (fonts && photo ? followPage(main.current) : undefined), [shown.pathname, fonts, photo]);

  useLayoutEffect(() => { if (ready && photo) assemble(); }, [shown.pathname, ready, photo]);

  useLayoutEffect(() => {
    if (!ready) return undefined;
    const stop = animatePage(main.current);
    ScrollTrigger.refresh();
    if (location.hash.length > 1) document.querySelector(location.hash)?.scrollIntoView();
    return stop;
  }, [shown.pathname, ready]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menu);
    if (menu || (intro && !revealed)) lenis?.stop();
    else lenis?.start();
  }, [menu, intro, revealed]);

  useEffect(() => {
    const key = (e) => { if (e.key === 'Escape') setMenu(false); };
    // in-page anchors scroll smoothly; a link to the page you are already on goes back to its top
    const click = (e) => {
      const a = e.target.closest('a[href]');
      if (!a || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
      const href = a.getAttribute('href');
      if (href.startsWith('#')) {
        e.preventDefault();
        setMenu(false);
        if (href === '#top') return scrollToTop();
        const el = document.querySelector(href);
        if (el) scrollToEl(el);
      } else if (a.origin === window.location.origin && a.pathname === window.location.pathname && !a.hash) {
        scrollToTop();
      }
      return undefined;
    };
    addEventListener('keydown', key);
    document.addEventListener('click', click);
    return () => { removeEventListener('keydown', key); document.removeEventListener('click', click); };
  }, []);

  return (
    <>
      {intro && curtain && fonts && <Loader onReveal={reveal} onGone={lift} />}
      {intro && !fonts && <div className="loader" aria-hidden="true"></div>}
      <canvas id="gl" aria-hidden="true"></canvas>
      <div className="grain" aria-hidden="true"></div>
      <div className="cursor" aria-hidden="true"><span></span></div>
      <div className="progress" aria-hidden="true"></div>
      <Header open={menu} onToggle={() => setMenu(!menu)} onChoose={() => setMenu(false)} />
      <main ref={main} tabIndex={-1} className={!ready || leaving ? 'out' : ''}>
        <Routes location={shown}>
          {site.map((p) => {
            const Page = pages[p.name];
            return <Route key={p.path} path={p.path} element={<Page key={p.path} />} />;
          })}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}
