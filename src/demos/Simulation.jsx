import { useCallback, useEffect, useRef, useState } from 'react';

const names = ['Priya S.', 'Daniel K.', 'Amina O.', 'Rahul M.', 'Grace W.', 'Tom H.', 'Neha P.', 'Joseph M.'];
const sources = ['Website form', 'Marketplace', 'Social ad', 'Email enquiry'];
const columns = ['New', 'Following up', 'Interested', 'Call later', 'Closed'];
const script = [
  ['Lead captured', 'Entered into the unified pipeline', 'New'],
  ['Prospect intelligence', 'Profiling their background and requirements'],
  ['Outreach composed', 'A tailored opening message is prepared'],
  ['Email dispatched', 'Day 0. The CRM advances them to Following up', 'Following up'],
  ['WhatsApp follow-up', 'Awaiting a reply, a courteous reminder is sent'],
  ['Second email', 'No response yet, the nurture sequence continues'],
];
const answers = {
  Interested: 'Expressed interest. Automation pauses and sales takes the lead',
  'Call later': 'Requested a later date. Retained for a timely follow-up',
  Closed: 'Declined. Outreach ceases and the record is closed',
};
const replies = [['Interested', '"Yes, tell me more"'], ['Call later', '"Next month please"'], ['Closed', '"Not interested"']];

// each column keeps at most its three newest cards
function place(cards, card) {
  const next = [...cards.filter((c) => c.id !== card.id), card];
  const same = next.filter((c) => c.status === card.status);
  return same.length > 3 ? next.filter((c) => c !== same[0]) : next;
}

export default function Simulation() {
  const root = useRef(null);
  const timer = useRef();
  const count = useRef(0);
  const lead = useRef(null);
  const [cards, setCards] = useState([]);
  const [log, setLog] = useState([]);
  const [source, setSource] = useState(null);
  const [canReply, setCanReply] = useState(false);

  const add = useCallback(() => {
    clearTimeout(timer.current);
    const id = count.current++;
    const from = sources[(Math.random() * sources.length) | 0];
    const name = names[id % names.length];
    lead.current = { id, name, source: from };
    setSource(from);
    setLog([]);
    setCanReply(false);
    let i = 0;
    const next = () => {
      const step = i;
      const [title, text, status] = script[step];
      setLog((l) => [{ key: `${id}-${step}`, title, text: `${name}: ${text}` }, ...l]);
      if (status) setCards((c) => place(c, { id, name, source: from, status }));
      if (step >= 3) setCanReply(true);
      if (++i < script.length) timer.current = setTimeout(next, 1100);
    };
    next();
  }, []);

  // the first lead arrives when the demo scrolls into view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { add(); io.disconnect(); } }, { threshold: 0.1 });
    io.observe(root.current);
    return () => { io.disconnect(); clearTimeout(timer.current); };
  }, [add]);

  function reply(status) {
    clearTimeout(timer.current);
    setCanReply(false);
    const current = lead.current;
    setCards((c) => place(c, { ...current, status }));
    setLog((l) => [{ key: `${current.id}-reply`, title: `CRM updated: ${status}`, text: `${current.name}: ${answers[status]}`, won: true }, ...l]);
  }

  return (
    <div className="sim reveal" ref={root}>
      <div className="sim-head">
        <div><h3>Experience the workflow</h3><p className="mono">An illustrative simulation with fictitious leads, not the live product interface.</p></div>
        <button type="button" className="btn" onClick={add}>+ Receive a new lead</button>
      </div>
      <div className="sim-body">
        <div className="sim-sources">{sources.map((s) => <span key={s} className={s === source ? 'ping' : ''}>{s}</span>)}</div>
        <ol className="sim-log" aria-live="polite">
          {log.map((e) => <li key={e.key} className={e.won ? 'won pop' : 'pop'}><b>{e.title}</b><span>{e.text}</span></li>)}
        </ol>
      </div>
      <div className="replies"><span className="mono">Respond as the prospect:</span>
        {replies.map(([status, label]) => <button type="button" key={status} className="btn ghost" disabled={!canReply} onClick={() => reply(status)}>{label}</button>)}
      </div>
      <p className="mono crm-title">CRM board</p>
      <div className="crm">
        {columns.map((col) => (
          <div key={col}>
            <h4>{col}</h4>
            {cards.filter((c) => c.status === col).map((c) => <p className="card pop" key={`${c.id}-${c.status}`}><b>{c.name}</b><small>{c.source}</small></p>)}
          </div>
        ))}
      </div>
    </div>
  );
}
