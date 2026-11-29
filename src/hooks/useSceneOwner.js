import { useEffect, useState } from 'react';

const TARGETS = [
  ['top', 'hero'],
  ['systems', 'systems'],
  ['experience', 'experience']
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
      let best = 'none';
      let bestPx = 80;
      TARGETS.forEach(([id, name]) => {
        const el = document.getElementById(id);
        if (!el) return;
        const px = visibleHeight(el);
        if (px > bestPx) {
          best = name;
          bestPx = px;
        }
      });
      setOwner((current) => (current === best ? current : best));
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
    };
  }, [enabled]);

  return enabled ? owner : 'none';
}
