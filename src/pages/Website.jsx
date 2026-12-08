import { Link } from 'react-router-dom';
import Split from '../components/Split.jsx';
import Contact from '../components/Contact.jsx';

export default function Website() {
  return (
    <>
      <section className="hero page-hero" data-shape="browser" data-side="1" data-accent="#4d9bff">
        <div className="col">
          <p className="mono hero-kicker reveal">Live client website in Mombasa, Kenya</p>
          <h1><span className="line"><Split as="span">{"AUM"}</Split></span><span className="line"><Split as="em">{"SmartTech."}</Split></span></h1>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">Nobody trusts a security company <em>they can't understand.</em></p>
          <p className="intro reveal">Discerning customers seek clarity before they ever pick up the phone. This website presents five services lucidly, sets out a transparent process and makes requesting a complimentary site survey effortless.</p>
          <dl className="facts reveal"><div><dt>Built with</dt><dd>Next.js, React, TypeScript</dd></div><div><dt>Market</dt><dd>Coastal Kenya</dd></div><div><dt>Status</dt><dd>Live</dd></div></dl>
          <div className="reveal"><a className="link" href="https://www.aumsmart.co.ke/" target="_blank" rel="noopener">Visit the live website ↗</a></div>
        </div>
      </section>
      <section className="block wide" data-shape="browser" data-side="0" data-accent="#4d9bff" data-dim="0.15">
        <div className="col">
          <a className="browser tilt reveal" href="https://www.aumsmart.co.ke/" target="_blank" rel="noopener" data-cursor="Visit">
            <div className="browser-bar"><i></i><i></i><i></i><span>aumsmart.co.ke</span></div>
            <div className="browser-view"><img src="./img/aum.jpg" alt="AUM SmartTech home page: two technicians installing a CCTV camera, with quote and WhatsApp buttons" width="1440" height="900" loading="lazy" /></div>
            <div className="glare"></div>
          </a>
        </div>
      </section>
      <section className="block right" data-shape="browser" data-side="-1" data-accent="#4d9bff" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">The visitor experience</p>
          <h2 className="h-sec"><Split as="span">{"Clarity within seconds"}</Split></h2>
          <div className="value-grid reveal">
            <article><h3>What do you do?</h3><p>Five services, each with a dedicated page setting out its scope and ideal customer.</p></article>
            <article><h3>Can I trust you?</h3><p>A sample survey plan and a four-step process disclose the design and price before a single cable is laid.</p></article>
            <article><h3>How do I enquire?</h3><p>WhatsApp, a quotation form and a complimentary site survey remain within easy reach.</p></article>
          </div>
        </div>
      </section>
      <section className="block" data-shape="browser" data-side="1" data-accent="#4d9bff" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Technical foundation</p>
          <h2 className="h-sec"><Split as="span">{"Engineered for visibility"}</Split></h2>
          <ol className="journey">
            <li className="reveal"><span>1</span><h3>Discoverability by design</h3><p>A sitemap, robots file, structured data and share images help search engines and customers find the business.</p></li>
            <li className="reveal"><span>2</span><h3>Effortless rebranding</h3><p>Colours, typography and spacing reside in one shared file, so the identity can evolve without a rebuild.</p></li>
            <li className="reveal"><span>3</span><h3>Hosting freedom</h3><p>A lean static build runs comfortably on everyday cPanel hosting.</p></li>
          </ol>
        </div>
      </section>
      <Link className="next" to="/vision.html" data-shape="camera" data-side="1" data-accent="#35e0c2" data-dim="0.95">
        <span className="mono">Explore more</span>
        <strong>AUM Vision <i>→</i></strong>
        <div className="stage-gap" aria-hidden="true"></div>
      </Link>
    <Contact />
    </>
  );
}
