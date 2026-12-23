import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Arrow, Download } from '../ui/Icons';
import { navItems, site } from '../../data/portfolio';
import { gsap, useGSAP } from '../../animations/gsap';

function NavLabel({ text }) {
  const ref = useRef(null);

  // GSAP owns both transforms so CSS translateY(110%) cannot leave a residual pixel y offset.
  useGSAP(() => {
    const [first, second] = ref.current.children;
    gsap.set(first, { y: 0, yPercent: 0 });
    gsap.set(second, { y: 0, yPercent: 110 });
  }, { scope: ref });

  const roll = (enter) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const [first, second] = el.children;
    gsap.killTweensOf([first, second]);
    gsap.to(first, { y: 0, yPercent: enter ? -110 : 0, duration: 0.34, ease: 'power3.inOut' });
    gsap.to(second, { y: 0, yPercent: enter ? 0 : 110, duration: 0.34, ease: 'power3.inOut' });
  };

  return (
    <span className="nav-label" ref={ref} onMouseEnter={() => roll(true)} onMouseLeave={() => roll(false)}>
      <span>{text}</span>
      <span className="nav-label-clone" aria-hidden="true" data-text={text} />
    </span>
  );
}

export default function Navbar() {
  const navRef = useRef(null);
  const menuRef = useRef(null);
  const linksRef = useRef(null);
  const indicatorRef = useRef(null);
  const firstIndicator = useRef(true);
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
      stagger: 0.07,
      delay: 1.9,
    });
    gsap.to('.nav-bg', {
      opacity: 1,
      ease: 'none',
      scrollTrigger: { start: 40, end: 220, scrub: 0.4 },
    });
  }, { scope: navRef });

  useGSAP(() => {
    const wrap = linksRef.current;
    const dot = indicatorRef.current;
    if (!wrap || !dot) return undefined;

    const position = (animate) => {
      const activeLink = wrap.querySelector('.nav-link.active');
      if (!activeLink) {
        gsap.to(dot, { autoAlpha: 0, duration: 0.2 });
        return;
      }
      const x = activeLink.offsetLeft + activeLink.offsetWidth / 2;
      const y = activeLink.offsetTop + activeLink.offsetHeight - 1;
      if (animate && !firstIndicator.current) {
        gsap.to(dot, { x, y, autoAlpha: 1, duration: 0.45, ease: 'power3.out', overwrite: true });
      } else {
        gsap.set(dot, { x, y, autoAlpha: 1 });
        firstIndicator.current = false;
      }
    };

    position(!firstIndicator.current);
    document.fonts.ready.then(() => position(false));
    const onResize = () => position(false);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, { scope: navRef, dependencies: [location.pathname] });

  useGSAP(() => {
    const menu = menuRef.current;
    if (!menu) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (open) {
      gsap.set(menu, { autoAlpha: 1 });
      if (!reduced) {
        gsap.fromTo(
          menu.querySelectorAll('.mobile-menu-head, .mobile-links a, .mobile-menu-foot'),
          { y: 16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.42, stagger: 0.035, ease: 'power3.out', clearProps: 'transform,opacity' },
        );
      }
    } else {
      gsap.to(menu, { autoAlpha: 0, duration: reduced ? 0 : 0.25, ease: 'power2.in' });
    }
  }, { scope: menuRef, dependencies: [open] });

  const active = location.pathname;
  const isTalk = active === '/talk';

  return (
    <>
      <header className="nav" ref={navRef}>
        <div className="nav-bg" aria-hidden="true" />
        <div className="nav-in">
          <Link className="brand" to="/" aria-label={`${site.name} — home`} onClick={() => setOpen(false)}>
            <span className="logo">{site.logoLetter}</span>
            <span className="brand-name">{site.monogram}</span>
          </Link>

          <nav className="nav-links" aria-label="Primary" ref={linksRef}>
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                <NavLabel text={item.label} />
              </NavLink>
            ))}
            <span className="nav-indicator" ref={indicatorRef} aria-hidden="true" />
          </nav>

          <div className="nav-actions">
            <NavLink className={({ isActive }) => `nav-contact${isActive ? ' active' : ''}`} to="/contact" onClick={() => setOpen(false)}>
              <NavLabel text="Contact" />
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

      <div className={`mobile-menu${open ? ' open' : ''}`} id="mobile-menu" aria-hidden={!open} ref={menuRef}>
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
