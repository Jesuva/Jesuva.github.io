import { lazy, Suspense } from 'react';
import SceneBoundary from './SceneBoundary';

const HeroScene = lazy(() => import('./HeroScene.jsx'));

function StaticFabric({ phase = 'hero' }) {
  return (
    <div className={`hero-scene hero-scene--static hero-scene--${phase}`} aria-hidden="true">
      <svg viewBox="0 0 640 420" className="hero-scene__svg">
        <g className="hero-scene__static-links" fill="none" stroke="#5eead4" strokeWidth="1.2" opacity="0.45">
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
        <g fill="#7c9cff">
          <circle cx="240" cy="200" r="6" />
          <circle cx="400" cy="320" r="6" />
          <circle cx="140" cy="140" r="5" />
        </g>
        <circle className="hero-scene__packet" cx="80" cy="80" r="3.5" fill="#5eead4">
          <animateMotion dur="5.5s" repeatCount="indefinite" path="M0 0 H160 V120 H160" />
        </circle>
        <circle className="hero-scene__packet" cx="140" cy="140" r="3" fill="#7c9cff">
          <animateMotion dur="7s" repeatCount="indefinite" path="M0 0 H180 V120 H180" begin="1.2s" />
        </circle>
      </svg>
    </div>
  );
}

export default function HeroFabric({ live = true, mode = 'static', phase = 'hero' }) {
  if (mode !== 'webgl') return <StaticFabric phase={phase} />;
  if (!live) return <StaticFabric phase={phase} />;

  return (
    <SceneBoundary fallback={<StaticFabric phase={phase} />}>
      <Suspense fallback={<StaticFabric phase={phase} />}>
        <HeroScene phase={phase === 'none' ? 'hero' : phase} />
      </Suspense>
    </SceneBoundary>
  );
}
