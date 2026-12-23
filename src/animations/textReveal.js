import { gsap, SplitText } from './gsap';

/**
 * Cinematic heading reveals using the SplitText plugin already bundled with GSAP.
 * autoSplit re-splits once local fonts finish loading; revert() restores original DOM.
 */
export function createSplitReveals(q, { mobile = false } = {}) {
  const splits = [];

  q('[data-split]').forEach((el) => {
    const chars = el.dataset.split === 'chars';
    const inIntro = Boolean(el.closest('.hero, .page-head, .talk-hero'));

    const split = SplitText.create(el, {
      type: chars ? 'lines,words,chars' : 'lines,words',
      mask: chars ? 'words' : 'lines',
      wordsClass: 'split-word',
      charsClass: 'split-char',
      linesClass: 'split-line',
      aria: 'auto',
      autoSplit: true,
      onSplit(self) {
        return gsap.from(chars ? self.chars : self.words, {
          yPercent: 110,
          opacity: 0,
          duration: mobile ? 0.65 : 0.85,
          ease: 'power3.out',
          stagger: chars ? (mobile ? 0.014 : 0.02) : (mobile ? 0.035 : 0.055),
          delay: inIntro ? 0.1 : 0,
          scrollTrigger: inIntro
            ? undefined
            : { trigger: el, start: mobile ? 'top 92%' : 'top 88%', once: true },
        });
      },
    });

    splits.push(split);
  });

  return () => splits.forEach((split) => split.revert());
}
