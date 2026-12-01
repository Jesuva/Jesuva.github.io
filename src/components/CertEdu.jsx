import { useState } from 'react';
import { Award, GraduationCap } from 'lucide-react';
import { certifications, education, profile } from '../data/content';
import { layer } from '../data/layers';
import SectionHeading from './SectionHeading';
import Enter from './Enter';

function DiplomaPreview({ cert }) {
  return (
    <div className="cert-preview" aria-hidden="true">
      <div className="cert-preview__frame">
        <div className="cert-preview__corners">
          <span />
          <span />
          <span />
          <span />
        </div>
        <p className="cert-preview__kicker">Certificate of Completion</p>
        <h3 className="cert-preview__title">{cert.name}</h3>
        <p className="cert-preview__award">
          Awarded to <strong>{profile.name}</strong>
        </p>
        <p className="cert-preview__issuer">
          {cert.issuer}
          {cert.platform ? ` · ${cert.platform}` : ''}
        </p>
        <p className="cert-preview__focus">{cert.focus}</p>
        <div className="cert-preview__footer">
          <div>
            <span className="cert-preview__label">Issued</span>
            <strong>{cert.date}</strong>
          </div>
          <div className="cert-preview__seal">{cert.mark}</div>
          <div>
            <span className="cert-preview__label">Credential</span>
            <strong>{cert.credentialId}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

function CertificateCard({ cert, index, pinned, onToggle }) {
  return (
    <Enter
      as="article"
      enter="slide-left"
      delay={index * 80}
      className={`cert-card ${pinned ? 'cert-card--pinned' : ''}`}
    >
      <button
        type="button"
        className="cert-card__trigger"
        aria-expanded={pinned}
        aria-label={`${cert.shortName || cert.name}. Hover or tap to preview certificate.`}
        onClick={onToggle}
      >
        <span className="cert-card__mark" aria-hidden="true">
          {cert.mark}
        </span>
        <span className="cert-card__copy">
          <span className="cert-card__name">{cert.shortName || cert.name}</span>
          <span className="cert-card__meta">
            {cert.issuer}
            {cert.platform ? ` / ${cert.platform}` : ''}
            <span className="cert-card__dot">·</span>
            {cert.date}
          </span>
          <span className="cert-card__focus">{cert.focus}</span>
        </span>
        <span className="cert-card__action">
          <Award size={14} />
          <span>Preview</span>
        </span>
      </button>

      <DiplomaPreview cert={cert} />
    </Enter>
  );
}

export default function CertEdu() {
  const [pinnedId, setPinnedId] = useState(null);

  return (
    <section id="credentials" className="section">
      <div className="container">
        <SectionHeading
          eyebrow={layer('credentials').eyebrow}
          title="Proof of craft."
          sub="Compact cards in the stack. Hover to preview the full certificate."
        />

        <div className="credentials__grid">
          <div className="cert-list">
            {certifications.map((cert, index) => (
              <CertificateCard
                key={cert.id}
                cert={cert}
                index={index}
                pinned={pinnedId === cert.id}
                onToggle={() => setPinnedId((id) => (id === cert.id ? null : cert.id))}
              />
            ))}
          </div>

          <Enter as="aside" enter="wipe-y" delay={140} className="edu-card">
            <span className="edu-card__icon">
              <GraduationCap size={20} />
            </span>
            <span className="edu-card__eyebrow">Education</span>
            <h3 className="edu-card__degree">{education.degree}</h3>
            <p className="edu-card__school">{education.school}</p>
            <p className="edu-card__detail">{education.detail}</p>
          </Enter>
        </div>
      </div>
    </section>
  );
}
