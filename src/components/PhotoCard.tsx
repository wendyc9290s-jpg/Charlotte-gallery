import { useState } from 'react';
import { motion } from 'framer-motion';
import type { Photo } from '../data/photos';

interface Props {
  photo: Photo;
  index: number;
  onClick: (photo: Photo) => void;
}

export function PhotoCard({ photo, index, onClick }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <motion.div
      className="relative cursor-pointer overflow-hidden mb-4 group"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: loaded ? 1 : 0, y: loaded ? 0 : 16 }}
      transition={{ duration: 0.6, delay: index * 0.04, ease: [0.25, 0.1, 0.25, 1] }}
      onClick={() => onClick(photo)}
    >
      <img
        src={photo.src}
        alt={photo.title}
        onLoad={() => setLoaded(true)}
        className="w-full block"
        style={{ display: 'block' }}
      />
      {/* Hover overlay */}
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/[0.28] transition-all duration-500 ease-in-out" />
      <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-1 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[400ms] ease-in-out">
        <p className="text-white/90 text-xs tracking-widest uppercase font-light" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.12em' }}>
          {photo.location}
        </p>
        <p className="text-white/55 text-xs mt-0.5" style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.04em' }}>
          {photo.date}
        </p>
      </div>
    </motion.div>
  );
}
