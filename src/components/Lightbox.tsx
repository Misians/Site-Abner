import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GalleryPhoto, t } from '../data/portfolioData';
import { useLanguage } from '../useLanguage';

interface LightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

const Lightbox: React.FC<LightboxProps> = ({ photos, currentIndex, onClose, onNavigate }) => {
  const { language } = useLanguage();

  useEffect(() => {
    if (currentIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onNavigate((currentIndex - 1 + photos.length) % photos.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex, photos.length, onClose, onNavigate]);

  if (currentIndex === null) return null;

  const photo = photos[currentIndex];

  return (
    <div
      className="lightbox-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={t(photo.alt, language)}
      onClick={onClose}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="lightbox-topbar">
          <span className="lightbox-counter">
            {currentIndex + 1} / {photos.length} • {t(photo.category, language)}
          </span>
          <button
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label={language === 'pt' ? 'Fechar visualização' : 'Close viewer'}
          >
            <X size={20} />
          </button>
        </div>

        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-nav prev"
            onClick={() => onNavigate((currentIndex - 1 + photos.length) % photos.length)}
            aria-label={language === 'pt' ? 'Foto anterior' : 'Previous photo'}
          >
            <ChevronLeft size={24} />
          </button>

          <img src={photo.src} alt={t(photo.alt, language)} className="lightbox-image" />

          <button
            type="button"
            className="lightbox-nav next"
            onClick={() => onNavigate((currentIndex + 1) % photos.length)}
            aria-label={language === 'pt' ? 'Próxima foto' : 'Next photo'}
          >
            <ChevronRight size={24} />
          </button>
        </div>

        <p className="lightbox-caption">{t(photo.caption, language)}</p>
      </div>
    </div>
  );
};

export default Lightbox;
