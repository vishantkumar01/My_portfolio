import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Up } from '../ui/Icons';
import { navItems, site } from '../../data/portfolio';

function BandGroup() {
  return (
    <>
      {[0, 1, 2].map((n) => (
        <Fragment key={n}>
          <span>LET'S WORK TOGETHER</span>
          <ArrowUpRight />
        </Fragment>
      ))}
    </>
  );
}

export default function Footer() {
  const wordmark = site.brand.toUpperCase();

  const backToTop = () => {
    if (window.__lenis) window.__lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="f-band" aria-hidden="true">
        <div className="f-band-track">
          <BandGroup />
          <BandGroup />
        </div>
      </div>

      <div className="container footer-grid">
        <div className="f-brand">
          <Link className="brand" to="/" aria-label={`${site.name} — home`}>
            <span className="logo">{site.logoLetter}</span>
            <span className="brand-name">{site.monogram}</span>
          </Link>
          <p>{site.footerBlurb}</p>
        </div>

        <div className="f-col">
          <small>Explore</small>
          {navItems.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
          <Link to="/contact">Contact</Link>
        </div>

        <div className="f-col">
          <small>Elsewhere</small>
          {site.socials.map((social) => (
            <a key={social.label} href={social.url} target="_blank" rel="noreferrer">{social.label}</a>
          ))}
        </div>

        <div className="f-col">
          <small>Get in touch</small>
          <a className="f-email" href={`mailto:${site.email}`}>{site.email}</a>
          <span className="avail"><i />{site.availability}</span>
          <a href={site.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 {site.name}. All rights reserved.</span>
        <span>Designed &amp; built with intent</span>
        <button className="to-top" type="button" onClick={backToTop}>
          Back to top <span className="icon-btn"><Up /></span>
        </button>
      </div>

      <div className="footer-word" aria-hidden="true">{wordmark}</div>
    </footer>
  );
}
