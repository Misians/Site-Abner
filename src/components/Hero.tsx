import React from 'react';
import {
  ArrowRight,
  BookOpen,
  ExternalLink,
  FlaskConical,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../useLanguage';
import { ACADEMIC_LINKS, HIGHLIGHT_METRICS, PROFILE, t } from '../data/portfolioData';
import profPortrait from '../assets/optimized/prof-abner-desk.webp';
import uernLogo from '../uern.png';

const Hero: React.FC = () => {
  const { language } = useLanguage();

  const quickProfiles = ACADEMIC_LINKS.filter((l) => l.id !== 'uern');

  return (
    <section id="topo" className="hero-section">
      <div className="hero-grid-bg" aria-hidden="true" />
      <div className="container">
        <div className="hero-layout">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={14} aria-hidden="true" />
              <span>{t(PROFILE.role, language)}</span>
            </div>

            <h1 className="hero-title">{PROFILE.fullName}</h1>

            <p className="hero-institution">
              <MapPin size={16} aria-hidden="true" />
              <span>{t(PROFILE.institution, language)}</span>
            </p>

            <p className="hero-lead">{t(PROFILE.heroLead, language)}</p>

            <div className="hero-cta-row">
              <a href="#publicacoes" className="btn btn-primary">
                <BookOpen size={17} aria-hidden="true" />
                <span>{language === 'pt' ? 'Ver Publicações' : 'Explore Publications'}</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <a href="#lar" className="btn btn-secondary">
                <FlaskConical size={17} aria-hidden="true" />
                <span>{language === 'pt' ? 'Conhecer o LAR' : 'Discover LAR Lab'}</span>
              </a>
              <a href="#contato" className="btn btn-ghost">
                <Mail size={17} aria-hidden="true" />
                <span>{language === 'pt' ? 'Contato' : 'Contact'}</span>
              </a>
            </div>

            <div
              className="hero-profiles"
              aria-label={language === 'pt' ? 'Perfis acadêmicos' : 'Academic profiles'}
            >
              {quickProfiles.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target={link.id === 'email' ? undefined : '_blank'}
                  rel={link.id === 'email' ? undefined : 'noopener noreferrer'}
                  className="profile-chip"
                >
                  <span>{t(link.label, language)}</span>
                  <ExternalLink size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="hero-media">
            <div className="portrait-frame">
              <img
                src={profPortrait}
                alt={PROFILE.fullName}
                className="portrait-img"
                loading="eager"
                decoding="sync"
              />
              <div className="portrait-overlay-card">
                <div className="uern-badge-wrap">
                  <img src={uernLogo} alt="UERN" className="uern-mini-logo" />
                </div>
                <div>
                  <strong>{language === 'pt' ? 'Laboratório LAR' : 'LAR Robotics Lab'}</strong>
                  <span>
                    {language === 'pt'
                      ? 'Robótica, Visão & IA • UERN Natal'
                      : 'Robotics, Vision & AI • UERN Natal'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="metrics-strip" aria-label={language === 'pt' ? 'Destaques acadêmicos' : 'Academic highlights'}>
          {HIGHLIGHT_METRICS.map((metric) => (
            <div key={metric.value} className="metric-card">
              <span className="metric-value">{metric.value}</span>
              <div className="metric-meta">
                <strong>{t(metric.label, language)}</strong>
                <span>{t(metric.sublabel, language)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
