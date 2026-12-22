import { useEffect } from 'react';
import { gsap } from '../animations/gsap';

export function useMagnetic(pathname) {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const compact = window.innerWidth <= 820;
    const maxX = compact ? 3 : 6;
    const maxY = compact ? 3 : 5;
    const elements = Array.from(document.querySelectorAll('.btn, .circle-btn, .orbit-cta, .icon-btn'));
    const cleanups = elements.map((el) => {
      const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
      const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });

      const move = (event) => {
        const rect = el.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        xTo(gsap.utils.clamp(-maxX, maxX, x * 0.18));
        yTo(gsap.utils.clamp(-maxY, maxY, y * 0.18));
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };

      el.addEventListener('mousemove', move);
      el.addEventListener('mouseleave', leave);
      return () => {
        el.removeEventListener('mousemove', move);
        el.removeEventListener('mouseleave', leave);
        gsap.killTweensOf(el);
      };
    });

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);
}
