import { Award, GraduationCap } from 'lucide-react';
import { certifications, education } from '../data/content';
import { useReveal } from '../hooks/useReveal';

function CertCard({ cert, index }) {
  const [ref, visible] = useReveal();
  return (
    <div
      ref={ref}
      data-visible={visible}
      className="cert-card reveal"
      style={{ '--reveal-delay': `${index * 80}ms` }}
    >
      <span className="cert-card__icon">
        <Award size={18} />
      </span>
      <div>
        <div className="cert-card__name">{cert.name}</div>
        <div className="cert-card__meta">
          {cert.issuer} · {cert.date}
        </div>
      </div>
    </div>
  );
}

export default function CertEdu() {
  const [eduRef, eduVisible] = useReveal();

  return (
    <div id="credentials" className="credentials">
      <div className="eyebrow">05 · credentials</div>
      <h3 className="credentials__title">Certifications & education.</h3>
      <div className="cert-list">
        {certifications.map((cert, index) => (
          <CertCard cert={cert} index={index} key={cert.name} />
        ))}
      </div>
      <div ref={eduRef} data-visible={eduVisible} className="reveal edu-card">
        <span className="edu-card__icon">
          <GraduationCap size={20} />
        </span>
        <div className="edu-card__degree">{education.degree}</div>
        <div className="edu-card__school">{education.school}</div>
        <div className="edu-card__detail">{education.detail}</div>
      </div>
    </div>
  );
}
