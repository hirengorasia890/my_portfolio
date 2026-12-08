import { Link } from 'react-router-dom';
import Split from '../components/Split.jsx';
import Contact from '../components/Contact.jsx';
import VisionRules from '../demos/VisionRules.jsx';

export default function Vision() {
  return (
    <>
      <section className="hero page-hero" data-shape="camera" data-side="1" data-accent="#35e0c2">
        <div className="col">
          <p className="mono hero-kicker reveal">AUM SmartTech camera software in development</p>
          <h1><span className="line"><Split as="span">{"AUM Vision"}</Split></span><span className="line"><Split as="em">{"is watching out."}</Split></span></h1>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal">Most CCTV only helps <em>after the damage is done.</em></p>
          <p className="intro reveal">A camera ought to speak up while intervention is still possible. AUM Vision, which we are building, is designed to identify faces and number plates, raise timely alerts, maintain searchable records and automate attendance.</p>
          <dl className="facts reveal"><div><dt>Identifies</dt><dd>Faces and number plates</dd></div><div><dt>Video sources</dt><dd>RTSP, webcam or recordings</dd></div><div><dt>Status</dt><dd>In development</dd></div></dl>
          <div className="reveal"></div>
        </div>
      </section>
      <section className="block right" data-shape="camera" data-side="-1" data-accent="#35e0c2" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">The rationale</p>
          <h2 className="h-sec"><Split as="span">{"Footage without foresight"}</Split></h2>
          <p className="body reveal">Conventional surveillance proves its worth only in hindsight, once someone has trawled through hours of recordings. AUM Vision is designed to alert you at the very moment an event unfolds.</p>
          <div className="value-grid reveal">
            <article><h3>Gate and reception</h3><p>Familiar visitors and registered vehicles are identified directly on the live feed.</p></article>
            <article><h3>Evidence-backed alerts</h3><p>Every alert preserves a screenshot, so your team sees precisely what triggered it.</p></article>
            <article><h3>Automated attendance</h3><p>First entry and final exit are recorded as check-in and check-out, with lateness and absence flagged.</p></article>
          </div>
        </div>
      </section>
      <section className="block" data-shape="camera" data-side="1" data-accent="#35e0c2" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Rule engine</p>
          <h2 className="h-sec"><Split as="span">{"Your policy, enforced"}</Split></h2>
          <p className="body reveal">Recognition is merely the beginning. Configurable rules determine the colour, label and alert for every category of match. Choose who arrives:</p>
          <VisionRules />
        </div>
      </section>
      <section className="block right" data-shape="camera" data-side="-1" data-accent="#35e0c2" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Technical architecture</p>
          <h2 className="h-sec"><Split as="span">{"Performance by design"}</Split></h2>
          <ol className="journey">
            <li className="reveal"><span>1</span><h3>Vigilant observation</h3><p>Like an attentive guard, a Rust engine watches the feed, discards blurred frames and retains only what merits examination.</p></li>
            <li className="reveal"><span>2</span><h3>Precise detection</h3><p>SCRFD pinpoints faces, while YOLOv8 singles out number plates within each frame.</p></li>
            <li className="reveal"><span>3</span><h3>Identity verification</h3><p>As a receptionist recognises a familiar visitor, ArcFace matches faces, while PaddleOCR reads each plate and checks the vehicle registry.</p></li>
            <li className="reveal"><span>4</span><h3>Continuous tracking</h3><p>A person or vehicle remains recognised while in motion, without the flicker of repeated guesswork.</p></li>
            <li className="reveal"><span>5</span><h3>Decisive response</h3><p>Your rules determine what happens next, supported by alerts, searchable logs, CSV exports and a dashboard.</p></li>
          </ol>
        </div>
      </section>
      <section className="block" data-shape="camera" data-side="1" data-accent="#35e0c2" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Responsible deployment</p>
          <h2 className="h-sec"><Split as="span">{"Biometrics demand stewardship"}</Split></h2>
          <p className="body reveal">Facial data is highly sensitive. Any live deployment requires a defined purpose, notice to or consent from those recorded, restricted access and a retention period compliant with local data protection law.</p>
        </div>
      </section>
      <Link className="next" to="/marketing.html" data-shape="hub" data-side="1" data-accent="#ffd23f" data-dim="0.95">
        <span className="mono">Explore more</span>
        <strong>Marketing Hub <i>→</i></strong>
        <div className="stage-gap" aria-hidden="true"></div>
      </Link>
    <Contact />
    </>
  );
}
