import { useEffect, useState } from 'react';
import { reduced } from '../lib/env.js';

const agents = ['SEO analyst', 'Paid media analyst', 'Lead funnel analyst', 'Market researcher', 'Content strategist', 'Performance reporter'];
const asks = [
  ['Why is organic traffic slipping?', [0, 4]],
  ['Is our ad spend delivering returns?', [1, 2, 5]],
  ['How are competitors positioning?', [3, 4]],
];

export default function MarketingHub() {
  const [ask, setAsk] = useState(0);
  const [auto, setAuto] = useState(!reduced); // plays by itself until the visitor picks a question
  useEffect(() => {
    if (!auto) return undefined;
    const timer = setInterval(() => setAsk((a) => (a + 1) % asks.length), 4200);
    return () => clearInterval(timer);
  }, [auto]);
  const chosen = asks[ask][1];

  return (
    <div className="hubdemo reveal">
      <p className="mono">Pose a question and observe the delegation. An illustration, not live data.</p>
      <div className="sources">
        {asks.map(([text], k) => <button type="button" key={text} aria-pressed={ask === k} onClick={() => { setAuto(false); setAsk(k); }}>{text}</button>)}
      </div>
      <div className="supervisor" key={ask}>Supervisor agent<i aria-hidden="true"></i></div>
      <ul className="agents">
        {agents.map((name, k) => <li key={name} className={chosen.includes(k) ? 'on' : ''} style={{ '--d': `${0.35 + chosen.indexOf(k) * 0.12}s` }}>{name}</li>)}
      </ul>
      <p className="hub-note" aria-live="polite">{chosen.length} specialists are assigned: {chosen.map((k) => agents[k].toLowerCase().replace('seo', 'SEO')).join(', ')}.</p>
    </div>
  );
}
