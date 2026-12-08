import { useState } from 'react';

const data = {
  before: ['Enquiries fragmented across platforms', 'Generic messaging for every prospect', 'Follow-ups reliant on memory', 'Pipeline data outdated or incomplete', 'Warm opportunities lapse unnoticed'],
  after: ['Every enquiry consolidated into one pipeline', 'AI-researched, individually tailored outreach', 'Automated nurturing across email and WhatsApp', 'CRM stages advance with every response', 'Persistent engagement until a reply arrives'],
};

// Each row holds both sentences on top of each other, so switching cross-fades them in place:
// the list never goes blank and the card never changes height.
export default function Versus() {
  const [mode, setMode] = useState('before');
  const after = mode === 'after';

  return (
    <div className="versus reveal" data-mode={mode}>
      <div className="vs-switch" role="group" aria-label="Compare">
        {[['before', 'Without Aalvira'], ['after', 'With Aalvira']].map(([key, label]) => (
          <button type="button" key={key} className={mode === key ? 'on' : ''} aria-pressed={mode === key} onClick={() => setMode(key)}>{label}</button>
        ))}
      </div>
      <ul className="vs-list">
        {data.before.map((text, i) => (
          <li key={text} style={{ '--d': `${i * 0.05}s` }}>
            <i className="vs-swap" aria-hidden="true"><span className={after ? '' : 'now'}>✕</span><span className={after ? 'now' : ''}>✓</span></i>
            <div className="vs-swap">
              <span className={after ? '' : 'now'} aria-hidden={after}>{text}</span>
              <span className={after ? 'now' : ''} aria-hidden={!after}>{data.after[i]}</span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
