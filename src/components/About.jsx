import { profile } from '../data/content';
import { layer } from '../data/layers';
import SectionHeading from './SectionHeading';
import Enter from './Enter';

const FACTS = [
  { label: 'Experience', value: '5+ years', target: 'experience' },
  { label: 'Current role', value: 'Senior Full Stack Engineer', target: 'experience' },
  { label: 'Focus', value: 'Distributed systems · AI tooling', target: 'skills' },
  { label: 'Location', value: profile.location, target: 'contact' },
  { label: 'Remote', value: 'Yes — fully remote track record', target: 'contact' }
];

export default function About() {
  const jump = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about__head">
          <SectionHeading
            eyebrow={layer('about').eyebrow}
            title="I make growing systems stop breaking."
            sub="Five years on notification platforms, frontend performance, and AI tools used in production."
          />
          <Enter enter="fan" delay={220} className="about__bus" aria-label="Jump destinations">
            <span className="about__bus-kicker">signal map</span>
            {FACTS.filter((fact, index, list) => list.findIndex((item) => item.target === fact.target) === index).map(
              (fact, index, list) => (
                <button
                  type="button"
                  key={fact.target}
                  className="about__bus-node"
                  onClick={() => jump(fact.target)}
                >
                  <span className="about__bus-dot" />
                  <span>{fact.target}</span>
                  {index < list.length - 1 && <span className="about__bus-link" aria-hidden="true" />}
                </button>
              )
            )}
          </Enter>
        </div>

        <Enter enter="wipe-y" delay={80} className="about__panel">
          <p className="about__text">
            Most of my work sits at the intersection of reliability and speed — a notification
            pipeline at two million messages a day, or a Lighthouse score pulled back up after a
            platform outgrew its frontend. I care less about the label on the ticket and more about
            whether the system holds under real traffic.
          </p>

          <div className="about__facts">
            {FACTS.map((fact, index) => (
              <Enter
                as="button"
                type="button"
                enter="slide-left"
                delay={140 + index * 75}
                className="about__fact"
                key={fact.label}
                onClick={() => jump(fact.target)}
              >
                <span className="about__fact-label">{fact.label}</span>
                <span className="about__fact-value">{fact.value}</span>
                <span className="about__fact-go">Open {fact.target}</span>
              </Enter>
            ))}
          </div>
        </Enter>
      </div>
    </section>
  );
}
