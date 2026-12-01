import { useEffect, useRef, useState } from 'react';

function shouldReveal(node) {
  const rect = node.getBoundingClientRect();
  const vh = window.innerHeight || 0;
  // Reveal once the top edge reaches the viewport, or after it has
  // already been scrolled past (fast jumps must not leave blanks).
  return rect.top < vh * 0.96;
}

/**
 * Reveals an element once it enters (or has passed) the viewport.
 * Uses IntersectionObserver + scroll + a light poll so clip-path
 * entrances and programmatic scroll jumps cannot leave content blank.
 */
export function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || visible) return undefined;

    let done = false;
    let observer;
    let pollId = 0;

    const reveal = () => {
      if (done) return;
      done = true;
      setVisible(true);
      observer?.disconnect();
      if (pollId) window.clearInterval(pollId);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };

    const onScroll = () => {
      if (shouldReveal(node)) reveal();
    };

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting || shouldReveal(node)) reveal();
        },
        { threshold: 0, rootMargin: '0px 0px -8% 0px' }
      );
      observer.observe(node);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { capture: true, passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    // Poll covers environments / scroll jumps that skip IO + scroll events.
    pollId = window.setInterval(onScroll, 120);

    return () => {
      done = true;
      observer?.disconnect();
      if (pollId) window.clearInterval(pollId);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', onScroll);
    };
  }, [visible]);

  return [ref, visible];
}
