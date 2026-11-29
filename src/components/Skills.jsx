import { useEffect, useRef, useState } from 'react';
import { skills, systemsForFocus } from '../data/content';
import { layer } from '../data/layers';
import SectionHeading from './SectionHeading';
import CertEdu from './CertEdu';

const GROUPS = [{ category: 'All', items: [] }, ...skills];

export default function Skills({ onFocus, onOpenSystem }) {
  const mapRef = useRef(null);
  const [group, setGroup] = useState('All');
  const [tool, setTool] = useState(null);
  const [lines, setLines] = useState([]);
  const [box, setBox] = useState({ w: 0, h: 0 });

  const matched = systemsForFocus(tool ? [tool] : group === 'All' ? null : skills.find((item) => item.category === group)?.items);

  const publish = (nextGroup, nextTool) => {
    if (nextTool) onFocus([nextTool]);
    else if (nextGroup === 'All') onFocus(null);
    else onFocus(skills.find((item) => item.category === nextGroup)?.items ?? null);
  };

  useEffect(() => {
    const root = mapRef.current;
    if (!root) return undefined;

    const measure = () => {
      if (group === 'All') {
        setLines([]);
        return;
      }
      const rect = root.getBoundingClientRect();
      setBox({ w: rect.width, h: rect.height });
      const source = root.querySelector(`[data-group-btn="${CSS.escape(group)}"]`);
      const targets = [...root.querySelectorAll(`[data-skill-group="${CSS.escape(group)}"]`)];
      if (!source || targets.length === 0) {
        setLines([]);
        return;
      }
      const start = source.getBoundingClientRect();
      const x1 = start.right - rect.left;
      const y1 = start.top + start.height / 2 - rect.top;
      setLines(
        targets.map((node) => {
          const end = node.getBoundingClientRect();
          const x2 = end.left - rect.left;
          const y2 = end.top + end.height / 2 - rect.top;
          const bend = Math.max(28, (x2 - x1) * 0.45);
          return {
            key: node.dataset.skill,
            d: `M ${x1} ${y1} C ${x1 + bend} ${y1}, ${x2 - bend} ${y2}, ${x2} ${y2}`,
            hot: !tool || node.dataset.skill === tool
          };
        })
      );
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    window.addEventListener('resize', measure);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [group, tool]);

  const chooseGroup = (name) => {
    setGroup(name);
    setTool(null);
    publish(name, null);
  };

  const chooseTool = (item, category) => {
    const next = tool === item ? null : item;
    setGroup(category);
    setTool(next);
    publish(category, next);
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow={layer('skills').eyebrow}
          title="Skills."
          sub="Choose a group. The tools in that group light up."
        />

        <div className="skill-map" ref={mapRef}>
          <svg className="skill-map__lines" width={box.w} height={box.h} aria-hidden="true">
            {lines.map((line) => (
              <path key={line.key} d={line.d} className={`skill-map__line ${line.hot ? 'skill-map__line--hot' : ''}`} />
            ))}
          </svg>

          <div className="skill-map__rows" role="list">
            {GROUPS.map((item) => {
              const selected = group === item.category;
              const dimmed = group !== 'All' && !selected;
              return (
                <div key={item.category} className={`skill-row ${selected ? 'skill-row--on' : ''} ${dimmed ? 'skill-row--dim' : ''}`} role="listitem">
                  <button
                    type="button"
                    className="skill-row__name"
                    data-group-btn={item.category}
                    aria-pressed={selected}
                    onClick={() => chooseGroup(item.category)}
                  >
                    {item.category}
                  </button>
                  {item.category === 'All' ? (
                    <p className="skill-row__note">Every tool below, until you pick a group.</p>
                  ) : (
                    <div className="skill-row__tools">
                      {item.items.map((skill) => {
                        const lit = group === 'All' || (selected && (!tool || tool === skill));
                        return (
                          <button
                            type="button"
                            key={skill}
                            className={`tag skill-token ${lit ? 'tag--hot' : ''} ${tool === skill ? 'skill-token--locked' : ''}`}
                            data-skill-group={item.category}
                            data-skill={skill}
                            aria-pressed={tool === skill}
                            onClick={() => chooseTool(skill, item.category)}
                          >
                            {skill}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {group !== 'All' && (
          <div className="skill-link">
            <span className="skill-link__label">Used in</span>
            {matched.length === 0 && <span className="skill-link__empty">Not called out on a project card.</span>}
            {matched.map((system) => (
              <button key={system.id} type="button" className="skill-link__system" onClick={() => onOpenSystem(system.id)}>
                {system.name}
              </button>
            ))}
          </div>
        )}

        <CertEdu />
      </div>
    </section>
  );
}
