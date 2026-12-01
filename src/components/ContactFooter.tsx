import React, { useState } from 'react';
import {
  ArrowUp,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { useLanguage } from '../useLanguage';
import { ACADEMIC_LINKS, PROFILE, t } from '../data/portfolioData';

const ContactFooter: React.FC = () => {
  const { language } = useLanguage();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Ignore if clipboard API unavailable
    }
  };

  return (
    <>
      <section id="contato" className="section section-alt">
        <div className="container">
          <div className="contact-panel">
            <div className="contact-left">
              <span className="section-eyebrow">
                06 // {language === 'pt' ? 'Contato & Colaboração' : 'Contact & Collaboration'}
              </span>
              <h2 className="section-title">
                {language === 'pt'
                  ? 'Interessado em Pesquisa, Orientação ou Parcerias?'
                  : 'Interested in Research, Advising, or Partnerships?'}
              </h2>
              <p className="contact-lead">
                {language === 'pt'
                  ? 'Estudantes de graduação interessados em Iniciação Científica (PIBIC), TCC ou projetos no LAR, bem como pesquisadores e instituições em busca de colaboração em robótica, visão computacional e educação inclusiva, podem entrar em contato pelo e-mail institucional.'
                  : 'Undergraduate students interested in research fellowships (PIBIC), capstone theses (TCC), or LAR projects — as well as researchers and institutions seeking collaborations in robotics, computer vision, and inclusive education — are welcome to reach out via institutional email.'}
              </p>

              <div className="email-box">
                <div className="email-box-info">
                  <Mail size={19} aria-hidden="true" />
                  <div>
                    <span className="email-label">
                      {language === 'pt' ? 'E-mail Institucional' : 'Institutional Email'}
                    </span>
                    <a href={`mailto:${PROFILE.email}`} className="email-address">
                      {PROFILE.email}
                    </a>
                  </div>
                </div>
                <div className="email-box-actions">
                  <button
                    type="button"
                    className={`mini-btn ${copiedEmail ? 'is-success' : ''}`}
                    onClick={handleCopyEmail}
                  >
                    {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                    <span>
                      {copiedEmail
                        ? language === 'pt'
                          ? 'Copiado!'
                          : 'Copied!'
                        : language === 'pt'
                          ? 'Copiar'
                          : 'Copy'}
                    </span>
                  </button>
                  <a href={`mailto:${PROFILE.email}`} className="btn btn-primary btn-sm">
                    <Send size={14} aria-hidden="true" />
                    <span>{language === 'pt' ? 'Enviar e-mail' : 'Send email'}</span>
                  </a>
                </div>
              </div>

              <p className="contact-address">
                <MapPin size={16} aria-hidden="true" />
                <span>
                  {language === 'pt'
                    ? 'Universidade do Estado do Rio Grande do Norte (UERN) • Campus Avançado de Natal • Departamento de Ciência da Computação (DCC) — Natal, RN, Brasil'
                    : 'State University of Rio Grande do Norte (UERN) • Natal Campus • Department of Computer Science (DCC) — Natal, RN, Brazil'}
                </span>
              </p>
            </div>

            <div className="contact-right">
              <h3>{language === 'pt' ? 'Perfis & Repositórios Oficiais' : 'Official Academic Profiles'}</h3>
              <div className="academic-links-stack">
                {ACADEMIC_LINKS.filter((l) => l.id !== 'email').map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="academic-link-card"
                  >
                    <div>
                      <strong>{t(link.label, language)}</strong>
                      <span className="mono-text">{link.value}</span>
                    </div>
                    <ExternalLink size={16} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <strong>{PROFILE.fullName}</strong>
            <span>
              {language === 'pt'
                ? 'Departamento de Ciência da Computação • UERN Campus Natal • LAR'
                : 'Department of Computer Science • UERN Natal Campus • LAR'}
            </span>
          </div>

          <div className="footer-right">
            <p className="footer-credit">
              {language === 'pt' ? 'Desenvolvido por ' : 'Developed by '}
              <a href="https://github.com/Misians" target="_blank" rel="noopener noreferrer">
                Artemísia K.
              </a>
            </p>
            <a
              href="#topo"
              className="back-to-top"
              aria-label={language === 'pt' ? 'Voltar ao topo' : 'Back to top'}
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
};

export default ContactFooter;
