import { useEffect } from 'react';
import { gsap } from '../../animations/gsap';

export default function Cursor() {
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;

    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    const label = document.createElement('span');
    label.textContent = 'VIEW';
    ring.appendChild(label);
    document.body.append(dot, ring);

    const dotX = gsap.quickTo(dot, 'x', { duration: 0.12, ease: 'power3.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.12, ease: 'power3.out' });
    const ringX = gsap.quickTo(ring, 'x', { duration: 0.45, ease: 'power3.out' });
    const ringY = gsap.quickTo(ring, 'y', { duration: 0.45, ease: 'power3.out' });

    let shown = false;
    const move = (event) => {
      if (!shown) {
        shown = true;
        gsap.to([dot, ring], { autoAlpha: 1, duration: 0.3 });
      }
      dotX(event.clientX);
      dotY(event.clientY);
      ringX(event.clientX);
      ringY(event.clientY);
    };

    const over = (event) => {
      const view = event.target.closest('.shot, .work-card, .proj-card, .art-photo, .portrait');
      const interactive = event.target.closest('a, button, .chip, .faq-q');
      ring.classList.toggle('is-view', Boolean(view));
      ring.classList.toggle('is-active', Boolean(interactive) && !view);
    };

    const leave = () => {
      ring.classList.remove('is-view', 'is-active');
    };

    window.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseover', over, { passive: true });
    document.addEventListener('mouseleave', leave);

    return () => {
      window.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.removeEventListener('mouseleave', leave);
      gsap.killTweensOf([dot, ring]);
      dot.remove();
      ring.remove();
    };
  }, []);

  return null;
}
