import React, { useContext, useEffect, useState } from 'react';
import { Menu, Moon, Sun, X, Globe } from 'lucide-react';
import { ThemeContext } from '../ThemeContext';
import { useLanguage } from '../useLanguage';

interface NavItem {
  id: string;
  pt: string;
  en: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'sobre', pt: 'Sobre & Pesquisa', en: 'About & Research' },
  { id: 'lar', pt: 'Laboratório LAR', en: 'LAR Lab' },
  { id: 'projetos', pt: 'Projetos', en: 'Projects' },
  { id: 'publicacoes', pt: 'Publicações', en: 'Publications' },
  { id: 'trajetoria', pt: 'Trajetória & Ensino', en: 'Academic & Teaching' },
  { id: 'contato', pt: 'Contato', en: 'Contact' },
];

const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { language, setLanguage } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('topo');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      let current = 'topo';
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <div className="container header-inner">
        <a href="#topo" className="brand" onClick={handleLinkClick}>
          <span className="brand-monogram" aria-hidden="true">
            AA
          </span>
          <span className="brand-text">
            <strong>Dr. Anderson Abner</strong>
            <small>DCC • UERN • LAR</small>
          </span>
        </a>

        <nav
          className="desktop-nav"
          aria-label={language === 'pt' ? 'Navegação principal' : 'Primary navigation'}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
            >
              {item[language]}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <div
            className="lang-toggle"
            role="group"
            aria-label={language === 'pt' ? 'Selecionar idioma' : 'Select language'}
          >
            <Globe size={14} className="lang-icon" aria-hidden="true" />
            <button
              type="button"
              className={`lang-pill ${language === 'pt' ? 'is-active' : ''}`}
              onClick={() => setLanguage('pt')}
              aria-pressed={language === 'pt'}
            >
              PT
            </button>
            <button
              type="button"
              className={`lang-pill ${language === 'en' ? 'is-active' : ''}`}
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            className="icon-btn theme-btn"
            onClick={toggleTheme}
            aria-label={
              theme === 'dark'
                ? language === 'pt'
                  ? 'Ativar modo claro'
                  : 'Switch to light mode'
                : language === 'pt'
                  ? 'Ativar modo escuro'
                  : 'Switch to dark mode'
            }
            title={
              theme === 'dark'
                ? language === 'pt'
                  ? 'Modo claro'
                  : 'Light mode'
                : language === 'pt'
                  ? 'Modo escuro'
                  : 'Dark mode'
            }
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="icon-btn mobile-menu-btn"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={
              mobileOpen
                ? language === 'pt'
                  ? 'Fechar menu'
                  : 'Close menu'
                : language === 'pt'
                  ? 'Abrir menu'
                  : 'Open menu'
            }
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="mobile-drawer"
          aria-label={language === 'pt' ? 'Menu móvel' : 'Mobile navigation'}
        >
          <div className="container mobile-drawer-inner">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mobile-nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={handleLinkClick}
              >
                {item[language]}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};

export default Navbar;
