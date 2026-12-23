import { Link } from 'react-router-dom';
import { Arrow, ArrowUpRight } from '../components/ui/Icons';
import { education, site } from '../data/portfolio';

const PDF = '/Vishant_Kumar_Resume.pdf';
const edu = education[0];

export default function Resume() {
  const goToPreview = () => {
    const target = document.getElementById('preview');
    if (!target) return;
    if (window.__lenis) window.__lenis.scrollTo(target, { offset: -90, duration: 0.8 });
    else target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <header className="page-head" style={{ paddingBottom: 52 }}>
        <div className="container">
          <div className="eyebrow"><b>06</b> — Résumé</div>
          <div className="res-head-grid">
            <h1 className="h1" data-split="words">The one-page<br />version.</h1>
            <div className="res-head-copy">
              <p className="lede">My original résumé, embedded below and available as a real PDF download.</p>
              <div className="res-meta">
                <span>1 page</span><i /><span>PDF</span>
              </div>
              <div className="res-head-actions">
                <a className="btn btn-primary btn-dl" href={PDF} download="Vishant_Kumar_Resume.pdf">Download PDF</a>
                <button className="btn btn-glass" type="button" onClick={goToPreview}>View résumé</button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="preview" style={{ padding: '6px 0 0' }}>
        <div className="container">
          <div className="resume-stage">
            <div className="stage-tools">
              <span>1 / 1</span>
              <a className="icon-btn" href={PDF} target="_blank" rel="noreferrer" title="Open résumé PDF" aria-label="Open résumé PDF in a new tab"><ArrowUpRight /></a>
            </div>

            <div className="pdf-stage">
              <iframe
                title="Vishant Kumar résumé PDF preview"
                src={`${PDF}#toolbar=0&navpanes=0&view=FitH`}
              />
              <a className="pdf-open" href={PDF} target="_blank" rel="noreferrer">
                Open PDF in a new tab <ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="res-glance">
            <div className="plain-card" data-reveal>
              <small>The short version</small>
              <h4>Full Stack Developer</h4>
              <p>{site.hero.desc}</p>
            </div>
            <div className="plain-card" data-reveal>
              <small>Signature stack</small>
              <h4>React.js · Django</h4>
              <p>PostgreSQL, MongoDB, JWT, Tailwind CSS, REST APIs and protected routes.</p>
            </div>
            <div className="plain-card" data-reveal>
              <small>Education</small>
              <h4>BCA · 2026</h4>
              <p>{edu.degree} — {edu.school}, {edu.year}.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 72 }}>
        <div className="container">
          <div className="cta-panel" style={{ padding: '76px 72px' }} data-reveal>
            <div className="glow" /><div className="glow warm" />
            <div className="eyebrow" style={{ position: 'relative' }}><b>Next</b> — Let's talk</div>
            <h2 className="display-2" data-split="words" style={{ fontSize: 62, marginBottom: 34 }}>Hiring, or just<br /><span className="serif grad-text">curious?</span></h2>
            <div className="cta-actions">
              <Link className="btn btn-primary" to="/talk">Talk with me <Arrow /></Link>
              <a className="btn btn-glass btn-dl" href={PDF} download="Vishant_Kumar_Resume.pdf">Download résumé</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
