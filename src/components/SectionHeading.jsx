import { useReveal } from '../hooks/useReveal';

/**
 * Lenis-style typography entrance: each word rises from a mask, staggered.
 * Not a simple fade — the headline is revealed like type clearing a shutter.
 */
export default function SectionHeading({ eyebrow, title, sub, align = 'left' }) {
  const [ref, visible] = useReveal();
  const centered = align === 'center';
  const words = String(title).split(/\s+/).filter(Boolean);

  return (
    <div
      ref={ref}
      data-visible={visible ? 'true' : 'false'}
      className={`section-head-row ${centered ? 'section-head-row--center' : ''}`}
    >
      <div className={`section-head ${centered ? 'section-head--center' : ''}`}>
        <div
          className={`eyebrow eyebrow--enter ${centered ? 'eyebrow--center' : ''}`}
          style={{ '--enter-delay': '0ms' }}
        >
          {eyebrow}
        </div>

        <h2 className={`section-heading section-heading--words ${centered ? 'section-heading--center' : ''}`}>
          {words.map((word, index) => (
            <span className="word-mask" key={`${word}-${index}`} style={{ '--i': index }}>
              <span className="word-mask__inner">{word}</span>
              {index < words.length - 1 ? '\u00A0' : null}
            </span>
          ))}
        </h2>

        {sub && (
          <p className="section-sub section-sub--enter" style={{ '--enter-delay': `${120 + words.length * 45}ms` }}>
            {sub}
          </p>
        )}
      </div>
    </div>
  );
}
