import { gsap } from './gsap';

export function setupCardTilt(q) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const compact = window.matchMedia('(max-width: 820px)').matches;
  if (reduced || !fine || compact) return () => {};

  const cards = q('.proj-card, .work-card');
  if (!cards.length) return () => {};
  gsap.set(cards, { transformPerspective: 900 });

  const cleanups = cards.map((card) => {
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.45, ease: 'power3.out' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.45, ease: 'power3.out' });
    const move = (event) => {
      const rect = card.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      ry(px * 6);
      rx(-py * 5);
    };
    const leave = () => { rx(0); ry(0); };
    card.addEventListener('mousemove', move, { passive: true });
    card.addEventListener('mouseleave', leave);
    return () => {
      card.removeEventListener('mousemove', move);
      card.removeEventListener('mouseleave', leave);
      gsap.killTweensOf(card);
      gsap.set(card, { clearProps: 'rotationX,rotationY,transformPerspective' });
    };
  });

  return () => cleanups.forEach((fn) => fn());
}
