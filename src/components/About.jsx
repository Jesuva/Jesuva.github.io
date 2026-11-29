import { profile } from '../data/content';
import { layer } from '../data/layers';
import { useReveal } from '../hooks/useReveal';
import SectionHeading from './SectionHeading';

const FACTS = [
  { label: 'Experience', value: '5+ years' },
  { label: 'Current role', value: 'Senior Full Stack Engineer' },
  { label: 'Focus', value: 'Distributed systems · AI tooling' },
  { label: 'Location', value: profile.location },
  { label: 'Remote', value: 'Yes — fully remote track record' }
];

export default function About() {
  const [textRef, textVisible] = useReveal();
  const [factsRef, factsVisible] = useReveal();

  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow={layer('about').eyebrow}
          title="I make growing systems stop breaking."
          sub="Five years on notification platforms, frontend performance, and AI tools used in production."
        />

        <div className="about__grid">
          <p ref={textRef} data-visible={textVisible} className="reveal about__text">
            Most of my work sits at the intersection of reliability and speed — a notification
            pipeline at two million messages a day, or a Lighthouse score pulled back up after a
            platform outgrew its frontend. I care less about the label on the ticket and more about
            whether the system holds under real traffic.
          </p>

          <div ref={factsRef} data-visible={factsVisible} className="reveal about__facts" style={{ '--reveal-delay': '120ms' }}>
            {FACTS.map((f) => (
              <div className="about__fact" key={f.label}>
                <span className="about__fact-label">{f.label}</span>
                <span className="about__fact-value">{f.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
