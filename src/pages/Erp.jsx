import { Link } from 'react-router-dom';
import Split from '../components/Split.jsx';
import Contact from '../components/Contact.jsx';
import ErpFlow from '../demos/ErpFlow.jsx';

export default function Erp() {
  return (
    <>
      <section className="hero page-hero" data-shape="lattice" data-side="1" data-accent="#c6f24e">
        <div className="col">
          <p className="mono hero-kicker reveal">Client ERP for AUM SmartTech, Mombasa</p>
          <h1><span className="line"><Split as="span">{"One system,"}</Split></span><span className="line"><Split as="em">{"one truth."}</Split></span></h1>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">One job, scattered everywhere. <em>Something always slips.</em></p>
          <p className="intro reveal">Each stage should inherit the full context of the one before it. This ERP unifies the journey from site inspection to payment, while a dedicated portal grants customers transparent access to their quotations, projects and invoices.</p>
          <dl className="facts reveal"><div><dt>Platform</dt><dd>Frappe / ERPNext</dd></div><div><dt>Client</dt><dd>AUM SmartTech</dd></div><div><dt>Includes</dt><dd>Customer portal</dd></div></dl>
          <div className="reveal"><a className="link" href="https://erp.aumsmart.co.ke/" target="_blank" rel="noopener">Secure client access ↗</a></div>
        </div>
      </section>
      <section className="block right" data-shape="lattice" data-side="-1" data-accent="#c6f24e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">The business case</p>
          <h2 className="h-sec"><Split as="span">{"Eliminate duplication"}</Split></h2>
          <p className="body reveal">Site notes sit on one phone, the quotation in a separate file, the job in a group chat and the finances in accounts. The ERP consolidates them, so every stage builds directly upon the last.</p>
          <ErpFlow />
        </div>
      </section>
      <section className="block" data-shape="lattice" data-side="1" data-accent="#c6f24e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Capabilities delivered</p>
          <h2 className="h-sec"><Split as="span">{"Engineered on ERPNext"}</Split></h2>
          <div className="value-grid two reveal">
            <article><h3>Site inspections</h3><p>Technicians record GPS location, findings, required items and photographs on site, with editing rights granted on assignment.</p></article>
            <article><h3>Quotation approval</h3><p>Each quotation is approved internally, published to the portal and formally accepted by the customer.</p></article>
            <article><h3>Projects and tasks</h3><p>Delivery is tracked task by task, supported by uploads and work reports from the team on the ground.</p></article>
            <article><h3>Site handover</h3><p>Formal handover documentation concludes each job, with acceptance of terms on record.</p></article>
            <article><h3>Sales pipeline</h3><p>Leads and opportunities flow into the very system that later quotes and invoices them.</p></article>
            <article><h3>Real-time alerts</h3><p>Browser push notifications promptly flag whatever requires attention.</p></article>
          </div>
        </div>
      </section>
      <section className="block right" data-shape="lattice" data-side="-1" data-accent="#c6f24e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Customer portal</p>
          <h2 className="h-sec"><Split as="span">{"Self-service for clients"}</Split></h2>
          <p className="body reveal">Rather than telephoning to ask "where is my quotation?", customers simply sign in and see it.</p>
          <ul className="portal reveal"><li>Quotations</li><li>Projects</li><li>Schedule</li><li>Handover</li><li>Invoices</li><li>Payments</li><li>Devices</li><li>Care plan</li><li>Support</li><li>Notifications</li><li>Profile</li><li>Terms</li></ul>
        </div>
      </section>
      <Link className="next" to="/website.html" data-shape="browser" data-side="1" data-accent="#4d9bff" data-dim="0.95">
        <span className="mono">Explore more</span>
        <strong>AUM SmartTech website <i>→</i></strong>
        <div className="stage-gap" aria-hidden="true"></div>
      </Link>
    <Contact />
    </>
  );
}
