import { Link } from 'react-router-dom';
import { education, stats } from '../data/portfolio';

export default function Experience() {
  return (
    <>
      <header className="page-head" style={{ paddingBottom: 56 }}>
        <div className="container">
          <div className="eyebrow"><b>05</b> — Experience</div>
          <div className="head-grid">
            <div>
              <h1 className="h1" data-split="words">The background<br />behind the build.</h1>
              <div className="exp-head-stats">
                {stats.slice(0, 3).map((stat) => (
                  <div key={stat.label}><b>{stat.value}</b><span>{stat.label}</span></div>
                ))}
              </div>
            </div>
            <div>
              <p className="lede">My source résumé lists no employment history yet. Education and project work are documented here until real experience is added.</p>
              <a className="btn btn-glass btn-sm btn-dl" href="/Vishant_Kumar_Resume.pdf" download="Vishant_Kumar_Resume.pdf" style={{ marginTop: 22 }}>Download CV</a>
            </div>
          </div>
        </div>
      </header>

      <section className="section-tight" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="eyebrow"><b>Education</b> — Foundations</div>
          <h2 className="h2" data-split="words" style={{ marginBottom: 36, maxWidth: '14ch' }}>Where it started.</h2>
          <div className="two-col">
            {education.map((item) => (
              <div className="plain-card" key={item.degree} data-reveal>
                <small>{item.year}</small>
                <h4>{item.degree}</h4>
                <p>{item.school}</p>
                <div className="pc-meta"><span>{item.year}</span><span className="pc-year">Saharanpur</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="closing-line">
        <div className="container">
          <p>Want to see the work instead? The four delivered projects are one click away.</p>
          <Link className="tlink" to="/projects">View projects →</Link>
        </div>
      </section>
    </>
  );
}
