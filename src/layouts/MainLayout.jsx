import { Suspense, useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/navbar/Navbar';
import Footer from '../components/footer/Footer';
import { useLenis, useMagnetic, usePageAnimations } from '../hooks';
import { ScrollTrigger } from '../animations/gsap';

const titles = {
  '/': 'Home',
  '/about': 'About',
  '/skills': 'Skills',
  '/projects': 'Projects',
  '/experience': 'Experience',
  '/resume': 'Résumé',
  '/talk': 'Talk with me',
  '/contact': 'Contact',
};

export default function MainLayout() {
  const mainRef = useRef(null);
  const location = useLocation();
  const pathname = location.pathname;

  useLenis();
  usePageAnimations(mainRef, pathname);
  useMagnetic(pathname);

  useEffect(() => {
    document.title = `NOCTURNE — ${titles[pathname] || 'Portfolio'}`;
    if (window.__lenis) window.__lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 140);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar />
      <main className="page active" id="main" ref={mainRef}>
        <Suspense fallback={<div className="route-loading" role="status" aria-live="polite"><span>Loading…</span></div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
