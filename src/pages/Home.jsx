import { Link } from 'react-router-dom';
import Split from '../components/Split.jsx';
import Words from '../components/Words.jsx';
import Contact from '../components/Contact.jsx';

export default function Home() {
  return (
    <>
      <section className="hero" data-shape="portrait" data-side="1.14" data-accent="#ff5a1f">
        <div className="stage-gap" aria-hidden="true"></div>
        <div className="col">
          <p className="hello reveal">Hi, I'm</p>
          <h1 className="name">
            <span className="line"><Split as="span">{"Hiren"}</Split> <Split as="em">{"Gorasia."}</Split></span>
          </h1>
          <p className="role reveal">AI/ML &amp; Software Engineer</p>
          <p className="intro reveal">I specialise in machine learning, computer vision and intelligent automation. A computer engineering graduate of Marwadi University, I am also the first author of an IEEE paper on diagnosing lung disease from chest imaging.</p>
          <div className="hero-cta reveal">
            <a className="btn big" href="#aalvira">Explore my work</a>
            <a className="btn big ghost" href="#contact">Start a conversation</a>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true"><div className="marquee-track"><span>Revenue automation <b>✳</b> Enterprise systems <b>✳</b> Commercial websites <b>✳</b> Computer vision <b>✳</b> Marketing intelligence <b>✳</b> Published at IEEE <b>✳</b>&nbsp;</span></div></div>

      <section className="statement" data-shape="portrait" data-side="1.14" data-accent="#ff5a1f">
        <p className="mono">What I do</p>
        <Words className="big-text">{"Capable teams surrender countless hours to chasing leads, re-keying data and monitoring screens. Such work seldom demands human judgement. So I build AI that undertakes it, returning your people to the work that truly creates value."}</Words>
      </section>

      <section className="project t-aalvira" id="aalvira" data-shape="funnel" data-side="1" data-accent="#ff9a2e">
        <div className="col">
          <div className="work-head">
            <span className="num">01</span>
            <p className="mono">AI-powered sales automation</p>
            <h2><Split as="span">{"Aalvira"}</Split></h2>
          </div>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">Most leads don't say no. <em>They just never get a follow-up.</em></p>
          <p className="body reveal">No promising enquiry should fade into silence. Aalvira consolidates leads from multiple platforms, orchestrates personalised outreach across email and WhatsApp, and seamlessly synchronises each response with your CRM, empowering your sales team to act with precision rather than guesswork.</p>
          <Link className="btn big reveal" to="/aalvira.html">Read the full story →</Link>
        </div>
      </section>
      <section className="project right t-erp" id="erp" data-shape="lattice" data-side="-1" data-accent="#c6f24e">
        <div className="col">
          <div className="work-head">
            <span className="num">02</span>
            <p className="mono">Client ERP built on Frappe/ERPNext</p>
            <h2><Split as="span">{"AUM ERP"}</Split></h2>
          </div>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">One job, scattered everywhere. <em>Something always slips.</em></p>
          <p className="body reveal">Every stage should begin precisely where the previous one concluded. So I built a unified system that guides each job seamlessly from site inspection through quotation, execution, handover and payment.</p>
          <Link className="btn big reveal" to="/erp.html">Read the full story →</Link>
        </div>
      </section>
      <section className="project t-website" id="website" data-shape="browser" data-side="1" data-accent="#4d9bff">
        <div className="col">
          <div className="work-head">
            <span className="num">03</span>
            <p className="mono">Live client website in Mombasa, Kenya</p>
            <h2><Split as="span">{"AUM SmartTech"}</Split></h2>
          </div>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">Nobody trusts a security company <em>they can't understand.</em></p>
          <p className="body reveal">Confidence begins with clarity. So the website articulates five services in plain, assured language and makes requesting a complimentary site survey effortless.</p>
          <Link className="btn big reveal" to="/website.html">Read the full story →</Link>
        </div>
      </section>
      <section className="project right t-vision" id="vision" data-shape="camera" data-side="-1" data-accent="#35e0c2">
        <div className="col">
          <div className="work-head">
            <span className="num">04</span>
            <p className="mono">AI camera software in development</p>
            <h2><Split as="span">{"AUM Vision"}</Split></h2>
          </div>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">Most CCTV only helps <em>after the damage is done.</em></p>
          <p className="body reveal">Surveillance should intervene while it still counts. We are building software that identifies faces and number plates, raises timely alerts and automates attendance.</p>
          <Link className="btn big reveal" to="/vision.html">Read the full story →</Link>
        </div>
      </section>
      <section className="project t-marketing" id="marketing" data-shape="hub" data-side="1" data-accent="#ffd23f">
        <div className="col">
          <div className="work-head">
            <span className="num">05</span>
            <p className="mono">Trikon's AI platform for agencies</p>
            <h2><Split as="span">{"Marketing Hub"}</Split></h2>
          </div>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">Every client, a maze of tools. <em>Every answer, hours away.</em></p>
          <p className="body reveal">Insight should arrive when you ask for it. Marketing Hub unites search, advertising and analytics data for every client, then places an AI Growth agent beside it to answer questions in plain language. Currently in development.</p>
          <Link className="btn big reveal" to="/marketing.html">Read the full story →</Link>
        </div>
      </section>
      <section className="project right t-research" id="research" data-shape="lungs" data-side="-1" data-accent="#ff4d5e">
        <div className="col">
          <div className="work-head">
            <span className="num">06</span>
            <p className="mono">First author, IEEE ASPCON 2025 paper</p>
            <h2><Split as="span">{"Lung Disease AI"}</Split></h2>
          </div>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">Reading chest scans by hand <em>takes time and experience.</em></p>
          <p className="body reveal">Could a model undertake the initial classification? I developed a custom CNN, trained on CT and X-ray imagery and balanced with SMOTE, that reported 97.87% accuracy across five classes.</p>
          <Link className="btn big reveal" to="/research.html">Read the full story →</Link>
        </div>
      </section>

      <section className="tools" data-shape="globe" data-side="0" data-accent="#ff5a1f" data-dim="0.4">
        <p className="mono">Technology portfolio</p>
        <div className="tool-row" data-dir="-1"><span>Python</span><span>FastAPI</span><span>Frappe</span><span>ERPNext</span><span>Next.js</span><span>React</span><span>MongoDB</span><span>Docker</span></div>
        <div className="tool-row alt" data-dir="1"><span>TensorFlow</span><span>OpenCV</span><span>YOLOv8</span><span>InsightFace</span><span>Rust</span><span>Redis</span><span>RAG</span><span>Agentic AI</span></div>
      </section>
    <Contact />
    </>
  );
}
