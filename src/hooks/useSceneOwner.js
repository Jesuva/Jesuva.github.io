import { useEffect, useState } from 'react';

/** Section id → scene phase. One fabric, many topologies. */
const TARGETS = [
  ['top', 'hero'],
  ['about', 'about'],
  ['systems', 'systems'],
  ['skills', 'skills'],
  ['experience', 'experience'],
  ['writing', 'writing'],
  ['contact', 'contact']
];

function visibleHeight(el) {
  const rect = el.getBoundingClientRect();
  const top = Math.max(rect.top, 0);
  const bottom = Math.min(rect.bottom, window.innerHeight);
  return Math.max(0, bottom - top);
}

export function useSceneOwner(enabled) {
  const [owner, setOwner] = useState('hero');

  useEffect(() => {
    if (!enabled) return undefined;
    let frame = 0;

    const measure = () => {
      frame = 0;
      let best = null;
      let bestPx = 72;
      TARGETS.forEach(([id, name]) => {
        const el = document.getElementById(id);
        if (!el) return;
        const px = visibleHeight(el);
        if (px > bestPx) {
          best = name;
          bestPx = px;
        }
      });
      // Keep last phase when nothing clearly owns the viewport (avoids fabric flicker).
      if (!best) return;
      setOwner((current) => (current === best ? current : best));
      document.documentElement.dataset.scene = best;
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
      delete document.documentElement.dataset.scene;
    };
  }, [enabled]);

  return enabled ? owner : 'none';
}
