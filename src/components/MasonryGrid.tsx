import type { Photo } from '../data/photos';
import { PhotoCard } from './PhotoCard';

interface Props {
  photos: Photo[];
  onPhotoClick: (photo: Photo) => void;
}

export function MasonryGrid({ photos, onPhotoClick }: Props) {
  return (
    <div style={{
      columns: 'var(--masonry-cols)',
      columnGap: 'var(--masonry-gap)',
    }}>
      <style>{`
        :root {
          --masonry-cols: 1;
          --masonry-gap: 12px;
        }
        @media (min-width: 640px) {
          :root { --masonry-cols: 2; --masonry-gap: 14px; }
        }
        @media (min-width: 1024px) {
          :root { --masonry-cols: 3; --masonry-gap: 16px; }
        }
        @media (min-width: 1440px) {
          :root { --masonry-cols: 4; --masonry-gap: 18px; }
        }
      `}</style>
      {photos.map((photo, i) => (
        <div key={photo.id} style={{ breakInside: 'avoid', display: 'block' }}>
          <PhotoCard photo={photo} index={i} onClick={onPhotoClick} />
        </div>
      ))}
    </div>
  );
}
