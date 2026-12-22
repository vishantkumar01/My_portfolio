import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Arrow, Download } from '../ui/Icons';
import { navItems, site } from '../../data/portfolio';
import { gsap, useGSAP } from '../../animations/gsap';

export default function Navbar() {
  const navRef = useRef(null);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    if (!open) return undefined;
    window.__lenis?.stop();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = previous;
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useGSAP(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.from('.nav-in > *', {
      y: -14,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.06,
      delay: 1.9,
    });
  }, { scope: navRef });

  const active = location.pathname;
  const isTalk = active === '/talk';

  return (
    <>
      <header className="nav" ref={navRef}>
        <div className="nav-in">
          <Link className="brand" to="/" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
            <span className="logo">{site.logoLetter}</span>
            <span className="brand-name">{site.monogram}</span>
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-actions">
            <NavLink className={({ isActive }) => `nav-contact${isActive ? ' active' : ''}`} to="/contact" onClick={() => setOpen(false)}>
              Contact
            </NavLink>
            <Link className={`btn btn-glass btn-nav${isTalk ? ' active' : ''}`} to="/talk" onClick={() => setOpen(false)}>
              Talk with me <Arrow />
            </Link>
            <Link className="icon-btn" to="/resume" title="Open résumé" aria-label="Open résumé" onClick={() => setOpen(false)}>
              <Download />
            </Link>
            <button
              className={`hamb${open ? ' is-open' : ''}`}
              type="button"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((value) => !value)}
            >
              <span /><span />
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-menu${open ? ' open' : ''}`} id="mobile-menu" aria-hidden={!open}>
        <div className="mobile-menu-in">
          <div className="mobile-menu-head">
            <span className="mono-label">Menu</span>
            <button className="icon-btn" type="button" onClick={() => setOpen(false)} aria-label="Close menu">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <path d="m3.5 3.5 9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          </div>
          <nav className="mobile-links" aria-label="Mobile primary">
            {navItems.map((item, index) => (
              <NavLink key={item.to} to={item.to} end={item.end} onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
                <span>{String(index + 1).padStart(2, '0')}</span>{item.label}
              </NavLink>
            ))}
            <NavLink to="/contact" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span>07</span>Contact
            </NavLink>
            <NavLink to="/talk" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'active' : '')}>
              <span>08</span>Talk with me
            </NavLink>
          </nav>
          <div className="mobile-menu-foot">
            <span className="avail"><i />{site.availability}</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <span>{site.location} · {site.timezone}</span>
          </div>
        </div>
      </div>
    </>
  );
}
