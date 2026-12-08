import Split from '../components/Split.jsx';
import CopyButton from '../components/CopyButton.jsx';

export default function Contact() {
  return (
    <section className="contact" id="contact" data-shape="globe" data-side="0" data-accent="#ff5a1f" data-dim="0.28">
      <p className="mono reveal">Is valuable revenue slipping through the cracks while your team wrestles with spreadsheets?</p>
      <h2><span className="line"><Split as="span">{"Let's engineer"}</Split></span><span className="line"><Split as="em">{"the solution."}</Split></span></h2>
      <a className="mail" href="mailto:hirengorasia01@gmail.com" data-magnetic="">hirengorasia01@gmail.com</a>
      <div className="socials">
        <a href="https://www.linkedin.com/in/hiren-gorasia-42aa65269" target="_blank" rel="noopener" data-magnetic="">LinkedIn ↗</a>
        <a href="https://github.com/hirengorasia890" target="_blank" rel="noopener" data-magnetic="">GitHub ↗</a>
        <CopyButton id="copy" text="hirengorasia01@gmail.com" data-magnetic="">Copy email</CopyButton>
      </div>
      <footer><span>© 2026 Hiren Gorasia</span><span>Fluent in Gujarati, Hindi and English</span><a href="#top">Back to top ↑</a></footer>
    </section>
  );
}
