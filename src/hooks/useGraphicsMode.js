import { useState } from 'react';

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

export function useGraphicsMode() {
  const [mode] = useState(() => {
    if (typeof window === 'undefined') return 'static';
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return !reduce && hasWebGL() ? 'webgl' : 'static';
  });
  return mode;
}
