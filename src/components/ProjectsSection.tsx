import React, { useState } from 'react';
import { ChevronDown, ChevronUp, FolderGit2, Layers } from 'lucide-react';
import { useLanguage } from '../useLanguage';
import { RESEARCH_PROJECTS, ResearchProject, t } from '../data/portfolioData';

type CategoryFilter = 'all' | ResearchProject['category'];

const ProjectsSection: React.FC = () => {
  const { language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const filters: { id: CategoryFilter; pt: string; en: string }[] = [
    { id: 'all', pt: 'Todos', en: 'All' },
    { id: 'robotics', pt: 'Robótica', en: 'Robotics' },
    { id: 'vision', pt: 'Visão Computacional', en: 'Computer Vision' },
    { id: 'education', pt: 'Educação Especial', en: 'Special Education' },
    { id: 'math', pt: 'Engenharia & Matemática', en: 'Engineering & Math' },
  ];

  const filteredProjects =
    selectedCategory === 'all'
      ? RESEARCH_PROJECTS
      : RESEARCH_PROJECTS.filter((p) => p.category === selectedCategory);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projetos" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            03 // {language === 'pt' ? 'Pesquisa & Desenvolvimento' : 'Research & Development'}
          </span>
          <h2 className="section-title">
            {language === 'pt' ? 'Projetos de Pesquisa & Extensão' : 'Research & Outreach Projects'}
          </h2>
          <p className="section-subtitle">
            {language === 'pt'
              ? 'Iniciativas conduzidas na UERN/LAR e em colaboração interinstitucional, conectando ciência de base, acessibilidade e impacto educacional.'
              : 'Initiatives led at UERN/LAR and in interinstitutional collaboration, connecting foundational science, accessibility, and educational impact.'}
          </p>
        </div>

        <div
          className="filter-bar"
          role="tablist"
          aria-label={language === 'pt' ? 'Filtrar projetos por área' : 'Filter projects by area'}
        >
          {filters.map((f) => (
            <button
              key={f.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === f.id}
              className={`filter-pill ${selectedCategory === f.id ? 'is-active' : ''}`}
              onClick={() => setSelectedCategory(f.id)}
            >
              {f[language]}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => {
            const isExpanded = !!expandedIds[project.id];
            return (
              <article key={project.id} className="project-card">
                <div className="project-card-top">
                  <span className="project-category">
                    <FolderGit2 size={14} aria-hidden="true" />
                    {t(project.categoryLabel, language)}
                  </span>
                  <span className={`status-badge is-${project.status}`}>
                    <span className="status-dot" aria-hidden="true" />
                    {project.status === 'active'
                      ? language === 'pt'
                        ? 'Em andamento'
                        : 'In progress'
                      : language === 'pt'
                        ? 'Concluído / Consolidado'
                        : 'Completed'}
                  </span>
                </div>

                <h3 className="project-title">{t(project.title, language)}</h3>

                <p className="project-meta">
                  <Layers size={14} aria-hidden="true" />
                  <span>
                    {t(project.nature, language)} • {project.institution}
                  </span>
                </p>

                <p className="project-desc">
                  {isExpanded ? t(project.fullDescription, language) : t(project.summary, language)}
                </p>

                <div className="tag-list">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="tag-chip">
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="text-action-btn"
                  onClick={() => toggleExpand(project.id)}
                  aria-expanded={isExpanded}
                >
                  <span>
                    {isExpanded
                      ? language === 'pt'
                        ? 'Recolher descrição completa'
                        : 'Show less'
                      : language === 'pt'
                        ? 'Ler descrição completa'
                        : 'Read full description'}
                  </span>
                  {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
