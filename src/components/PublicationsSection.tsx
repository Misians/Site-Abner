import React, { useMemo, useState } from 'react';
import {
  BookMarked,
  Check,
  Copy,
  ExternalLink,
  Quote,
  Search,
  Sparkles,
} from 'lucide-react';
import { useLanguage } from '../useLanguage';
import { PUBLICATIONS, PublicationType, t } from '../data/portfolioData';

type FilterType = 'all' | PublicationType;

const PublicationsSection: React.FC = () => {
  const { language } = useLanguage();
  const [typeFilter, setTypeFilter] = useState<FilterType>('all');
  const [query, setQuery] = useState('');
  const [openBibtexId, setOpenBibtexId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const typeLabels: Record<PublicationType, { pt: string; en: string }> = {
    journal: { pt: 'Periódico', en: 'Journal' },
    conference: { pt: 'Conferência', en: 'Conference' },
    chapter: { pt: 'Capítulo de Livro', en: 'Book Chapter' },
  };

  const filterButtons: { id: FilterType; pt: string; en: string }[] = [
    { id: 'all', pt: 'Todas', en: 'All' },
    { id: 'journal', pt: 'Periódicos', en: 'Journals' },
    { id: 'conference', pt: 'Conferências', en: 'Conferences' },
    { id: 'chapter', pt: 'Capítulos', en: 'Book Chapters' },
  ];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PUBLICATIONS.filter((pub) => {
      if (typeFilter !== 'all' && pub.type !== typeFilter) return false;
      if (!q) return true;
      const hay = [
        pub.title.pt,
        pub.title.en,
        pub.authors,
        pub.venue,
        pub.abstract.pt,
        pub.abstract.en,
        pub.tags.join(' '),
        String(pub.year),
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });
  }, [typeFilter, query]);

  const handleCopyBibtex = async (id: string, bibtex: string) => {
    try {
      await navigator.clipboard.writeText(bibtex);
      setCopiedId(id);
      setTimeout(() => setCopiedId((curr) => (curr === id ? null : curr)), 2200);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section id="publicacoes" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            04 // {language === 'pt' ? 'Produção Científica' : 'Scientific Production'}
          </span>
          <h2 className="section-title">
            {language === 'pt' ? 'Publicações Selecionadas' : 'Selected Publications'}
          </h2>
          <p className="section-subtitle">
            {language === 'pt'
              ? 'Artigos em periódicos internacionais, simpósios de robótica e capítulos de livro. Pesquise por tema ou copie diretamente a citação BibTeX.'
              : 'International journal articles, robotics symposium papers, and book chapters. Filter by venue type, search by topic, or copy BibTeX citations directly.'}
          </p>
        </div>

        <div className="pub-toolbar">
          <div className="filter-bar" role="tablist" aria-label={language === 'pt' ? 'Filtrar por tipo' : 'Filter by type'}>
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                role="tab"
                aria-selected={typeFilter === btn.id}
                className={`filter-pill ${typeFilter === btn.id ? 'is-active' : ''}`}
                onClick={() => setTypeFilter(btn.id)}
              >
                {btn[language]}
              </button>
            ))}
          </div>

          <label className="search-input-wrap">
            <Search size={16} aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                language === 'pt'
                  ? 'Buscar por título, autor ou tema...'
                  : 'Search by title, author, or topic...'
              }
              aria-label={language === 'pt' ? 'Buscar publicações' : 'Search publications'}
            />
          </label>
        </div>

        {filtered.length === 0 ? (
          <div className="empty-state">
            <p>
              {language === 'pt'
                ? 'Nenhuma publicação encontrada com esse filtro.'
                : 'No publications match your current filter.'}
            </p>
          </div>
        ) : (
          <div className="pub-list">
            {filtered.map((pub) => {
              const isBibOpen = openBibtexId === pub.id;
              const isCopied = copiedId === pub.id;
              return (
                <article key={pub.id} className={`pub-card ${pub.featured ? 'is-featured' : ''}`}>
                  <div className="pub-year-col">
                    <span className="pub-year">{pub.year}</span>
                    <span className={`pub-type-badge type-${pub.type}`}>
                      {typeLabels[pub.type][language]}
                    </span>
                    {pub.featured && (
                      <span className="pub-featured-badge">
                        <Sparkles size={12} aria-hidden="true" />
                        {language === 'pt' ? 'Destaque' : 'Featured'}
                      </span>
                    )}
                  </div>

                  <div className="pub-main-col">
                    <h3 className="pub-title">{t(pub.title, language)}</h3>
                    <p className="pub-authors">{pub.authors}</p>
                    <p className="pub-venue">
                      <BookMarked size={14} aria-hidden="true" />
                      <span>{pub.venue}</span>
                    </p>

                    <p className="pub-abstract">{t(pub.abstract, language)}</p>

                    {pub.previewImage && (
                      <figure className="pub-preview-figure">
                        <img
                          src={pub.previewImage}
                          alt={pub.previewCaption ? t(pub.previewCaption, language) : t(pub.title, language)}
                          loading="lazy"
                          decoding="async"
                        />
                        {pub.previewCaption && (
                          <figcaption>{t(pub.previewCaption, language)}</figcaption>
                        )}
                      </figure>
                    )}

                    <div className="pub-footer">
                      <div className="tag-list">
                        {pub.tags.map((tag) => (
                          <span key={tag} className="tag-chip">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <div className="pub-actions">
                        <button
                          type="button"
                          className="mini-btn"
                          onClick={() => setOpenBibtexId(isBibOpen ? null : pub.id)}
                          aria-expanded={isBibOpen}
                        >
                          <Quote size={14} aria-hidden="true" />
                          <span>BibTeX</span>
                        </button>
                        <button
                          type="button"
                          className={`mini-btn ${isCopied ? 'is-success' : ''}`}
                          onClick={() => handleCopyBibtex(pub.id, pub.bibtex)}
                        >
                          {isCopied ? <Check size={14} /> : <Copy size={14} />}
                          <span>
                            {isCopied
                              ? language === 'pt'
                                ? 'Copiado!'
                                : 'Copied!'
                              : language === 'pt'
                                ? 'Copiar citação'
                                : 'Copy citation'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {isBibOpen && (
                      <pre className="bibtex-box">
                        <code>{pub.bibtex}</code>
                      </pre>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="pub-more-banner">
          <p>
            {language === 'pt'
              ? 'Deseja consultar a produção bibliográfica completa, bancas e orientações registradas?'
              : 'Looking for the complete bibliographic record, thesis committees, and advising history?'}
          </p>
          <div className="pub-more-links">
            <a
              href="http://lattes.cnpq.br/2563070123322776"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary"
            >
              <span>{language === 'pt' ? 'Abrir Currículo Lattes' : 'Open Lattes CV'}</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
            <a
              href="https://scholar.google.com/scholar?q=%22Anderson+Abner+de+Santana+Souza%22"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost"
            >
              <span>Google Scholar</span>
              <ExternalLink size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;
