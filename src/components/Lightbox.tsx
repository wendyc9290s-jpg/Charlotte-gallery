import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Photo } from '../data/photos';

interface Props {
  photo: Photo | null;
  photos: Photo[];
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function Lightbox({ photo, photos, onClose, onNavigate }: Props) {
  const currentIndex = photo ? photos.findIndex(p => p.id === photo.id) : -1;

  const prev = useCallback(() => {
    if (currentIndex > 0) onNavigate(photos[currentIndex - 1].id);
  }, [currentIndex, photos, onNavigate]);

  const next = useCallback(() => {
    if (currentIndex < photos.length - 1) onNavigate(photos[currentIndex + 1].id);
  }, [currentIndex, photos, onNavigate]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  useEffect(() => {
    if (photo) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [photo]);

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          key="lightbox"
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/[0.92]" />

          {/* Close */}
          <button
            onClick={onClose}
            className="absolute top-6 right-7 z-10 text-white/40 hover:text-white/80 transition-colors duration-200"
            style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, letterSpacing: '0.08em', cursor: 'pointer', background: 'none', border: 'none' }}
          >
            ESC
          </button>

          {/* Prev arrow */}
          {currentIndex > 0 && (
            <button
              onClick={e => { e.stopPropagation(); prev(); }}
              className="absolute left-6 z-10 text-white/30 hover:text-white/70 transition-colors duration-200 select-none"
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 24, lineHeight: 1 }}
            >
              ←
            </button>
          )}

          {/* Next arrow */}
          {currentIndex < photos.length - 1 && (
            <button
              onClick={e => { e.stopPropagation(); next(); }}
              className="absolute right-6 z-10 text-white/30 hover:text-white/70 transition-colors duration-200 select-none"
              style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 24, lineHeight: 1 }}
            >
              →
            </button>
          )}

          {/* Image */}
          <motion.div
            key={photo.id}
            className="relative z-10 flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={e => e.stopPropagation()}
            style={{ maxWidth: '88vw', maxHeight: '88vh' }}
          >
            <img
              src={photo.src}
              alt={photo.title}
              style={{ maxWidth: '88vw', maxHeight: '78vh', objectFit: 'contain', display: 'block' }}
            />
            <div className="mt-4 text-center">
              <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 12, letterSpacing: '0.14em', textTransform: 'uppercase', fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>
                {photo.location}
              </p>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 11, marginTop: 4, fontFamily: 'Inter, sans-serif', letterSpacing: '0.06em' }}>
                {photo.date}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
