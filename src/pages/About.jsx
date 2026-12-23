import { Link } from 'react-router-dom';
import { Arrow } from '../components/ui/Icons';
import { education, site, stats } from '../data/portfolio';

export default function About() {
  const edu = education[0];

  return (
    <>
      <header className="page-head">
        <div className="container">
          <div className="eyebrow"><b>02</b> — About</div>
          <div className="head-grid">
            <h1 className="h1" data-split="words">Full stack,<br />from schema to screen.</h1>
            <p className="lede">{site.hero.lede}</p>
          </div>
        </div>
      </header>

      <section className="section-tight" style={{ paddingTop: 20 }}>
        <div className="container about-spread">
          <div className="portrait tall" data-reveal>
            <div className="head" /><div className="sil" /><div className="rim" />
            <div className="p-frame" />
            <div className="p-caption"><i />Portrait · {site.location.split(',')[0]}</div>
          </div>
          <div className="about-blocks">
            <div data-reveal>
              <span className="ab-label">Now</span>
              <h3>Building responsive full-stack products.</h3>
              <p className="block-lede">{site.hero.lede}</p>
              <p>{site.hero.desc}</p>
            </div>
            <div data-reveal>
              <span className="ab-label">Stack</span>
              <h3>React.js, Django and real databases.</h3>
              <p>
                JavaScript, Python, HTML5 and CSS3 on the front. React.js, Redux, Context API,
                React Router and Tailwind CSS for interfaces; Django, REST API design, middleware
                and the MVT architecture on the server.
              </p>
            </div>
            <div data-reveal>
              <span className="ab-label">Data &amp; auth</span>
              <h3>PostgreSQL, MongoDB and protected routes.</h3>
              <p>
                Modelled relational data in PostgreSQL and document data in MongoDB. Implemented
                JWT authentication, secure password hashing, role-based access control and
                protected routes across four delivered projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="stat-band">
        <div className="container stat-grid">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <b>{stat.value}</b><span>{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="eyebrow"><b>Education</b> — Foundations</div>
          <div className="edu-card" data-reveal>
            <div>
              <h3>{edu.degree}</h3>
              <p>{edu.school}</p>
            </div>
            <div className="edu-meta">
              <b>{edu.year}</b>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-panel" data-reveal>
            <div className="glow" /><div className="glow warm" />
            <div className="eyebrow" style={{ position: 'relative' }}><b>Next</b> — The longer story</div>
            <h2 className="display-2" data-split="words">Want the longer story?<br /><span className="serif grad-text">Let's talk.</span></h2>
            <div className="cta-actions">
              <Link className="btn btn-primary" to="/talk">Talk with me <Arrow /></Link>
              <Link className="btn btn-glass" to="/resume">See my résumé</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
