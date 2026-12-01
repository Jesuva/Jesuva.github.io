import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { skills, systemsForFocus } from '../data/content';
import { layer } from '../data/layers';
import SectionHeading from './SectionHeading';
import Enter from './Enter';

function pointOnPath(path, t) {
  if (!path) return { x: 0, y: 0 };
  const length = path.getTotalLength();
  if (!length) return { x: 0, y: 0 };
  const point = path.getPointAtLength(Math.max(0, Math.min(1, t)) * length);
  return { x: point.x, y: point.y };
}

function centerOf(node, rootRect) {
  const box = node.getBoundingClientRect();
  return {
    x: box.left + box.width / 2 - rootRect.left,
    y: box.top + box.height / 2 - rootRect.top
  };
}

function buildLines(root, group, tool) {
  const rect = root.getBoundingClientRect();
  const leftCol = root.querySelector('.xform__left');
  const rightCol = root.querySelector('.xform__right');
  const wire = root.querySelector('.xform__wire');

  if (!leftCol || !rightCol || rect.width < 820) {
    return { box: { w: rect.width, h: rect.height }, lines: [], hub: null };
  }

  const rightBox = rightCol.getBoundingClientRect();
  const wireBox = wire?.getBoundingClientRect();
  const hubX = wireBox
    ? wireBox.left + wireBox.width / 2 - rect.left
    : leftCol.getBoundingClientRect().right - rect.left + (rightBox.left - leftCol.getBoundingClientRect().right) / 2;
  const sinkX = rightBox.left - rect.left + 1;

  if (group === 'All') {
    const sources = [...root.querySelectorAll('[data-group-btn]')].filter(
      (node) => node.dataset.groupBtn !== 'All'
    );
    const starts = sources.map((node) => {
      const port = node.querySelector('.xform__layer-port') || node;
      return { node, ...centerOf(port, rect) };
    });

    if (starts.length === 0) {
      return { box: { w: rect.width, h: rect.height }, lines: [], hub: null };
    }

    const hubY = starts.reduce((sum, point) => sum + point.y, 0) / starts.length;
    const bendIn = Math.max(36, (hubX - Math.min(...starts.map((point) => point.x))) * 0.45);
    const bendOut = Math.max(40, (sinkX - hubX) * 0.5);

    const inbound = starts.map((point, index) => ({
      key: `in-${point.node.dataset.groupBtn}`,
      kind: 'bus',
      d: `M ${point.x} ${point.y} C ${point.x + bendIn} ${point.y}, ${hubX - bendIn} ${hubY}, ${hubX} ${hubY}`,
      hot: false,
      delay: index * 0.06
    }));

    // Fan from hub into the right panel at staggered heights so the trunk
    // reads like a residual stream decoding into the token vocabulary.
    const fans = 5;
    const top = rightBox.top - rect.top + 36;
    const bottom = rightBox.bottom - rect.top - 36;
    const outbound = Array.from({ length: fans }, (_, index) => {
      const t = fans === 1 ? 0.5 : index / (fans - 1);
      const y2 = top + (bottom - top) * t;
      return {
        key: `out-${index}`,
        kind: 'bus',
        d: `M ${hubX} ${hubY} C ${hubX + bendOut} ${hubY}, ${sinkX - bendOut} ${y2}, ${sinkX} ${y2}`,
        hot: false,
        delay: 0.2 + index * 0.05
      };
    });

    return {
      box: { w: rect.width, h: rect.height },
      lines: [...inbound, ...outbound],
      hub: { x: hubX, y: hubY }
    };
  }

  const source = root.querySelector(`[data-group-btn="${CSS.escape(group)}"]`);
  const targets = [...root.querySelectorAll('[data-skill-chip]')];
  if (!source || targets.length === 0) {
    return { box: { w: rect.width, h: rect.height }, lines: [], hub: null };
  }

  const port = source.querySelector('.xform__layer-port') || source;
  const start = centerOf(port, rect);
  const bend = Math.max(48, (sinkX - start.x) * 0.42);

  return {
    box: { w: rect.width, h: rect.height },
    lines: targets.map((node, index) => {
      const endBox = node.getBoundingClientRect();
      const x2 = endBox.left - rect.left;
      const y2 = endBox.top + endBox.height / 2 - rect.top;
      const hot = !tool || node.dataset.skillChip === tool;
      return {
        key: node.dataset.skillChip,
        kind: 'attn',
        d: `M ${start.x} ${start.y} C ${start.x + bend} ${start.y}, ${x2 - bend} ${y2}, ${x2} ${y2}`,
        hot,
        delay: index * 0.05
      };
    }),
    hub: null
  };
}

export default function Skills({ onFocus, onOpenSystem }) {
  const stageRef = useRef(null);
  const pathRefs = useRef(new Map());
  const uid = useId().replace(/:/g, '');
  const [group, setGroup] = useState('All');
  const [tool, setTool] = useState(null);
  const [lines, setLines] = useState([]);
  const [hub, setHub] = useState(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const [pulse, setPulse] = useState(0);
  const [narrow, setNarrow] = useState(false);

  const activeItems =
    group === 'All' ? null : skills.find((item) => item.category === group)?.items ?? null;
  const matched = systemsForFocus(tool ? [tool] : activeItems);
  const rightItems =
    group === 'All'
      ? skills.flatMap((item) => item.items.map((skill) => ({ skill, category: item.category })))
      : (activeItems ?? []).map((skill) => ({ skill, category: group }));

  const publish = (nextGroup, nextTool) => {
    if (nextTool) onFocus([nextTool]);
    else if (nextGroup === 'All') onFocus(null);
    else onFocus(skills.find((item) => item.category === nextGroup)?.items ?? null);
  };

  useEffect(() => {
    publish(group, tool);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 820px)');
    const sync = () => setNarrow(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useLayoutEffect(() => {
    const root = stageRef.current;
    if (!root) return undefined;

    let frame = 0;
    const measure = () => {
      const next = buildLines(root, group, tool);
      setBox(next.box);
      setLines(next.lines);
      setHub(next.hub);
      setNarrow(next.box.w > 0 && next.box.w < 820);
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        measure();
        frame = requestAnimationFrame(measure);
      });
    };

    measure();
    schedule();

    // Enter zoom / font load can shift ports after first paint — remasure.
    const timers = [80, 220, 480, 900, 1400].map((ms) => window.setTimeout(schedule, ms));
    const observer = new ResizeObserver(schedule);
    observer.observe(root);
    if (root.parentElement) observer.observe(root.parentElement);

    const enterEl = root.closest('[data-enter]');
    const mutation = enterEl
      ? new MutationObserver(schedule)
      : null;
    if (enterEl) mutation.observe(enterEl, { attributes: true, attributeFilter: ['data-visible', 'class', 'style'] });

    window.addEventListener('resize', schedule);
    document.fonts?.ready?.then?.(schedule);

    return () => {
      cancelAnimationFrame(frame);
      timers.forEach((id) => window.clearTimeout(id));
      observer.disconnect();
      mutation?.disconnect();
      window.removeEventListener('resize', schedule);
    };
  }, [group, tool, rightItems.length]);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let frame = 0;
    let start = performance.now();
    const tick = (now) => {
      setPulse((now - start) / 1000);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, []);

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

  const particles = narrow
    ? []
    : lines.flatMap((line, index) => {
        if (line.kind === 'bus') {
          const path = pathRefs.current.get(line.key);
          if (!path) return [];
          const t = (pulse * 0.22 + index * 0.11) % 1;
          const point = pointOnPath(path, t);
          return [{ key: `${line.key}-p`, x: point.x, y: point.y, hot: false }];
        }
        if (tool && !line.hot) return [];
        const path = pathRefs.current.get(line.key);
        if (!path) return [];
        return [0, 0.34, 0.68].map((offset, particleIndex) => {
          const t = (pulse * (0.38 + (index % 3) * 0.07) + offset) % 1;
          const point = pointOnPath(path, t);
          return {
            key: `${line.key}-p${particleIndex}`,
            x: point.x,
            y: point.y,
            hot: line.hot
          };
        });
      });

  return (
    <section id="skills" className="section">
      <div className="container">
        <SectionHeading
          eyebrow={layer('skills').eyebrow}
          title="Skills."
          sub="Pick a layer on the left. Watch the wiring light up the tools it feeds."
        />

        <Enter enter="zoom" className="xform">
          <div className="xform__chrome" aria-hidden="true">
            <span>input</span>
            <span>attention</span>
            <span>tokens</span>
          </div>

          <div className="xform__stage" ref={stageRef}>
            <svg className="xform__svg" width={box.w || '100%'} height={box.h || '100%'} aria-hidden="true">
              <defs>
                <linearGradient id={`${uid}-hot`} x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(94,234,212,0.2)" />
                  <stop offset="55%" stopColor="rgba(94,234,212,1)" />
                  <stop offset="100%" stopColor="rgba(124, 156, 255,0.95)" />
                </linearGradient>
                <filter id={`${uid}-glow`}>
                  <feGaussianBlur stdDeviation="2.6" result="coloredBlur" />
                  <feMerge>
                    <feMergeNode in="coloredBlur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              {lines.map((line) => (
                <path
                  key={line.key}
                  ref={(node) => {
                    if (node) pathRefs.current.set(line.key, node);
                    else pathRefs.current.delete(line.key);
                  }}
                  d={line.d}
                  className={`xform__line xform__line--${line.kind} ${line.hot ? 'xform__line--hot' : 'xform__line--soft'}`}
                  style={{ animationDelay: `${line.delay}s` }}
                  stroke={line.hot ? `url(#${uid}-hot)` : undefined}
                  filter={line.hot ? `url(#${uid}-glow)` : undefined}
                />
              ))}
              {hub && !narrow && (
                <g className="xform__hub">
                  <circle className="xform__hub-ring" cx={hub.x} cy={hub.y} r="10" />
                  <circle className="xform__hub-core" cx={hub.x} cy={hub.y} r="4" />
                </g>
              )}
              {particles.map((particle) => (
                <circle
                  key={particle.key}
                  className={`xform__particle ${particle.hot ? 'xform__particle--hot' : ''}`}
                  cx={particle.x}
                  cy={particle.y}
                  r={particle.hot ? 3.4 : 2.3}
                />
              ))}
            </svg>

            <div className="xform__left">
              <button
                type="button"
                className={`xform__all ${group === 'All' ? 'xform__all--on' : ''}`}
                data-group-btn="All"
                aria-pressed={group === 'All'}
                onClick={() => chooseGroup('All')}
              >
                <span className="xform__all-kicker">residual stream</span>
                <span className="xform__all-title">All layers</span>
                <span className="xform__all-note">Idle bus — every tool stays available</span>
              </button>

              <div className="xform__layers">
                {skills.map((item, index) => {
                  const selected = group === item.category;
                  const dimmed = group !== 'All' && !selected;
                  return (
                    <button
                      type="button"
                      key={item.category}
                      className={`xform__layer ${selected ? 'xform__layer--on' : ''} ${dimmed ? 'xform__layer--dim' : ''}`}
                      data-group-btn={item.category}
                      aria-pressed={selected}
                      onClick={() => chooseGroup(item.category)}
                    >
                      <span className="xform__layer-index">L{index + 1}</span>
                      <span className="xform__layer-body">
                        <span className="xform__layer-name">{item.category}</span>
                        <span className="xform__layer-count">{item.items.length} tools</span>
                      </span>
                      <span className="xform__layer-port" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="xform__wire" aria-hidden="true">
              <div className="xform__rail" />
            </div>

            <div className="xform__right">
              <div className="xform__right-head">
                <span className="xform__right-kicker">
                  {group === 'All' ? 'token vocabulary' : `${group} · live`}
                </span>
                <strong>{tool || (group === 'All' ? 'All tools' : `${rightItems.length} connected`)}</strong>
              </div>
              <div className="xform__tokens">
                {rightItems.map(({ skill, category }) => {
                  const lit = group === 'All' || !tool || tool === skill;
                  const locked = tool === skill;
                  return (
                    <button
                      type="button"
                      key={`${category}-${skill}`}
                      className={`xform__token ${lit ? 'xform__token--lit' : ''} ${locked ? 'xform__token--locked' : ''}`}
                      data-skill-chip={skill}
                      aria-pressed={locked}
                      onClick={() => chooseTool(skill, category)}
                    >
                      {skill}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="xform__out">
            <div className="xform__out-label">
              <span className="xform__out-kicker">decode</span>
              <strong>Used in</strong>
            </div>
            <div className="xform__out-list">
              {matched.length === 0 && (
                <span className="xform__out-empty">
                  {group === 'All'
                    ? 'Select a layer to see matching projects.'
                    : 'Not called out on a project card.'}
                </span>
              )}
              {matched.map((system) => (
                <button
                  key={system.id}
                  type="button"
                  className="xform__out-chip"
                  onClick={() => onOpenSystem(system.id)}
                >
                  {system.name}
                </button>
              ))}
            </div>
          </div>
        </Enter>
      </div>
    </section>
  );
}
