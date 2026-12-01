import React from 'react';
import { Award, BookOpen, FlaskConical, GraduationCap, Users } from 'lucide-react';
import { useLanguage } from '../useLanguage';
import { EDUCATION_TIMELINE, TEACHING_TRACKS, TeachingTrack, t } from '../data/portfolioData';

const renderTeachingIcon = (icon: TeachingTrack['icon']) => {
  switch (icon) {
    case 'book':
      return <BookOpen size={20} />;
    case 'users':
      return <Users size={20} />;
    case 'flask':
      return <FlaskConical size={20} />;
    case 'award':
      return <Award size={20} />;
  }
};

const AcademicTimeline: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section id="trajetoria" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            05 // {language === 'pt' ? 'Trajetória & Docência' : 'Background & Teaching'}
          </span>
          <h2 className="section-title">
            {language === 'pt'
              ? 'Formação Acadêmica, Ensino & Orientações'
              : 'Academic Background, Teaching & Advising'}
          </h2>
          <p className="section-subtitle">
            {language === 'pt'
              ? 'Formação integral em Engenharia Elétrica e de Computação pela UFRN e atuação docente dedicada à formação de cientistas da computação na UERN.'
              : 'Comprehensive training in Electrical and Computer Engineering at UFRN paired with dedicated undergraduate teaching and research mentoring at UERN.'}
          </p>
        </div>

        <div className="teaching-grid">
          {TEACHING_TRACKS.map((track) => (
            <article key={track.id} className="teaching-card">
              <div className="teaching-icon" aria-hidden="true">
                {renderTeachingIcon(track.icon)}
              </div>
              <h3>{t(track.title, language)}</h3>
              <p>{t(track.description, language)}</p>
              <ul className="teaching-list">
                {track.items.map((item) => (
                  <li key={item.en}>{t(item, language)}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="timeline-block">
          <div className="timeline-header">
            <GraduationCap size={22} aria-hidden="true" />
            <h3>
              {language === 'pt' ? 'Formação Acadêmica / Titulação' : 'Education & Degrees'}
            </h3>
          </div>

          <div className="timeline-list">
            {EDUCATION_TIMELINE.map((item) => (
              <article key={item.id} className="timeline-item">
                <div className="timeline-marker" aria-hidden="true" />
                <div className="timeline-period">{item.period}</div>
                <div className="timeline-card">
                  <h4>{t(item.degree, language)}</h4>
                  <p className="timeline-institution">{t(item.institution, language)}</p>

                  {item.thesis && (
                    <p className="timeline-detail">
                      <strong>{language === 'pt' ? 'Trabalho:' : 'Thesis:'}</strong>{' '}
                      {t(item.thesis, language)}
                    </p>
                  )}

                  {item.advisor && (
                    <p className="timeline-detail">
                      <strong>{language === 'pt' ? 'Orientador:' : 'Advisor:'}</strong> {item.advisor}
                    </p>
                  )}

                  {item.scholarship && (
                    <p className="timeline-detail">
                      <strong>{language === 'pt' ? 'Fomento:' : 'Fellowship:'}</strong>{' '}
                      {t(item.scholarship, language)}
                    </p>
                  )}

                  {item.keywords && (
                    <p className="timeline-keywords">{t(item.keywords, language)}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AcademicTimeline;
