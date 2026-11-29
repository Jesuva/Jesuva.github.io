import { useState } from 'react';
import { skills } from '../data/content';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';
import CertEdu from './CertEdu';

function SkillGroup({ group, index, active, dimmed }) {
  const [ref, visible] = useReveal();

  return (
    <div
      ref={ref}
      data-visible={visible}
      className={`skills__group reveal ${dimmed ? 'skills__group--dim' : ''} ${active ? 'skills__group--active' : ''}`}
      style={{ '--reveal-delay': `${(index % 4) * 70}ms` }}
    >
      <div className="skills__group-title">{group.category}</div>
      <div className="skills__tags">
        {group.items.map((item) => (
          <span className={`tag ${active ? 'tag--hot' : ''}`} key={item}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Skills({ onFocus }) {
  const [filter, setFilter] = useState('All');

  const choose = (category) => {
    setFilter(category);
    if (category === 'All') onFocus(null);
    else onFocus(skills.find((group) => group.category === category)?.items ?? null);
  };

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="05 · stack"
          title="The toolbox, organized like a service manifest."
          sub="Filter a layer and the matching marks light up here and on the systems above."
        />

        <div className="skill-filter" role="toolbar" aria-label="Filter skills">
          <button
            type="button"
            className={`skill-filter__btn ${filter === 'All' ? 'skill-filter__btn--on' : ''}`}
            aria-pressed={filter === 'All'}
            onClick={() => choose('All')}
          >
            All
          </button>
          {skills.map((group) => (
            <button
              type="button"
              key={group.category}
              className={`skill-filter__btn ${filter === group.category ? 'skill-filter__btn--on' : ''}`}
              aria-pressed={filter === group.category}
              onClick={() => choose(group.category)}
            >
              {group.category}
            </button>
          ))}
        </div>

        <div className="stack-layout">
          <div className="skills__grid">
            {skills.map((group, index) => (
              <SkillGroup
                group={group}
                index={index}
                key={group.category}
                active={filter === group.category}
                dimmed={filter !== 'All' && filter !== group.category}
              />
            ))}
          </div>
          <CertEdu />
        </div>
      </div>
    </section>
  );
}
