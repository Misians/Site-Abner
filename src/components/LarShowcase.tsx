import React, { useState } from 'react';
import { Camera, Cpu, Expand, Layers, Sparkles } from 'lucide-react';
import { useLanguage } from '../useLanguage';
import { LAR_GALLERY, LAR_PILLARS, t } from '../data/portfolioData';
import Lightbox from './Lightbox';
import roboldoExpressions from '../assets/optimized/roboldo-expressions.webp';
import roboldoArt from '../roboldo.png';

const LarShowcase: React.FC = () => {
  const { language } = useLanguage();
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <section id="lar" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            02 // {language === 'pt' ? 'Laboratório de Pesquisa' : 'Research Laboratory'}
          </span>
          <h2 className="section-title">
            {language === 'pt'
              ? 'LAR — Laboratório de Aprendizagem e Robótica'
              : 'LAR — Learning and Robotics Laboratory'}
          </h2>
          <p className="section-subtitle">
            {language === 'pt'
              ? 'Institucionalizado na UERN (Campus Natal) em 2019 sob coordenação do Prof. Dr. Anderson Abner, o LAR é um espaço interdisciplinar de pesquisa em inteligência computacional, robótica educacional, tecnologias assistivas e sustentabilidade.'
              : 'Established at UERN (Natal Campus) in 2019 under the coordination of Dr. Anderson Abner, LAR is an interdisciplinary hub for computational intelligence, educational robotics, assistive technologies, and sustainable automation.'}
          </p>
        </div>

        <div className="lar-pillars-grid">
          {LAR_PILLARS.map((pillar, index) => (
            <div key={pillar.title.en} className="lar-pillar-card">
              <span className="pillar-index">0{index + 1}</span>
              <h3>{t(pillar.title, language)}</h3>
              <p>{t(pillar.description, language)}</p>
            </div>
          ))}
        </div>

        <div className="roboldo-spotlight">
          <div className="roboldo-info">
            <div className="spotlight-badge">
              <Sparkles size={14} aria-hidden="true" />
              <span>
                {language === 'pt' ? 'Plataforma Emblemática do LAR' : 'LAR Flagship Platform'}
              </span>
            </div>
            <h3>
              {language === 'pt'
                ? 'Roboldo & CellBots: Robótica Social e Acessível'
                : 'Roboldo & CellBots: Social & Accessible Robotics'}
            </h3>
            <p>
              {language === 'pt'
                ? 'Projetado para aproximar a robótica da sala de aula e da educação inclusiva, o Roboldo combina hardware de baixo custo, expressões emocionais interativas e recursos pedagógicos pensados para crianças, adolescentes e educadores.'
                : 'Designed to bring robotics into classrooms and inclusive education, Roboldo combines affordable hardware, interactive emotional expressions, and pedagogical workflows tailored for children, adolescents, and educators.'}
            </p>
            <div className="roboldo-specs">
              <span>
                <Cpu size={15} aria-hidden="true" />
                {language === 'pt' ? 'Hardware de Baixo Custo' : 'Low-Cost Hardware'}
              </span>
              <span>
                <Layers size={15} aria-hidden="true" />
                {language === 'pt' ? 'Interação Humano-Robô (HRI)' : 'Human-Robot Interaction'}
              </span>
            </div>
          </div>

          <div className="roboldo-visuals">
            <figure className="roboldo-card">
              <img
                src={roboldoArt}
                alt={language === 'pt' ? 'Ilustração oficial do Roboldo' : 'Official Roboldo illustration'}
                loading="lazy"
                decoding="async"
              />
              <figcaption>Roboldo • LAR/UERN</figcaption>
            </figure>
            <figure className="roboldo-card">
              <img
                src={roboldoExpressions}
                alt={
                  language === 'pt'
                    ? 'Expressões faciais emocionais do robô Roboldo'
                    : 'Emotional facial expressions of the Roboldo robot'
                }
                loading="lazy"
                decoding="async"
              />
              <figcaption>
                {language === 'pt' ? 'Estudo de Expressões Emocionais' : 'Emotional Expression Study'}
              </figcaption>
            </figure>
          </div>
        </div>

        <div className="gallery-header">
          <div>
            <h3>
              <Camera size={19} aria-hidden="true" />
              <span>{language === 'pt' ? 'Galeria Fotográfica do LAR' : 'LAR Photo Gallery'}</span>
            </h3>
            <p>
              {language === 'pt'
                ? 'Clique em qualquer fotografia para abrir em tela cheia e navegar pela equipe e protótipos.'
                : 'Click any photograph to open full-screen view and browse the team and prototypes.'}
            </p>
          </div>
        </div>

        <div className="lar-gallery-grid">
          {LAR_GALLERY.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              className={`gallery-tile ${idx === 0 || idx === 3 ? 'is-featured' : ''}`}
              onClick={() => setLightboxIndex(idx)}
              aria-label={`${language === 'pt' ? 'Ampliar foto' : 'Expand photo'}: ${t(photo.caption, language)}`}
            >
              <img
                src={photo.src}
                alt={t(photo.alt, language)}
                loading="lazy"
                decoding="async"
              />
              <div className="gallery-tile-overlay">
                <span className="gallery-tile-cat">{t(photo.category, language)}</span>
                <span className="gallery-tile-expand" aria-hidden="true">
                  <Expand size={15} />
                </span>
                <p className="gallery-tile-caption">{t(photo.caption, language)}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        photos={LAR_GALLERY}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
};

export default LarShowcase;
