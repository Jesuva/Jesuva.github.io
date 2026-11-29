import { useEffect, useState } from 'react';
import { FEATURED_COUNT, systems } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

function tagHot(tag, focus) {
  if (!focus) return false;
  const needle = tag.toLowerCase();
  for (const item of focus) {
    const hay = item.toLowerCase();
    if (hay === needle || hay.includes(needle) || needle.includes(hay)) return true;
  }
  return false;
}

function SystemCard({ system, index, open, onToggle, skillFocus }) {
  const [ref, visible] = useReveal();
  const panelId = `${system.id}-story`;

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  };

  return (
    <article
      ref={ref}
      data-visible={visible}
      className={`system-card reveal ${open ? 'system-card--open' : ''}`}
      style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}
      onMouseMove={handleMouseMove}
      onClick={() => onToggle(open ? null : system.id)}
    >
      <div className="system-card__body">
        <div className="system-card__org">{system.org}</div>
        <h3 className="system-card__name">
          <button
            type="button"
            className="system-card__toggle"
            aria-expanded={open}
            aria-controls={panelId}
            onClick={(event) => {
              event.stopPropagation();
              onToggle(open ? null : system.id);
            }}
          >
            {system.name}
          </button>
        </h3>
        <p className="system-card__desc">{system.description}</p>
        <div className="system-card__metric">
          <div className="system-card__metric-value">{system.metric}</div>
          <div className="system-card__metric-label">{system.metricLabel}</div>
        </div>
        <div className="system-card__tags">
          {system.tags.map((tag) => (
            <span className={`tag ${tagHot(tag, skillFocus) ? 'tag--hot' : ''}`} key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {open && (
        <div className="system-card__story" id={panelId}>
          <p>{system.record}</p>
          <p className="system-card__draft">
            Architecture notes are on request. The result above is the part that is public.
          </p>
        </div>
      )}
    </article>
  );
}

export default function Systems({ openId, onToggle, skillFocus }) {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? systems : systems.slice(0, FEATURED_COUNT);
  const hiddenCount = systems.length - FEATURED_COUNT;

  useEffect(() => {
    if (openId && systems.slice(FEATURED_COUNT).some((system) => system.id === openId)) {
      setShowAll(true);
    }
  }, [openId]);

  useEffect(() => {
    if (!openId) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') onToggle(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [openId, onToggle]);

  return (
    <section id="systems" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="02 · systems"
          title="Flagship builds, by the numbers."
          sub="Three on the table. Open a card for the public record — company names stay off the page."
        />

        <div className="systems__grid">
          {visible.map((system, index) => (
            <SystemCard
              system={system}
              index={index}
              key={system.id}
              open={openId === system.id}
              onToggle={onToggle}
              skillFocus={skillFocus}
            />
          ))}
        </div>

        <button type="button" className="systems__more" onClick={() => setShowAll((value) => !value)} aria-expanded={showAll}>
          {showAll ? 'Show the flagship three' : `Show ${hiddenCount} more systems`}
        </button>
      </div>
    </section>
  );
}
