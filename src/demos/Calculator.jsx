import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const fields = [
  { key: 'leads', label: 'Monthly lead volume', min: 20, max: 1000, step: 10 },
  { key: 'touches', label: 'Touchpoints per lead', min: 1, max: 8, step: 1 },
  { key: 'minutes', label: 'Minutes per manual touchpoint', min: 2, max: 20, step: 1 },
];

export default function Calculator() {
  const [value, setValue] = useState({ leads: 200, touches: 4, minutes: 6 });
  const [shown, setShown] = useState(0);
  const counter = useRef({ h: 0 });
  const target = (value.leads * value.touches * value.minutes) / 60;

  useEffect(() => {
    const tween = gsap.to(counter.current, { h: target, duration: 0.6, onUpdate: () => setShown(counter.current.h) });
    return () => tween.kill();
  }, [target]);

  return (
    <div className="calc reveal">
      <div>
        <h3>What is manual follow-up costing your business?</h3>
        {fields.map((f) => (
          <label key={f.key}>{f.label} <output>{value[f.key]}</output>
            <input type="range" min={f.min} max={f.max} step={f.step} value={value[f.key]}
              style={{ '--fill': `${((value[f.key] - f.min) / (f.max - f.min)) * 100}%` }}
              onChange={(e) => setValue({ ...value, [f.key]: Number(e.target.value) })} />
          </label>
        ))}
      </div>
      <div className="calc-out"><p className="mono">Monthly effort spent on follow-ups</p><strong id="hours">{Math.round(shown).toLocaleString('en-IN')}</strong><span>hours</span><p>About <b>{(shown / 8).toFixed(1)}</b> working days your team could redirect towards prospects ready to buy. An estimate based solely on your inputs.</p></div>
    </div>
  );
}
