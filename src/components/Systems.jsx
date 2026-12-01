import { useEffect, useState } from 'react';
import { FEATURED_COUNT, systems, tagMatches } from '../data/content';
import { layer } from '../data/layers';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

function SystemCard({ system, index, open, dim, quiet, match, onToggle, skillFocus }) {
  const [ref, visible] = useReveal();
  const panelId = `${system.id}-story`;

  const handleMouseMove = (event) => {
    const node = event.currentTarget;
    const rect = node.getBoundingClientRect();
    const px = event.clientX - rect.left;
    const py = event.clientY - rect.top;
    node.style.setProperty('--mx', `${px}px`);
    node.style.setProperty('--my', `${py}px`);
    const rx = ((py / rect.height) - 0.5) * -10;
    const ry = ((px / rect.width) - 0.5) * 12;
    node.style.setProperty('--tilt-x', `${rx.toFixed(2)}deg`);
    node.style.setProperty('--tilt-y', `${ry.toFixed(2)}deg`);
  };

  const handleMouseLeave = (event) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <article
      id={`${system.id}-card`}
      ref={ref}
      data-enter="unfold"
      data-visible={visible ? 'true' : 'false'}
      className={`system-card ${open ? 'system-card--open' : ''} ${dim ? 'system-card--dim' : ''} ${quiet ? 'system-card--quiet' : ''} ${match ? 'system-card--match' : ''}`}
      style={{ '--enter-delay': `${(index % 3) * 110}ms` }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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
            <span className={`tag ${tagMatches(tag, skillFocus) ? 'tag--hot' : ''}`} key={tag}>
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
    document.getElementById(`${openId}-card`)?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    return () => window.removeEventListener('keydown', onKey);
  }, [openId, onToggle]);

  return (
    <section id="systems" className="section">
      <div className="container">
        <SectionHeading
          eyebrow={layer('systems').eyebrow}
          title="Flagship builds, by the numbers."
          sub="Open a project for the public result. Company names stay off the page."
        />

        <div className="systems__grid">
          {visible.map((system, index) => {
            const match = Boolean(skillFocus) && system.tags.some((tag) => tagMatches(tag, skillFocus));
            return (
              <SystemCard
                system={system}
                index={index}
                key={system.id}
                open={openId === system.id}
                dim={Boolean(openId) && openId !== system.id}
                quiet={Boolean(skillFocus) && !match && openId !== system.id}
                match={match}
                onToggle={onToggle}
                skillFocus={skillFocus}
              />
            );
          })}
        </div>

        {hiddenCount > 0 && (
          <button type="button" className="systems__more" onClick={() => setShowAll((value) => !value)} aria-expanded={showAll}>
            {showAll ? 'Show fewer systems' : `Show ${hiddenCount} more systems`}
          </button>
        )}
      </div>
    </section>
  );
}
