import { gsap, ScrollTrigger, useGSAP } from '../animations/gsap';

export function usePageAnimations(scopeRef, pathname) {
  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !scopeRef.current) return undefined;

      const scope = scopeRef.current;
      const mobile = window.matchMedia('(max-width: 820px)').matches;
      const q = gsap.utils.selector(scope);

      // Subtle route entrance.
      gsap.from(scope, {
        opacity: 0,
        y: mobile ? 6 : 10,
        duration: mobile ? 0.3 : 0.45,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      // Hero / page-head text reveal.
      const intro = q('.hero-copy > *, .page-head .eyebrow, .page-head .h1, .head-grid > *, .res-head-grid > *, .talk-title .line');
      if (intro.length) {
        gsap.from(intro, {
          y: mobile ? 16 : 26,
          opacity: 0,
          duration: mobile ? 0.7 : 0.9,
          ease: 'power3.out',
          stagger: mobile ? 0.04 : 0.06,
          delay: 0.08,
          clearProps: 'transform,opacity',
        });
      }

      // ScrollTrigger section reveals.
      const reveal = q('[data-reveal]');
      reveal.forEach((el) => {
        gsap.from(el, {
          y: mobile ? 18 : 28,
          opacity: 0,
          duration: mobile ? 0.65 : 0.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: mobile ? 'top 92%' : 'top 88%', once: true },
          clearProps: 'transform,opacity',
        });
      });

      const line = q('.closing-line p');
      if (line.length) {
        gsap.from(line, {
          y: 20,
          opacity: 0,
          duration: mobile ? 0.7 : 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: line[0], start: 'top 82%', once: true },
          clearProps: 'transform,opacity',
        });
      }

      // Desktop-only gentle parallax on the 3D hero (disabled on small screens).
      const hero = q('.hero')[0];
      const art = q('.hero-art');
      if (!mobile && hero && art.length) {
        gsap.to(art, {
          y: -32,
          ease: 'none',
          scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 0.7 },
        });
      }

      // Keep trigger positions accurate once real screenshots finish loading.
      const images = Array.from(scope.querySelectorAll('img'));
      const onImageLoad = () => ScrollTrigger.refresh();
      images.forEach((img) => {
        if (!img.complete) img.addEventListener('load', onImageLoad, { once: true });
      });
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

      return () => {
        window.clearTimeout(refreshTimer);
        images.forEach((img) => img.removeEventListener('load', onImageLoad));
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: scopeRef, dependencies: [pathname] },
  );
}
