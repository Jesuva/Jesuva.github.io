import { useEffect, useRef, useState } from 'react';
import { experience } from '../data/content';
import { layer } from '../data/layers';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';
import Enter from './Enter';

function TimelineItem({ job, index, active }) {
  const [ref, visible] = useReveal();

  return (
    <article
      ref={ref}
      id={`role-${job.id}`}
      data-role-id={job.id}
      data-enter="slide-left"
      data-visible={visible ? 'true' : 'false'}
      className={`timeline__item ${active ? 'timeline__item--active' : ''}`}
      style={{ '--enter-delay': `${index * 90}ms` }}
    >
      <span className="timeline__dot" />
      <div className="timeline__meta">
        <span className="timeline__period">{job.period}</span>
        {job.current && <span className="timeline__current">current</span>}
      </div>
      <h3 className="timeline__role">{job.role}</h3>
      <p className="timeline__company">
        <strong>{job.company}</strong> · {job.location}
      </p>
      <p className="timeline__summary">{job.summary}</p>
      <div className="timeline__bullets">
        {job.bullets.map((bullet) => (
          <p className="timeline__bullet" key={bullet.slice(0, 32)}>
            {bullet}
          </p>
        ))}
      </div>
      <div className="timeline__tags">
        {job.tech.map((tech) => (
          <span className="tag" key={tech}>
            {tech}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Experience() {
  const lineWrapRef = useRef(null);
  const [fill, setFill] = useState(0);
  const [activeId, setActiveId] = useState(experience[0]?.id);
  const rafRef = useRef(null);

  useEffect(() => {
    const measure = () => {
      const node = lineWrapRef.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const total = rect.height;
      const traveled = Math.min(Math.max(window.innerHeight * 0.62 - rect.top, 0), total);
      setFill(total > 0 ? traveled / total : 0);
    };

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        measure();
        rafRef.current = null;
      });
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    const items = [...document.querySelectorAll('#experience [data-role-id]')];
    if (items.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.dataset?.roleId) {
          setActiveId(visible[0].target.dataset.roleId);
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: [0.15, 0.4, 0.7] }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const active = experience.find((job) => job.id === activeId) || experience[0];

  return (
    <section id="experience" className="section">
      <div className="container">
        <SectionHeading
          eyebrow={layer('experience').eyebrow}
          title="Where the last five years went."
          sub="Roles in order, newest first. Company names withheld."
        />

        <div className="experience__layout">
          <div className="timeline" ref={lineWrapRef}>
            <div className="timeline__line" aria-hidden="true">
              <div className="timeline__line-fill" style={{ '--fill': fill }} />
            </div>
            {experience.map((job, index) => (
              <TimelineItem job={job} index={index} key={job.id} active={job.id === activeId} />
            ))}
          </div>

          <Enter as="aside" enter="slide-right" delay={160} className="role-signal" aria-live="polite">
            <div className="role-signal__kicker">in view</div>
            <div className="role-signal__period">{active.period}</div>
            <h3 className="role-signal__role">{active.role}</h3>
            <p className="role-signal__company">
              {active.company}
              {active.current ? ' · current' : ''}
            </p>
            <div className="role-signal__tags">
              {active.tech.map((tech) => (
                <span className="tag tag--hot" key={tech}>
                  {tech}
                </span>
              ))}
            </div>
            <button
              type="button"
              className="role-signal__jump"
              onClick={() =>
                document.getElementById(`role-${active.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            >
              Jump to role details
            </button>
          </Enter>
        </div>
      </div>
    </section>
  );
}
