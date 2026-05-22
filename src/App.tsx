import { useState } from 'react';
import { photos } from './data/photos';
import type { Photo } from './data/photos';
import { MasonryGrid } from './components/MasonryGrid';
import { Lightbox } from './components/Lightbox';

export default function App() {
  const [activePhoto, setActivePhoto] = useState<Photo | null>(null);

  function handleNavigate(id: string) {
    const p = photos.find(ph => ph.id === id);
    if (p) setActivePhoto(p);
  }

  return (
    <div style={{ background: '#f9f7f4', minHeight: '100vh' }}>

      {/* Header */}
      <header style={{
        textAlign: 'center',
        padding: 'clamp(64px, 10vw, 120px) clamp(24px, 6vw, 80px) clamp(48px, 7vw, 88px)',
      }}>
        <h1 style={{
          fontFamily: '"Cormorant Garant", Georgia, serif',
          fontSize: 'clamp(2.8rem, 7vw, 6.5rem)',
          fontWeight: 300,
          letterSpacing: '0.08em',
          color: '#1c1c1a',
          lineHeight: 1,
          margin: 0,
        }}>
          Charlotte Gallery
        </h1>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 'clamp(11px, 1.1vw, 13px)',
          fontWeight: 300,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: '#8a8680',
          marginTop: 'clamp(16px, 2vw, 24px)',
        }}>
          How do I see the world?
        </p>
        <div style={{
          width: 32,
          height: 1,
          background: '#c8c4be',
          margin: 'clamp(24px, 3vw, 36px) auto 0',
        }} />
      </header>

      {/* Grid */}
      <main style={{
        padding: '0 clamp(16px, 4vw, 48px) clamp(64px, 8vw, 100px)',
        maxWidth: 1600,
        margin: '0 auto',
      }}>
        <MasonryGrid photos={photos} onPhotoClick={setActivePhoto} />
      </main>

      {/* Footer */}
      <footer style={{
        textAlign: 'center',
        padding: 'clamp(32px, 4vw, 48px)',
        borderTop: '1px solid rgba(28,28,26,0.06)',
      }}>
        <p style={{
          fontFamily: 'Inter, sans-serif',
          fontSize: 11,
          letterSpacing: '0.18em',
          color: '#b8b4ae',
          textTransform: 'uppercase',
          fontWeight: 300,
        }}>
          Charlotte Gallery
        </p>
      </footer>

      <Lightbox
        photo={activePhoto}
        photos={photos}
        onClose={() => setActivePhoto(null)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
