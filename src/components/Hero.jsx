import { useEffect, useState } from 'react';
import { Linkedin, PenLine, Mail } from 'lucide-react';
import { profile } from '../data/content';
import { useCountUp } from '../hooks/useCountUp';
import { useMagnetic } from '../hooks/useMagnetic';
import { useReveal } from '../hooks/useReveal';

function useTypewriter(words, { typeSpeed = 55, deleteSpeed = 30, pause = 1600 } = {}) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setText(words[0]);
      return undefined;
    }

    const current = words[index % words.length];
    let timeout;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), typeSpeed);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), deleteSpeed);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

const PROOFS = [
  {
    id: 'messages',
    label: 'messages / day',
    hint: 'notifications backbone',
    systemId: 'notifications',
    kind: 'million'
  },
  {
    id: 'uptime',
    label: 'uptime held',
    hint: 'production path',
    systemId: 'notifications',
    kind: 'uptime'
  },
  {
    id: 'lighthouse',
    label: 'Lighthouse lift',
    hint: '26 → 72',
    systemId: 'perf-overhaul',
    kind: 'lighthouse'
  }
];

function ProofCell({ proof, onOpen, start }) {
  const magnetic = useMagnetic(0.18);
  const millions = useCountUp(2, { duration: 1100, start });
  const lighthouse = useCountUp(72, { duration: 1400, start });

  let value = '99.9%';
  if (proof.kind === 'million') value = `${millions}M+`;
  if (proof.kind === 'lighthouse') value = `${lighthouse}`;

  return (
    <button
      ref={magnetic}
      type="button"
      className="hero-proof__cell"
      onClick={() => onOpen(proof.systemId)}
    >
      <span className="hero-proof__value">
        {proof.kind === 'lighthouse' ? (
          <>
            <span className="hero-proof__was">26</span>
            <span className="hero-proof__arrow" aria-hidden="true">
              →
            </span>
            {value}
          </>
        ) : (
          value
        )}
      </span>
      <span className="hero-proof__label">{proof.label}</span>
      <span className="hero-proof__hint">{proof.hint}</span>
    </button>
  );
}

function MagneticBtn({ className, children, ...props }) {
  const ref = useMagnetic(0.22);
  const Tag = props.href ? 'a' : 'button';
  return (
    <Tag ref={ref} className={`magnetic ${className || ''}`} {...props}>
      {children}
    </Tag>
  );
}

function ProofStrip({ onOpen }) {
  const [ref, visible] = useReveal();

  return (
    <div ref={ref} className="hero-proof" data-enter="curtain" data-visible={visible ? 'true' : 'false'}>
      <div className="hero-proof__kicker">
        <span className="hero-proof__live" aria-hidden="true" />
        live proof
      </div>
      <div className="hero-proof__grid">
        {PROOFS.map((proof) => (
          <ProofCell key={proof.id} proof={proof} onOpen={onOpen} start={visible} />
        ))}
      </div>
    </div>
  );
}

export default function Hero({ onOpenSystem, onOpenSystemById }) {
  const typed = useTypewriter(profile.taglineWords);

  return (
    <section id="top" className="hero">
      <div className="container">
        <div className="hero__grid">
          <span className="hero__kicker hero-arrive" style={{ '--hero-delay': '0ms' }}>
            <span aria-hidden="true">$</span> whoami — open to new challenges
          </span>

          <h1 className="hero__name hero__name--words hero-arrive" style={{ '--hero-delay': '80ms' }}>
            {profile.name.split(/\s+/).map((word, index) => (
              <span className="word-mask" key={`${word}-${index}`} style={{ '--i': index }}>
                <span className="word-mask__inner">{word}</span>
                {index < profile.name.split(/\s+/).length - 1 ? '\u00A0' : null}
              </span>
            ))}
          </h1>

          <div className="hero__role-row hero-arrive" style={{ '--hero-delay': '160ms' }}>
            <span className="hero__role-label">{profile.role}</span>
            <span className="hero__craft">
              <span className="hero__craft-kicker">building</span>
              <span className="hero__typed">{typed}</span>
              <span className="hero__cursor" aria-hidden="true" />
            </span>
          </div>

          <p className="hero__summary hero-arrive" style={{ '--hero-delay': '240ms' }}>
            {profile.summary}
          </p>

          <div className="hero__actions hero-arrive" style={{ '--hero-delay': '320ms' }}>
            <MagneticBtn className="btn btn--primary" href="/Jesuva_Arockiadoss_Resume.pdf" download>
              Download résumé
            </MagneticBtn>
            <MagneticBtn type="button" className="btn btn--ghost" onClick={onOpenSystem}>
              View the system
            </MagneticBtn>
          </div>

          <div className="hero-arrive" style={{ '--hero-delay': '400ms' }}>
            <ProofStrip onOpen={onOpenSystemById || onOpenSystem} />
          </div>

          <div className="hero__social hero-arrive" style={{ '--hero-delay': '480ms' }}>
            <a className="hero__social-link" href={`mailto:${profile.email}`}>
              <Mail size={14} /> {profile.email}
            </a>
            <a className="hero__social-link" href={profile.linkedin} target="_blank" rel="noreferrer">
              <Linkedin size={14} /> LinkedIn
            </a>
            <a className="hero__social-link" href={profile.medium} target="_blank" rel="noreferrer">
              <PenLine size={14} /> Medium
            </a>
          </div>
        </div>
      </div>

      <div className="scroll-cue">
        <span>scroll</span>
        <span className="scroll-cue__line" />
      </div>
    </section>
  );
}
