import { ArrowUpRight, FileDown, Linkedin, Mail, PenLine } from 'lucide-react';
import { profile } from '../data/content';
import { layer } from '../data/layers';
import { useMagnetic } from '../hooks/useMagnetic';
import Enter from './Enter';

function ChannelTile({ channel }) {
  const ref = useMagnetic(0.14);
  const Icon = channel.icon;
  return (
    <a
      ref={ref}
      className="contact__tile magnetic"
      href={channel.href}
      target={channel.external ? '_blank' : undefined}
      rel={channel.external ? 'noreferrer' : undefined}
    >
      <span className="contact__tile-cmd">{channel.cmd}</span>
      <span className="contact__tile-row">
        <Icon size={18} />
        <span>
          <strong>{channel.label}</strong>
          <small>{channel.hint}</small>
        </span>
      </span>
      <span className="contact__tile-value">
        {channel.value} <ArrowUpRight size={14} />
      </span>
    </a>
  );
}

const CHANNELS = [
  {
    id: 'mail',
    label: 'Email',
    hint: 'Direct line',
    value: profile.email,
    href: `mailto:${profile.email}`,
    icon: Mail,
    cmd: 'open ./mail'
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    hint: 'Work history',
    value: 'linkedin.com/in/jesuva',
    href: profile.linkedin,
    icon: Linkedin,
    cmd: 'open ./linkedin',
    external: true
  },
  {
    id: 'medium',
    label: 'Medium',
    hint: 'Writing',
    value: 'medium.com/@jesuva',
    href: profile.medium,
    icon: PenLine,
    cmd: 'open ./medium',
    external: true
  }
];

export default function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="container">
        <div className="contact__layout">
          <Enter enter="slide-left" className="contact__intro">
            <div className="eyebrow eyebrow--enter">{layer('contact').eyebrow}</div>
            <h2 className="contact__heading">
              Have a system that's <span>outgrowing itself?</span>
            </h2>
            <p className="contact__sub">
              I'm open to conversations about senior full-stack and backend roles — especially where
              reliability and scale are the interesting part of the problem.
            </p>
            <a className="btn btn--primary contact__resume" href="/Jesuva_Arockiadoss_Resume.pdf" download>
              <FileDown size={15} /> Download résumé
            </a>
          </Enter>

          <div className="contact__board">
            <Enter enter="fan" className="contact__board-kicker">
              channels
            </Enter>
            {CHANNELS.map((channel, index) => (
              <Enter key={channel.id} enter="wipe-x" delay={120 + index * 90}>
                <ChannelTile channel={channel} />
              </Enter>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
