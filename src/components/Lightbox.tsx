import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Photo } from '../data/photos';
import { PAGE_ORDER } from '../data/photos';

interface LightboxProps {
  photo: Photo | null;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

const ASPECT: Record<string, string> = { portrait: '3/4', landscape: '16/10', square: '1/1' };

export function Lightbox({ photo, onClose, onNavigate }: LightboxProps) {
  const sequence = PAGE_ORDER;
  const currentIdx = photo ? sequence.indexOf(photo.id) : -1;

  const prev = useCallback(() => {
    if (currentIdx > 0) onNavigate(sequence[currentIdx - 1]);
  }, [currentIdx, sequence, onNavigate]);

  const next = useCallback(() => {
    if (currentIdx < sequence.length - 1) onNavigate(sequence[currentIdx + 1]);
  }, [currentIdx, sequence, onNavigate]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape')      onClose();
      if (e.key === 'ArrowLeft')   prev();
      if (e.key === 'ArrowRight')  next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, prev, next]);

  useEffect(() => {
    document.body.style.overflow = photo ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [photo]);

  const pad = (n: number) => String(n + 1).padStart(2, '0');

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          key="lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 100,
            background: 'rgba(15, 4, 7, 0.96)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top bar */}
          <div
            onClick={e => e.stopPropagation()}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '28px 40px',
              fontFamily: 'var(--mono)',
              fontSize: 10.5,
              letterSpacing: '0.22em',
              textTransform: 'lowercase',
              color: 'var(--ivory-mute)',
              flexShrink: 0,
            }}
          >
            <div>plate&nbsp;{pad(currentIdx)}&nbsp;/&nbsp;{String(sequence.length).padStart(2, '0')}</div>
            <button
              onClick={onClose}
              style={{
                background: 'transparent',
                border: '1px solid var(--hairline)',
                color: 'var(--ivory)',
                padding: '8px 14px',
                fontFamily: 'var(--mono)',
                fontSize: 10.5,
                letterSpacing: '0.22em',
                textTransform: 'lowercase',
                cursor: 'pointer',
                transition: 'border-color 200ms ease',
              }}
              onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--ivory)')}
              onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--hairline)')}
            >
              close&nbsp;·&nbsp;esc
            </button>
          </div>

          {/* Stage */}
          <div
            onClick={e => e.stopPropagation()}
            style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 80px 20px', position: 'relative' }}
          >
            {currentIdx > 0 && (
              <button
                onClick={e => { e.stopPropagation(); prev(); }}
                style={{
                  position: 'absolute', left: 24, top: '50%', transform: 'translateY(-50%)',
                  background: 'transparent', border: 'none', color: 'var(--ivory)',
                  fontFamily: 'var(--serif)', fontSize: 28, padding: 16,
                  opacity: 0.55, cursor: 'pointer', transition: 'opacity 200ms ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.55')}
              >←</button>
            )}

            <motion.div
              key={photo.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              style={{
                border: '1px solid var(--hairline)',
                background: 'var(--wine-deep)',
                aspectRatio: ASPECT[photo.orientation] ?? '3/4',
                maxWidth: 'min(72vw, 1100px)',
                maxHeight: '72vh',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <img
                src={photo.src}
                alt={photo.title}
                style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block' }}
              />
            </motion.div>

            {currentIdx < sequence.length - 1 && (
              <button
                onClick={e => { e.stopPropagation(); next(); }}
                style={{
                  position: 'absolute', right: 24, top: '50%', transform: 'translateY(-50%)',
                  background: 'transparent', border: 'none', color: 'var(--ivory)',
                  fontFamily: 'var(--serif)', fontSize: 28, padding: 16,
                  opacity: 0.55, cursor: 'pointer', transition: 'opacity 200ms ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0.55')}
              >→</button>
            )}
          </div>

          {/* Caption bar */}
          <div
            onClick={e => e.stopPropagation()}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'baseline',
              padding: '24px 80px 48px',
              fontFamily: 'var(--mono)',
              fontSize: 10.5,
              letterSpacing: '0.18em',
              textTransform: 'lowercase',
              color: 'var(--ivory-dim)',
              flexShrink: 0,
            }}
          >
            <div>{photo.location.toLowerCase()}, {photo.date.toLowerCase()}</div>
            <div style={{ fontFamily: 'var(--serif)', fontStyle: 'italic', fontSize: 18, letterSpacing: 0, textTransform: 'none', color: 'var(--ivory)' }}>
              {photo.title}
            </div>
            <div>{photo.orientation}</div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
