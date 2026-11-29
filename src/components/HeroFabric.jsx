import { Component, lazy, Suspense, useEffect, useState } from 'react';

const HeroScene = lazy(() => import('./HeroScene.jsx'));

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(window.WebGLRenderingContext && (canvas.getContext('webgl2') || canvas.getContext('webgl')));
  } catch {
    return false;
  }
}

function StaticFabric() {
  return (
    <div className="hero-scene hero-scene--static" aria-hidden="true">
      <svg viewBox="0 0 640 420" className="hero-scene__svg">
        <g fill="none" stroke="#5eead4" strokeWidth="1.2" opacity="0.45">
          <path d="M80 80 H240 V200 H400 V90 H560" />
          <path d="M80 210 H200 V320 H420 V210 H560" />
          <path d="M240 80 V320" />
          <path d="M400 90 V320" />
          <path d="M140 140 H320 V260 H500" />
        </g>
        <g fill="#5eead4">
          <circle cx="80" cy="80" r="4" />
          <circle cx="240" cy="80" r="4" />
          <circle cx="400" cy="90" r="4" />
          <circle cx="560" cy="90" r="5" />
          <circle cx="200" cy="210" r="4" />
          <circle cx="420" cy="210" r="4" />
          <circle cx="320" cy="260" r="4" />
        </g>
        <g fill="#f5a623">
          <circle cx="240" cy="200" r="6" />
          <circle cx="400" cy="320" r="6" />
          <circle cx="140" cy="140" r="5" />
        </g>
      </svg>
    </div>
  );
}

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <StaticFabric />;
    return this.props.children;
  }
}

export default function HeroFabric() {
  const [mode, setMode] = useState('static');

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setMode(!reduce && hasWebGL() ? 'webgl' : 'static');
  }, []);

  if (mode !== 'webgl') return <StaticFabric />;

  return (
    <SceneBoundary>
      <Suspense fallback={<StaticFabric />}>
        <HeroScene />
      </Suspense>
    </SceneBoundary>
  );
}
