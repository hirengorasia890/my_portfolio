import { Link } from 'react-router-dom';
import Split from '../components/Split.jsx';
import Contact from '../components/Contact.jsx';
import CopyButton from '../components/CopyButton.jsx';
import Smote from '../demos/Smote.jsx';

export default function Research() {
  return (
    <>
      <section className="hero page-hero" data-shape="lungs" data-side="1" data-accent="#ff4d5e">
        <div className="col">
          <p className="mono hero-kicker reveal">Bachelor's research, IEEE ASPCON 2025, Kolkata</p>
          <h1><Split as="span" className="paper-title">{"Automated Diagnosis of Lung Diseases Linked to Smoking via CNNs and SMOTE-Enhanced Imaging Data"}</Split></h1>
          <div className="stage-gap" aria-hidden="true"></div>
          <p className="lead reveal"><b>Hiren Gorasia</b> (first author), Soram Wanglen, Anjali Diwan</p>
          <p className="intro reveal">Department of Computer Engineering, Marwadi University, Rajkot. Proceedings pages 260–265.</p>
          <p className="intro about reveal">Interpreting chest scans manually demands both time and expertise. We explored whether a neural network could undertake the initial classification. This study examines how a custom CNN, balanced with SMOTE, performed across five classes of CT and X-ray imagery.</p>
          <dl className="facts reveal"><div><dt>Publisher</dt><dd>IEEE, 2025</dd></div><div><dt>Images</dt><dd>2,080 CT and X-ray</dd></div><div><dt>Classes</dt><dd>Five</dd></div></dl>
          <div className="reveal"><a className="link" href="https://doi.org/10.1109/ASPCON66877.2025.11389330" target="_blank" rel="noopener">Read on IEEE Xplore ↗</a></div>
        </div>
      </section>
      <section className="block right" data-shape="lungs" data-side="-1" data-accent="#ff4d5e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">The research question</p>
          <h2 className="h-sec"><Split as="span">{"The motivation"}</Split></h2>
          <p className="body reveal">Manual interpretation of chest imaging is time-intensive and reliant on expertise. We investigated whether a convolutional neural network could classify both CT scans and X-rays into five categories, and how a purpose-built architecture would fare against two established pretrained models.</p>
          <ul className="portal reveal"><li>Normal CT</li><li>Benign CT</li><li>Malignant CT</li><li>Pneumonia X-ray</li><li>Non-pneumonia X-ray</li></ul>
        </div>
      </section>
      <section className="block" data-shape="lungs" data-side="1" data-accent="#ff4d5e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Methodology</p>
          <h2 className="h-sec"><Split as="span">{"From image to diagnosis"}</Split></h2>
          <ol className="journey">
            <li className="reveal"><span>1</span><h3>Data curation</h3><p>Public Kaggle imagery was carefully curated: converted to grayscale, standardised to 256 × 256 and cleared of corrupted files.</p></li>
            <li className="reveal"><span>2</span><h3>Rigorous partitioning</h3><p>70% of the images trained the model, 10% validated it and 20% were held back for testing.</p></li>
            <li className="reveal"><span>3</span><h3>Class equilibrium</h3><p>SMOTE enriched under-represented classes with synthetic samples, confined strictly to the training set.</p></li>
            <li className="reveal"><span>4</span><h3>Model development</h3><p>A purpose-built CNN with three convolutional blocks was refined through early stopping and fine-tuning.</p></li>
            <li className="reveal"><span>5</span><h3>Benchmarking</h3><p>Its performance was measured on the same task against two established architectures, MobileNetV2 and ResNet152.</p></li>
          </ol>
          <div className="net reveal" aria-label="Network layers"><div style={{ '--s': '1' }}>Input<small>256×256</small></div><div style={{ '--s': '.88' }}>Conv<small>32</small></div><div style={{ '--s': '.76' }}>Conv<small>64</small></div><div style={{ '--s': '.66' }}>Conv<small>128</small></div><div style={{ '--s': '.56' }}>Dense<small>128</small></div><div style={{ '--s': '.48' }}>Output<small>5 classes</small></div></div>
        </div>
      </section>
      <section className="block right" data-shape="lungs" data-side="-1" data-accent="#ff4d5e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Findings</p>
          <h2 className="h-sec"><Split as="span">{"The custom CNN prevailed"}</Split></h2>
          <div className="stats">
            <div className="reveal"><strong data-count="97.87" data-dec="2">0</strong><i>%</i><span>reported CNN accuracy</span></div>
            <div className="reveal"><strong data-count="96.9" data-dec="1">0</strong><i>%</i><span>weighted precision</span></div>
            <div className="reveal"><strong data-count="96.9" data-dec="1">0</strong><i>%</i><span>weighted recall</span></div>
            <div className="reveal"><strong data-count="96.9" data-dec="1">0</strong><i>%</i><span>weighted F1 score</span></div>
          </div>
          <div className="compare reveal">
            <p className="mono">Reported accuracy by model</p>
            <div><span>Custom CNN</span><i style={{ '--w': '.9787' }}></i><b>97.87%</b></div>
            <div><span>MobileNetV2</span><i style={{ '--w': '.9471' }}></i><b>94.71%</b></div>
            <div><span>ResNet152</span><i style={{ '--w': '.8389' }}></i><b>83.89%</b></div>
          </div>
          <p className="body reveal">These findings derive from public data in a research setting. This is not a medical device and has not undergone clinical validation.</p>
        </div>
      </section>
      <section className="block" data-shape="lungs" data-side="1" data-accent="#ff4d5e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">Class balance</p>
          <h2 className="h-sec"><Split as="span">{"The case for SMOTE"}</Split></h2>
          <Smote />
        </div>
      </section>
      <section className="block right" data-shape="lungs" data-side="-1" data-accent="#ff4d5e" data-dim="0.85">
        <div className="col">
          <p className="mono reveal">The road ahead</p>
          <h2 className="h-sec"><Split as="span">{"Future directions"}</Split></h2>
          <div className="value-grid reveal">
            <article><h3>Broader coverage</h3><p>Extending the model to tuberculosis, COVID-19 and interstitial lung disease.</p></article>
            <article><h3>Precise localisation</h3><p>Introducing segmentation to pinpoint suspicious regions, beyond merely naming a class.</p></article>
            <article><h3>Clinical readiness</h3><p>Developing a complete tool suitable for evaluation in a clinical setting.</p></article>
          </div>
          <div className="cite reveal"><p className="mono">Cite this paper</p><p id="citation">H. Gorasia, S. Wanglen and A. Diwan, "Automated Diagnosis of Lung Diseases Linked to Smoking via CNNs and SMOTE-Enhanced Imaging Data," 2025 IEEE 4th Conference on Applied Signal Processing (ASPCON), Kolkata, India, 2025, pp. 260-265, doi: 10.1109/ASPCON66877.2025.11389330.</p><CopyButton className="btn ghost" from="#citation">Copy citation</CopyButton></div>
          <p className="legal reveal">Published paper © 2025 IEEE. This page is an author's summary in new words with original graphics. The paper's text and figures are not reproduced or offered for download here; the version of record is on IEEE Xplore.</p>
        </div>
      </section>
      <Link className="next" to="/aalvira.html" data-shape="funnel" data-side="1" data-accent="#ff9a2e" data-dim="0.95">
        <span className="mono">Explore more</span>
        <strong>Aalvira <i>→</i></strong>
        <div className="stage-gap" aria-hidden="true"></div>
      </Link>
    <Contact />
    </>
  );
}
