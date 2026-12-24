import { useEffect, useRef, useState } from 'react';
import { gsap, useGSAP } from '../../animations/gsap';

export default function Loader() {
  const root = useRef(null);
  const counter = useRef(null);
  const [done, setDone] = useState(() => (
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));

  useEffect(() => {
    if (done) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [done]);

  useGSAP(
    () => {
      if (done) return;
      const value = { n: 0 };
      const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, onComplete: () => setDone(true) });

      tl.to(value, {
        n: 100,
        duration: 1.65,
        ease: 'power2.inOut',
        onUpdate: () => {
          if (counter.current) counter.current.textContent = String(Math.round(value.n)).padStart(3, '0');
        },
      })
        .to('.loader-count', { y: -16, autoAlpha: 0, duration: 0.45 }, '+=0.08')
        .to('.loader-meta', { autoAlpha: 0, duration: 0.3 }, '<')
        .to('.loader-panel', {
          yPercent: -101,
          duration: 0.85,
          stagger: 0.07,
          ease: 'power4.inOut',
        }, '-=0.2')
        .set(root.current, { display: 'none' });

      return () => tl.kill();
    },
    { scope: root, dependencies: [done] },
  );

  if (done) return null;

  return (
    <div className="nocturne-loader" ref={root} role="status" aria-live="polite" aria-label="Loading experience">
      <div className="loader-count">
        <span ref={counter}>000</span>
        <em>%</em>
      </div>
      <div className="loader-meta">
        <span>Loading experience</span>
        <span>VishantDevX | Full Stack Developer</span>
      </div>
      <div className="loader-panels" aria-hidden="true">
        <i className="loader-panel" />
        <i className="loader-panel" />
        <i className="loader-panel" />
      </div>
    </div>
  );
}
