import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const steps = [
  ['Enquiry', 'Opportunity logged in the sales pipeline', 'Site visit pending', 'Has requested a service'],
  ['Inspection', 'Technician assigned to the visit', 'GPS, findings, items and photographs recorded', 'Premises surveyed'],
  ['Quotation', 'Quotation prepared and approved', 'Survey findings already attached', 'Reviews and accepts via the portal'],
  ['Project', 'Project and tasks initiated', 'Team submits progress and reports', 'Monitors progress and schedule'],
  ['Handover', 'Handover formally documented', 'Installation completed on site', 'Confirms and accepts the terms'],
  ['Payment', 'Invoicing and collection tracked', 'Engagement closed', 'Reviews invoices and payments'],
];
const rows = ['Office', 'Field', 'Customer'];

export default function ErpFlow() {
  const root = useRef(null);
  const [current, setCurrent] = useState(0);
  const [touched, setTouched] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  // plays by itself while on screen, until the visitor picks a step
  useEffect(() => {
    if (!visible || touched) return;
    const timer = setInterval(() => setCurrent((c) => (c + 1) % steps.length), 3200);
    return () => clearInterval(timer);
  }, [visible, touched]);

  useEffect(() => {
    const tween = gsap.fromTo(root.current.querySelectorAll('.ledger b'), { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08 });
    return () => tween.kill();
  }, [current]);

  return (
    <div className="flow reveal" data-flow="erp" ref={root}>
      <p className="mono">Trace a single job through the system. Select a stage.</p>
      <ol className="flow-steps" role="tablist">
        {steps.map(([name], i) => (
          <li key={name}><button type="button" role="tab" aria-selected={i === current} className={i === current ? 'on' : i < current ? 'done' : ''} onClick={() => { setTouched(true); setCurrent(i); }}>{name}</button></li>
        ))}
      </ol>
      <div className="flow-line"><i style={{ transform: `scaleX(${(current + 1) / steps.length})` }}></i></div>
      <div className="ledger" aria-live="polite">
        {rows.map((r, i) => <div key={r}><span>{r}</span><b>{steps[current][i + 1]}</b></div>)}
      </div>
    </div>
  );
}
