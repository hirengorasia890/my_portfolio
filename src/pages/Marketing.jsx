import { Link } from 'react-router-dom';
import Split from '../components/Split.jsx';
import Contact from '../components/Contact.jsx';
import MarketingHub from '../demos/MarketingHub.jsx';

export default function Marketing() {
  return (
    <>
      <section className="hero page-hero" data-shape="hub" data-side="1" data-accent="#ffd23f">
        <div className="col">
          <p className="mono hero-kicker reveal">Trikon Marketing Hub, built for agencies</p>
          <h1><span className="line"><Split as="span">{"Marketing"}</Split></span><span className="line"><Split as="em">{"that answers back."}</Split></span></h1>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">Every client, a maze of tools. <em>Every answer, hours away.</em></p>
          <p className="intro reveal">Agencies deserve answers, not another round of tab-hopping. Marketing Hub unites Search Console, GA4, Google Ads and Meta Ads in one secure workspace, where an AI Growth agent interprets each client's data and replies in plain language.</p>
          <dl className="facts reveal"><div><dt>Built for</dt><dd>Marketing agencies</dd></div><div><dt>Differentiator</dt><dd>Multi-agent AI</dd></div><div><dt>Status</dt><dd>In development</dd></div></dl>
          <div className="reveal"></div>
        </div>
      </section>
      <section className="block right" data-shape="hub" data-side="-1" data-accent="#ffd23f" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">The challenge</p>
          <h2 className="h-sec"><Split as="span">{"Scattered insight"}</Split></h2>
          <p className="body reveal">Search performance lives in one tool, paid media in another and leads somewhere else. Assembling the picture is slow, and every colleague must see precisely the clients entrusted to them, and nothing more.</p>
          <div className="value-grid two reveal">
            <article><h3>One living view</h3><p>Google and Meta data refreshes on a schedule, so no one assembles reports by hand.</p></article>
            <article><h3>Dashboards, composed</h3><p>KPIs, tables, trends and charts arranged as widgets around what matters.</p></article>
            <article><h3>Access with precision</h3><p>Administrators see everything; others see only their permitted clients and channels.</p></article>
            <article><h3>Agents without code</h3><p>Administrators create and refine AI agents, their tools and models, from the interface.</p></article>
          </div>
        </div>
      </section>
      <section className="block wide" data-shape="hub" data-side="0" data-accent="#ffd23f" data-dim="0.2">
        <div className="col">
          <p className="mono reveal">The centrepiece</p>
          <h2 className="h-sec"><Split as="span">{"A team of specialists"}</Split></h2>
          <p className="body reveal">Behind a single conversation, a supervisor agent interprets your question and delegates it to the right specialists, who can work in parallel and consult the live web when needed.</p>
          <MarketingHub />
        </div>
      </section>
      <section className="block" data-shape="hub" data-side="1" data-accent="#ffd23f" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Engineering</p>
          <h2 className="h-sec"><Split as="span">{"Clever, yet disciplined"}</Split></h2>
          <ol className="journey">
            <li className="reveal"><span>1</span><h3>Enduring memory</h3><p>Like a trusted account manager, the agent recalls past conversations by meaning, while keeping every user and client strictly apart.</p></li>
            <li className="reveal"><span>2</span><h3>Trustworthy figures</h3><p>As a diligent analyst would, it calculates rather than guesses: large tables stay on the server and Python performs the arithmetic.</p></li>
            <li className="reveal"><span>3</span><h3>Commercial prudence</h3><p>It assigns the right model to each task, reuses what it has already retrieved and accounts for every model’s spend.</p></li>
            <li className="reveal"><span>4</span><h3>Principled safeguards</h3><p>Agents only read, remain within the selected client and treat web content with caution. No custom instruction can override platform rules.</p></li>
          </ol>
        </div>
      </section>
      <Link className="next" to="/research.html" data-shape="lungs" data-side="1" data-accent="#ff4d5e" data-dim="0.95">
        <span className="mono">Explore more</span>
        <strong>Lung disease research <i>→</i></strong>
        <div className="stage-gap" aria-hidden="true"></div>
      </Link>
    <Contact />
    </>
  );
}
