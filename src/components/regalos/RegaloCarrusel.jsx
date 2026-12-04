import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Image as ImageIcon, Maximize2, X } from 'lucide-react';
import { getAssetFileName, resolveAsset } from '../../utils/resolveAsset';

/**
 * Dynamic photo carousel that auto-advances and ONLY pauses when a photo is selected
 * (or when the modal closes / component unmounts).
 */
export function RegaloCarrusel({ data }) {
  const fotos = Array.isArray(data?.fotos) ? data.fotos : [];
  const intervalMs = Number(data?.intervaloMs) > 500 ? Number(data.intervaloMs) : 2600;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(null);

  const safeIndex = fotos.length > 0 ? currentIndex % fotos.length : 0;

  // Auto-advance strictly pauses only while a photo is enlarged (selectedIndex !== null).
  useEffect(() => {
    if (fotos.length <= 1 || selectedIndex !== null) {
      return undefined;
    }

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % fotos.length);
    }, intervalMs);

    return () => clearInterval(timer);
  }, [fotos.length, intervalMs, selectedIndex]);

  const currentPhoto = fotos[safeIndex];
  const currentSrc = currentPhoto ? resolveAsset(currentPhoto.src) : null;

  const selectedPhoto = selectedIndex !== null ? fotos[selectedIndex] : null;
  const selectedSrc = selectedPhoto ? resolveAsset(selectedPhoto.src) : null;

  const goPrev = (e) => {
    e.stopPropagation();
    if (fotos.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + fotos.length) % fotos.length);
  };

  const goNext = (e) => {
    e.stopPropagation();
    if (fotos.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % fotos.length);
  };

  return (
    <div className="regalo-card regalo-carrusel">
      <div className="carrusel-header">
        <h3 className="regalo-title">{data?.titulo || 'Carrusel de Fotos'}</h3>
        <span className="carrusel-status">
          {selectedIndex !== null ? 'Pausado (foto abierta)' : 'Reproduciendo'}
        </span>
      </div>

      {fotos.length > 0 ? (
        <>
          <div
            className="carrusel-viewport"
            role="button"
            tabIndex={0}
            onClick={() => setSelectedIndex(safeIndex)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                setSelectedIndex(safeIndex);
              }
            }}
            aria-label="Tocar para agrandar foto"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={safeIndex}
                className="carrusel-slide"
                initial={{ opacity: 0, x: 40, scale: 0.97 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -40, scale: 0.97 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                {currentSrc ? (
                  <img
                    src={currentSrc}
                    alt={currentPhoto?.caption || `Foto ${safeIndex + 1}`}
                    className="carrusel-img"
                  />
                ) : (
                  <div className="carrusel-placeholder">
                    <ImageIcon size={38} />
                    <strong>{getAssetFileName(currentPhoto?.src)}</strong>
                    <span>Agrega esta foto en src/assets/</span>
                  </div>
                )}

                <div className="carrusel-caption-bar">
                  <span>{currentPhoto?.caption || `Foto ${safeIndex + 1}`}</span>
                  <span className="carrusel-zoom-hint">
                    <Maximize2 size={14} /> Toca para agrandar
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {fotos.length > 1 && (
              <>
                <button
                  type="button"
                  className="carrusel-nav carrusel-nav-prev"
                  onClick={goPrev}
                  aria-label="Foto anterior"
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  type="button"
                  className="carrusel-nav carrusel-nav-next"
                  onClick={goNext}
                  aria-label="Siguiente foto"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {fotos.length > 1 && (
            <div className="carrusel-dots">
              {fotos.map((item, idx) => (
                <button
                  key={`${item.src}-${idx}`}
                  type="button"
                  className={`carrusel-dot ${idx === safeIndex ? 'is-active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`Ir a foto ${idx + 1}`}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="regalo-subtitle">No hay fotos configuradas para hoy.</p>
      )}

      {/* Enlarged photo lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="carrusel-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
          >
            <motion.div
              className="carrusel-lightbox-card"
              initial={{ scale: 0.78, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.82, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="lightbox-close"
                onClick={() => setSelectedIndex(null)}
                aria-label="Cerrar foto ampliada"
              >
                <X size={20} />
              </button>

              {selectedSrc ? (
                <img
                  src={selectedSrc}
                  alt={selectedPhoto.caption || 'Foto ampliada'}
                  className="lightbox-img"
                />
              ) : (
                <div className="carrusel-placeholder lightbox-placeholder">
                  <ImageIcon size={48} />
                  <strong>{getAssetFileName(selectedPhoto.src)}</strong>
                  <span>Coloca esta imagen en src/assets/</span>
                </div>
              )}

              {selectedPhoto.caption && (
                <p className="lightbox-caption">{selectedPhoto.caption}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
