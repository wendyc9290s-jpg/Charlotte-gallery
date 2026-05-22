import type { Photo } from '../data/photos';

interface PhotoCardProps {
  photo: Photo;
  aspectRatio: string;
  onClick: () => void;
}

export function PhotoCard({ photo, aspectRatio, onClick }: PhotoCardProps) {
  return (
    <div>
      <div
        className="photo-frame"
        onClick={onClick}
        style={{ aspectRatio }}
      >
        <img
          src={photo.src}
          alt={photo.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
        />
      </div>
      <div style={{
        marginTop: 14,
        fontFamily: 'var(--mono)',
        fontSize: 10,
        letterSpacing: '0.16em',
        textTransform: 'lowercase',
        color: 'var(--ivory-dim)',
        lineHeight: 1.6,
      }}>
        <div>{photo.location.toLowerCase()}, {photo.date.toLowerCase()}</div>
        <div style={{
          fontFamily: 'var(--serif)',
          fontStyle: 'italic',
          fontSize: 14,
          letterSpacing: 0,
          textTransform: 'none',
          color: 'var(--ivory-mute)',
          marginTop: 2,
        }}>
          {photo.title}
        </div>
      </div>
    </div>
  );
}
