import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { StaticOrb } from './SceneFallback';

const WebGLHero = lazy(() => import('./WebGLHero'));

function detectTier() {
  if (typeof window === 'undefined') return 'off';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return 'off';

  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return 'off';
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {
    return 'off';
  }

  const compact = window.matchMedia('(max-width: 820px), (pointer: coarse)').matches;
  const lowPower = (navigator.hardwareConcurrency || 4) <= 4
    || (navigator.deviceMemory && navigator.deviceMemory <= 4);
  return compact || lowPower ? 'lite' : 'full';
}

export default function HeroScene() {
  const shellRef = useRef(null);
  const [tier, setTier] = useState(detectTier);
  const [visible, setVisible] = useState(true);
  const [docVisible, setDocVisible] = useState(() => !document.hidden);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const compact = window.matchMedia('(max-width: 820px), (pointer: coarse)');
    const onChange = () => setTier(detectTier());
    motion.addEventListener('change', onChange);
    compact.addEventListener('change', onChange);
    return () => {
      motion.removeEventListener('change', onChange);
      compact.removeEventListener('change', onChange);
    };
  }, []);

  useEffect(() => {
    const onVis = () => setDocVisible(!document.hidden);
    document.addEventListener('visibilitychange', onVis);
    const el = shellRef.current;
    if (!el || tier === 'off') return () => document.removeEventListener('visibilitychange', onVis);

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange', onVis);
    };
  }, [tier]);

  const active = visible && docVisible;

  return (
    <div className="scene-shell" ref={shellRef} data-tier={tier} data-active={active ? 'true' : 'false'} aria-hidden="true">
      <div className="scene-halo" />
      {tier === 'off' ? <StaticOrb /> : (
        <Suspense fallback={<StaticOrb />}>
          <WebGLHero tier={tier} active={active} />
        </Suspense>
      )}
    </div>
  );
}
