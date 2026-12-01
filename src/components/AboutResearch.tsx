import React from 'react';
import {
  Bot,
  Brain,
  Compass,
  Cpu,
  Eye,
  GraduationCap,
  Building2,
  Award,
  IdCard,
} from 'lucide-react';
import { useLanguage } from '../useLanguage';
import { PROFILE, RESEARCH_AREAS, ResearchArea, t } from '../data/portfolioData';

const renderAreaIcon = (icon: ResearchArea['icon']) => {
  switch (icon) {
    case 'compass':
      return <Compass size={22} />;
    case 'graduation':
      return <GraduationCap size={22} />;
    case 'eye':
      return <Eye size={22} />;
    case 'cpu':
      return <Cpu size={22} />;
    case 'bot':
      return <Bot size={22} />;
    case 'brain':
      return <Brain size={22} />;
  }
};

const AboutResearch: React.FC = () => {
  const { language } = useLanguage();

  return (
    <section id="sobre" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            01 // {language === 'pt' ? 'Perfil & Pesquisa' : 'Profile & Research'}
          </span>
          <h2 className="section-title">
            {language === 'pt' ? 'Biografia & Linhas de Investigação' : 'Biography & Research Focus'}
          </h2>
          <p className="section-subtitle">
            {language === 'pt'
              ? 'Trajetória dedicada à robótica probabilística, ensino superior em computação e democratização tecnológica.'
              : 'An academic trajectory devoted to probabilistic robotics, computer science education, and accessible technology.'}
          </p>
        </div>

        <div className="about-grid">
          <div className="bio-column">
            {PROFILE.biography[language].map((paragraph, idx) => (
              <p key={idx} className="bio-paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <aside className="dossier-card" aria-label={language === 'pt' ? 'Ficha institucional' : 'Institutional profile'}>
            <h3 className="dossier-title">
              {language === 'pt' ? 'Ficha Acadêmica' : 'Academic Dossier'}
            </h3>
            <ul className="dossier-list">
              <li>
                <Building2 size={17} aria-hidden="true" />
                <div>
                  <span className="dossier-label">{language === 'pt' ? 'Lotação' : 'Affiliation'}</span>
                  <strong>{language === 'pt' ? 'DCC — UERN Campus Natal' : 'DCC — UERN Natal Campus'}</strong>
                </div>
              </li>
              <li>
                <Award size={17} aria-hidden="true" />
                <div>
                  <span className="dossier-label">{language === 'pt' ? 'Titulação Máxima' : 'Highest Degree'}</span>
                  <strong>
                    {language === 'pt' ? 'Doutor em Eng. Elétrica e de Computação (UFRN)' : 'Ph.D. in Electrical & Computer Eng. (UFRN)'}
                  </strong>
                </div>
              </li>
              <li>
                <Bot size={17} aria-hidden="true" />
                <div>
                  <span className="dossier-label">{language === 'pt' ? 'Laboratório' : 'Research Lab'}</span>
                  <strong>LAR — {language === 'pt' ? 'Fundador & Coordenador' : 'Founder & Coordinator'}</strong>
                </div>
              </li>
              <li>
                <IdCard size={17} aria-hidden="true" />
                <div>
                  <span className="dossier-label">ORCID / Lattes</span>
                  <strong className="mono-text">{PROFILE.orcid}</strong>
                </div>
              </li>
            </ul>
          </aside>
        </div>

        <div className="research-areas-header">
          <h3>{language === 'pt' ? 'Áreas de Atuação & Pesquisa' : 'Research Areas & Expertise'}</h3>
        </div>

        <div className="research-grid">
          {RESEARCH_AREAS.map((area) => (
            <article key={area.id} className="research-card">
              <div className="research-icon" aria-hidden="true">
                {renderAreaIcon(area.icon)}
              </div>
              <h4>{t(area.title, language)}</h4>
              <p>{t(area.summary, language)}</p>
              <div className="tag-list">
                {area.keywords.map((kw) => (
                  <span key={kw} className="tag-chip">
                    {kw}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutResearch;
