import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow, ArrowUpRight, Copy } from '../components/ui/Icons';
import { site, talkCollab } from '../data/portfolio';

export default function Talk() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <div className="talk-hero">
        <div className="orbit-rings" aria-hidden="true"><i className="rg1" /><i className="rg2" /><i className="rg3" /><i className="rg4" /></div>
        <div className="glow" />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div className="eyebrow"><b>07</b> — Talk with me</div>
          <h1 className="talk-title">
            <span className="line" data-split="words">Have an idea?</span>
            <span className="line" data-split="words">Let's make it</span>
            <span className="line" data-split="words"><span className="serif grad-text">happen.</span></span>
          </h1>
        </div>
      </div>

      <div className="container">
        <div className="status-strip">
          <span><i style={{ background: 'var(--signal)', boxShadow: '0 0 8px var(--signal)' }} />{site.availabilityLong}</span>
          <span>Based in {site.location}</span>
          <span>{site.timezone}</span>
        </div>
      </div>

      <section className="section" style={{ paddingBottom: 84 }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: 32, marginBottom: 34, flexWrap: 'wrap' }}>
            <div>
              <div className="eyebrow"><b>Ways to work together</b></div>
              <h2 className="h2" data-split="words" style={{ maxWidth: '14ch' }}>Pick a starting point.</h2>
            </div>
            <p className="muted" style={{ maxWidth: '34ch', fontSize: 15.5 }}>No pitch deck needed. Tell me what you're making and where it's stuck.</p>
          </div>
          <div className="collab">
            {talkCollab.map((item) => (
              <Link className={`collab-card${item.on ? ' on' : ''}`} to="/contact" key={item.n} data-reveal>
                <span className="n">{item.n}</span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
                <Arrow />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-tight" style={{ paddingTop: 8, paddingBottom: 110 }}>
        <div className="container talk-grid">
          <div>
            <div className="eyebrow"><b>Say hello</b> — Email</div>
            <div className="email-row">
              <a className="email-monument" href={`mailto:${site.email}`}>{site.email}</a>
              <button className="icon-btn" type="button" title={copied ? 'Copied' : 'Copy email'} aria-label="Copy email address" onClick={copyEmail}>
                <Copy />
              </button>
              <span className={`copy-toast${copied ? ' show' : ''}`} aria-live="polite">
                {copied ? 'Copied to clipboard' : ''}
              </span>
            </div>

            <div className="eyebrow"><b>Elsewhere</b> — Socials</div>
            <div className="social-list">
              {site.socials.map((social) => (
                <a className="social-row" href={social.url} target="_blank" rel="noreferrer" key={social.label}>
                  <b>{social.label}</b><span>{social.handle}</span><ArrowUpRight />
                </a>
              ))}
              <a className="social-row" href={site.whatsapp} target="_blank" rel="noreferrer">
                <b>WhatsApp</b><span>{site.phone}</span><ArrowUpRight />
              </a>
            </div>
          </div>

          <div className="orbit-col">
            <small>Start here</small>
            <Link className="orbit-cta" to="/contact" aria-label="Say hello — go to contact">
              <span className="disc" />
              <svg className="ring-text" viewBox="0 0 200 200" aria-hidden="true">
                <defs>
                  <path id="ringPath" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                </defs>
                <text><textPath href="#ringPath" startOffset="0">TALK WITH ME · SAY HELLO · LET'S BUILD · </textPath></text>
              </svg>
              <span className="center"><b>SAY HELLO</b><ArrowUpRight /></span>
            </Link>
            <p>Tell me what you're building and where it's stuck.</p>
          </div>
        </div>
      </section>
    </>
  );
}
