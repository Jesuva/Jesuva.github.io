import { useEffect, useMemo, useRef, useState } from 'react';
import { layers } from '../data/layers';
import { profile } from '../data/content';

export default function Nav() {
  const [active, setActive] = useState(null);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [highlight, setHighlight] = useState(0);
  const [progress, setProgress] = useState(0);
  const inputRef = useRef(null);
  const wrapRef = useRef(null);
  const promptRef = useRef(null);

  const commands = useMemo(
    () => [
      ...layers.map((item) => ({ ...item, type: 'section' })),
      { id: 'credentials', label: 'Certifications', short: 'certifications', hint: 'certs and school', type: 'section' },
      { id: 'resume', label: 'resume.pdf', short: 'resume', hint: 'download résumé', type: 'action' },
      { id: 'mail', label: 'mail', short: 'mail', hint: profile.email, type: 'action' },
      { id: 'linkedin', label: 'linkedin', short: 'linkedin', hint: 'connect', type: 'action' }
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (command) =>
        command.label.toLowerCase().includes(q) ||
        command.short.toLowerCase().includes(q) ||
        command.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: 0 }
    );
    layers.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    const onKey = (event) => {
      const tag = document.activeElement?.tagName;
      const typingElsewhere =
        (tag === 'INPUT' || tag === 'TEXTAREA') && document.activeElement !== inputRef.current;
      if (typingElsewhere) return;

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      } else if (event.key === '/' && !open) {
        event.preventDefault();
        setOpen(true);
      } else if (event.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    setQuery('');
    setHighlight(0);
    const raf = requestAnimationFrame(() => inputRef.current?.focus());
    return () => cancelAnimationFrame(raf);
  }, [open]);

  useEffect(() => {
    setHighlight(0);
  }, [query]);

  useEffect(() => {
    if (!open) return undefined;
    const onClick = (event) => {
      const inPalette = wrapRef.current?.contains(event.target);
      const onPrompt = promptRef.current?.contains(event.target);
      if (!inPalette && !onPrompt) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setOpen(false);
  };

  const runCommand = (command) => {
    if (!command) return;
    if (command.type === 'section') go(command.id);
    else if (command.id === 'mail') window.location.href = `mailto:${profile.email}`;
    else if (command.id === 'linkedin') window.open(profile.linkedin, '_blank', 'noopener');
    else if (command.id === 'resume') window.location.href = '/Jesuva_Arockiadoss_Resume.pdf';
    setOpen(false);
  };

  const onInputKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setHighlight((value) => Math.min(value + 1, Math.max(filtered.length - 1, 0)));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setHighlight((value) => Math.max(value - 1, 0));
    } else if (event.key === 'Enter') {
      event.preventDefault();
      runCommand(filtered[highlight]);
    } else if (event.key === 'Escape') {
      setOpen(false);
    }
  };

  const onRailKey = (event) => {
    if (!['ArrowDown', 'ArrowUp', 'ArrowRight', 'ArrowLeft'].includes(event.key)) return;
    const buttons = [...event.currentTarget.querySelectorAll('.stack-layer')];
    const index = buttons.indexOf(document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    const forward = event.key === 'ArrowDown' || event.key === 'ArrowRight';
    buttons[index + (forward ? 1 : -1)]?.focus();
  };

  return (
    <>
      <nav className="model-stack" aria-label="Sections" onKeyDown={onRailKey}>
        <div className="model-stack__layers">
          <div className="model-stack__rail" aria-hidden="true">
            <span className="model-stack__token" style={{ '--p': progress }} />
          </div>
          {layers.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`stack-layer ${active === item.id ? 'stack-layer--active' : ''}`}
              aria-current={active === item.id ? 'true' : undefined}
              onClick={() => go(item.id)}
            >
              <span className="stack-layer__name">{item.label}</span>
              <span className="stack-layer__hint">{item.hint}</span>
            </button>
          ))}
        </div>
        <button
          ref={promptRef}
          type="button"
          className="stack-layer stack-layer--prompt"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="term-menu"
        >
          <span className="stack-layer__name">⌘K</span>
          <span className="stack-layer__full">prompt</span>
        </button>
      </nav>

      {open && (
        <div className="term-nav-wrap" ref={wrapRef}>
          <div className="term-nav term-nav--open">
            <span className="term-nav__prompt">
              <span className="term-nav__sep">go</span>
              <span className="term-nav__path">~/</span>
              <input
                ref={inputRef}
                className="term-nav__input"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={onInputKeyDown}
                spellCheck={false}
                autoComplete="off"
                placeholder="section, résumé, mail..."
                aria-label="Jump to a section"
                role="combobox"
                aria-expanded
                aria-controls="term-menu"
                aria-autocomplete="list"
              />
            </span>
          </div>
          <div className="term-menu" id="term-menu" role="listbox">
            {filtered.length === 0 && <div className="term-menu__empty">No match. Try work or résumé.</div>}
            {filtered.map((command, index) => (
              <button
                key={command.id}
                type="button"
                role="option"
                aria-selected={index === highlight}
                className={`term-menu__item ${index === highlight ? 'term-menu__item--active' : ''}`}
                onMouseEnter={() => setHighlight(index)}
                onClick={() => runCommand(command)}
              >
                <span className="term-menu__cmd">
                  {command.type === 'section' ? 'go' : 'open'} ./{command.short}
                </span>
                <span className="term-menu__hint">{command.hint}</span>
                {command.id === active && <span className="term-menu__tag">here</span>}
              </button>
            ))}
            <div className="term-menu__footer">
              <span>
                <kbd>&uarr;</kbd>
                <kbd>&darr;</kbd> navigate
              </span>
              <span>
                <kbd>&crarr;</kbd> select
              </span>
              <span>
                <kbd>esc</kbd> close
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
