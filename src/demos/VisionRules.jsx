import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const data = {
  allowed: ['Staff member', 'allowed', 'Verified and authorised. Marked in green, with entry recorded.'],
  denied: ['Not eligible', 'denied', 'Recognised but not authorised. Marked in red with an unambiguous label.'],
  blacklisted: ['Blacklisted', 'blacklisted', 'An immediate alert is raised, with a screenshot preserved as evidence.'],
  unknown: ['Unknown visitor', 'unknown', 'No match found. Marked in amber for a manual check.'],
};

export default function VisionRules() {
  const root = useRef(null);
  const [rule, setRule] = useState('allowed');
  const [, label, text] = data[rule];

  useEffect(() => {
    const tl = gsap.timeline()
      .fromTo(root.current.querySelector('.box'), { scale: 1.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'expo.out' }, 0)
      .fromTo(root.current.querySelector('.verdict'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0);
    return () => tl.kill();
  }, [rule]);

  return (
    <div className="rules reveal" data-state={rule} ref={root}>
      <div className="rule-pick" role="group" aria-label="Who arrives">
        {Object.entries(data).map(([key, [name]]) => <button type="button" key={key} className={key === rule ? 'on' : ''} aria-pressed={key === rule} onClick={() => setRule(key)}>{name}</button>)}
      </div>
      <div className="feed"><div className="face"><span className="box"><b>{label}</b></span><div className="scanline"></div></div><div className="verdict" aria-live="polite"><strong>{label}</strong><p>{text}</p></div></div>
      <p className="mono">An illustration of the rule logic, not live recognition.</p>
    </div>
  );
}
