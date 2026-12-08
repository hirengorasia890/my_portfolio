import { Link } from 'react-router-dom';
import Split from '../components/Split.jsx';
import Contact from '../components/Contact.jsx';
import Versus from '../demos/Versus.jsx';
import Simulation from '../demos/Simulation.jsx';
import Calculator from '../demos/Calculator.jsx';

export default function Aalvira() {
  return (
    <>
      <section className="hero page-hero" data-shape="funnel" data-side="1" data-accent="#ff9a2e">
        <div className="col">
          <p className="mono hero-kicker reveal">AI-powered sales automation</p>
          <h1><span className="line"><Split as="span">{"Aalvira"}</Split></span><span className="line"><Split as="em">{"never lets go."}</Split></span></h1>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">Most leads don't say no. <em>They just never get a follow-up.</em></p>
          <p className="intro reveal">Consistent follow-up should never hinge on memory. Aalvira consolidates leads from multiple platforms, orchestrates personalised outreach across email and WhatsApp, and seamlessly synchronises each response with your CRM, empowering your sales team to act with precision rather than guesswork.</p>
          <dl className="facts reveal"><div><dt>Category</dt><dd>Sales engagement platform</dd></div><div><dt>Channels</dt><dd>Email and WhatsApp</dd></div><div><dt>Integrates with</dt><dd>Your CRM</dd></div></dl>
          <div className="reveal"><a className="link" href="https://app.trikongroup.co.uk/login" target="_blank" rel="noopener">Team access ↗</a></div>
        </div>
      </section>
      <section className="block right" data-shape="funnel" data-side="-1" data-accent="#ff9a2e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">The commercial challenge</p>
          <h2 className="h-sec"><Split as="span">{"Revenue lost to silence"}</Split></h2>
          <p className="body reveal">Opportunities are rarely surrendered to competitors; they are surrendered to neglect. An enquiry languishes in an inbox, tomorrow's follow-up never materialises, and a week later the CRM still reads "New".</p>
          <Versus />
        </div>
      </section>
      <section className="block" data-shape="funnel" data-side="1" data-accent="#ff9a2e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">The operating model</p>
          <h2 className="h-sec"><Split as="span">{"From first enquiry to closed loop"}</Split></h2>
          <ol className="journey">
            <li className="reveal"><span>1</span><h3>Lead capture</h3><p>Enquiries from multiple platforms converge into a single, unified pipeline.</p></li>
            <li className="reveal"><span>2</span><h3>Prospect intelligence</h3><p>AI profiles each prospect, so your opening message speaks directly to their context.</p></li>
            <li className="reveal"><span>3</span><h3>Personalised outreach</h3><p>A tailored email is crafted for every lead, never a generic broadcast.</p></li>
            <li className="reveal"><span>4</span><h3>Automated nurturing</h3><p>Email and WhatsApp follow-ups sustain engagement until the prospect responds.</p></li>
            <li className="reveal"><span>5</span><h3>CRM synchronisation</h3><p>Like a seasoned sales executive, Aalvira reads every reply, discerns the prospect's intent and advances them to the right stage of your pipeline.</p></li>
            <li className="reveal"><span>6</span><h3>Sales handover</h3><p>Your team engages at the decisive moment, fully briefed and ready to convert.</p></li>
          </ol>
        </div>
      </section>
      <section className="block wide" data-shape="funnel" data-side="0" data-accent="#ff9a2e" data-dim="0.2">
        <div className="col">
          <p className="mono reveal">Intelligent CRM management</p>
          <h2 className="h-sec"><Split as="span">{"A pipeline that manages itself"}</Split></h2>
          <p className="body reveal">A CRM is only as valuable as it is accurate. Like a dedicated sales coordinator, Aalvira reads each response and advances the lead to the right stage, so your team never moves a card by hand.</p>
          <div className="pipe reveal"><div>Lead sources</div><b></b><div className="core">Aalvira</div><b></b><div>Tailored outreach</div><b></b><div>Prospect response</div><b></b><div className="core">Pipeline advanced</div></div>
          <Simulation />
        </div>
      </section>
      <section className="block wide" data-shape="funnel" data-side="0" data-accent="#ff9a2e" data-dim="0.2">
        <div className="col">
          <p className="mono reveal">The return</p>
          <h2 className="h-sec"><Split as="span">{"Quantify the opportunity"}</Split></h2>
          <Calculator />
          <div className="value-grid reveal">
            <article><h3>For business owners</h3><p>Complete assurance that no enquiry is left unattended, without chasing anyone for an update.</p></article>
            <article><h3>For sales teams</h3><p>Devote the day to live conversations rather than administrative reminders.</p></article>
            <article><h3>For pipeline integrity</h3><p>Every stage reflects what the prospect actually said.</p></article>
          </div>
        </div>
      </section>
      <Link className="next" to="/erp.html" data-shape="lattice" data-side="1" data-accent="#c6f24e" data-dim="0.95">
        <span className="mono">Explore more</span>
        <strong>AUM ERP <i>→</i></strong>
        <div className="stage-gap" aria-hidden="true"></div>
      </Link>
    <Contact />
    </>
  );
}
