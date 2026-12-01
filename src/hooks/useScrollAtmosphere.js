import { useEffect } from 'react';

/**
 * Drives global CSS atmosphere: scroll progress + soft pointer light.
 * No DOM wallpaper — only custom properties consumers opt into.
 */
export function useScrollAtmosphere(enabled = true) {
  useEffect(() => {
    if (!enabled) return undefined;

    let frame = 0;
    const root = document.documentElement;

    const measure = () => {
      frame = 0;
      const max = root.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      root.style.setProperty('--scroll-progress', progress.toFixed(4));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    const onMove = (event) => {
      root.style.setProperty('--pointer-x', `${event.clientX}px`);
      root.style.setProperty('--pointer-y', `${event.clientY}px`);
      root.style.setProperty('--pointer-nx', ((event.clientX / window.innerWidth) * 2 - 1).toFixed(3));
      root.style.setProperty('--pointer-ny', ((event.clientY / window.innerHeight) * 2 - 1).toFixed(3));
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);
}
