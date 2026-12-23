import { Link } from 'react-router-dom';
import { Arrow } from '../components/ui/Icons';
import { skillIcons } from '../components/ui/iconMaps';
import { signatureStack, skillGroups } from '../data/portfolio';

export default function Skills() {
  return (
    <>
      <header className="page-head">
        <div className="container">
          <div className="eyebrow"><b>03</b> — Skills</div>
          <div className="head-grid">
            <h1 className="h1" data-split="words">Tools I think in.</h1>
            <div>
              <p className="lede">A stack chosen for speed, longevity and the freedom to make things feel good.</p>
              <p style={{
                marginTop: 18, font: '500 10.5px var(--mono)', letterSpacing: '.15em', color: 'var(--amber)',
                textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 9,
              }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--amber)', boxShadow: '0 0 10px var(--amber)' }} />
                React.js · Django · PostgreSQL · MongoDB
              </p>
            </div>
          </div>
        </div>
      </header>

      <section className="section-tight" style={{ paddingTop: 16 }}>
        <div className="container">
          <div className="bento">
            {skillGroups.map((group) => {
              const Icon = skillIcons[group.icon];
              return (
                <div className={`sc ${group.key}`} key={group.key} data-reveal>
                  <div className="sc-head">
                    <span className="sc-num">{group.num}</span>
                    <span className="sc-ico"><Icon /></span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.blurb}</p>
                  <div className="strength-row">
                    {group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 8 }}>
        <div className="container">
          <div className="eyebrow"><b>Signature stack</b> — The daily five</div>
          <div className="stack-strip">
            {signatureStack.map((item) => (
              <span className="stack-chip" key={item.label}><i>{item.short}</i>{item.label}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 12 }}>
        <div className="container">
          <div className="cta-panel" style={{ padding: '76px 72px' }} data-reveal>
            <div className="glow" /><div className="glow warm" />
            <div className="eyebrow" style={{ position: 'relative' }}><b>Next</b> — Proof</div>
            <h2 className="display-2" data-split="words" style={{ fontSize: 62, marginBottom: 34 }}>See these tools<br /><span className="serif grad-text">at work.</span></h2>
            <div className="cta-actions">
              <Link className="btn btn-primary" to="/projects">View projects <Arrow /></Link>
              <Link className="btn btn-glass" to="/experience">Education &amp; background</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
