import { gsap, ScrollTrigger, useGSAP } from '../animations/gsap';
import { createSplitReveals } from '../animations/textReveal';
import { setupCardTilt } from '../animations/cardInteractions';

export function usePageAnimations(scopeRef, contentKey) {
  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !scopeRef.current || contentKey === 0) return undefined;

      const scope = scopeRef.current;
      const mobile = window.matchMedia('(max-width: 820px)').matches;
      const q = gsap.utils.selector(scope);

      gsap.from(scope, {
        opacity: 0,
        y: mobile ? 6 : 10,
        duration: mobile ? 0.3 : 0.45,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
      });

      // Hero / page-head text reveal (split headings animate separately).
      const intro = q('.hero-copy > *:not([data-split]), .page-head .eyebrow, .head-grid > *:not([data-split]), .res-head-grid > *:not([data-split]), .talk-title .line:not([data-split])');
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

      const revertSplits = createSplitReveals(q, { mobile });

      const cardGroups = [
        { sel: '.work-card', stagger: 0.09 },
        { sel: '.proj-card', stagger: 0.1 },
        { sel: '.sc', stagger: 0.08 },
        { sel: '.plain-card, .edu-card, .info-card', stagger: 0.1 },
        { sel: '.exp-head-stats > div, .stat, .stack-chip', stagger: 0.06 },
        { sel: '.arc-row, .collab-card, .social-row, .status-strip span', stagger: 0.05 },
      ];
      const cardEls = new Set();
      cardGroups.forEach(({ sel, stagger }) => {
        const els = q(sel);
        els.forEach((el) => cardEls.add(el));
        if (!els.length) return;
        ScrollTrigger.batch(els, {
          start: mobile ? 'top 94%' : 'top 90%',
          once: true,
          onEnter: (batch) => gsap.from(batch, {
            y: mobile ? 16 : 26,
            opacity: 0,
            duration: mobile ? 0.55 : 0.75,
            ease: 'power3.out',
            stagger,
            clearProps: 'transform,opacity',
            overwrite: true,
          }),
        });
      });

      const reveal = q('[data-reveal]').filter((el) => !cardEls.has(el));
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

      // Resume PDF preview card: subtle entrance only (no transform/color changes on .pdf-stage or .pdf-open).
      const stage = q('.resume-stage');
      if (stage.length) {
        gsap.from(stage, {
          y: mobile ? 10 : 18,
          opacity: 0,
          duration: mobile ? 0.55 : 0.75,
          ease: 'power3.out',
          scrollTrigger: { trigger: stage[0], start: mobile ? 'top 94%' : 'top 88%', once: true },
          clearProps: 'transform,opacity',
        });
      }

      const extras = q('.email-row, .orbit-col, .form-panel .field, .contact-socials');
      if (extras.length) {
        ScrollTrigger.batch(extras, {
          start: mobile ? 'top 94%' : 'top 90%',
          once: true,
          onEnter: (batch) => gsap.from(batch, {
            y: mobile ? 12 : 18,
            opacity: 0,
            duration: mobile ? 0.5 : 0.65,
            ease: 'power3.out',
            stagger: 0.04,
            clearProps: 'transform,opacity',
            overwrite: true,
          }),
        });
      }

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

      const clearTilt = setupCardTilt(q);

      // Keep trigger positions accurate once real screenshots finish loading.
      const images = Array.from(scope.querySelectorAll('img'));
      const onImageLoad = () => ScrollTrigger.refresh();
      images.forEach((img) => {
        if (!img.complete) img.addEventListener('load', onImageLoad, { once: true });
      });
      const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 300);

      return () => {
        clearTilt();
        revertSplits();
        window.clearTimeout(refreshTimer);
        images.forEach((img) => img.removeEventListener('load', onImageLoad));
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    },
    { scope: scopeRef, dependencies: [contentKey] },
  );
}
