// Charlotte Gallery — photo manifest
//
// To use your own photos:
//   1. Drop image files into /public/photos/  (e.g. 01.jpg, 02.jpg …)
//   2. Replace each src below with "/photos/01.jpg" etc.
//   3. Delete the picsum.photos placeholder URLs.

export type Orientation = 'portrait' | 'landscape' | 'square';
export type Weight = 'anchor' | 'default' | 'isolated';

export interface Photo {
  id: string;
  src: string;
  title: string;
  location: string;
  date: string;
  orientation: Orientation;
  weight: Weight;
}

export const photos: Photo[] = [
  {
    id: 'p01',
    src: 'https://picsum.photos/seed/sg-morning/800/1067',
    title: 'Untitled',
    location: 'Singapore',
    date: '2026',
    orientation: 'portrait',
    weight: 'default',
  },
  {
    id: 'p02',
    src: 'https://picsum.photos/seed/sg-afternoon/1200/750',
    title: 'Late afternoon, MRT',
    location: 'Singapore',
    date: 'January 2026',
    orientation: 'landscape',
    weight: 'anchor',
  },
  {
    id: 'p03',
    src: 'https://picsum.photos/seed/kyoto-temple/800/1067',
    title: 'Untitled',
    location: 'Kyoto',
    date: 'November 2025',
    orientation: 'portrait',
    weight: 'default',
  },
  {
    id: 'p04',
    src: 'https://picsum.photos/seed/lisbon-curtain/800/800',
    title: 'Curtain',
    location: 'Lisbon',
    date: 'August 2025',
    orientation: 'square',
    weight: 'default',
  },
  {
    id: 'p05',
    src: 'https://picsum.photos/seed/kyoto-garden/1200/750',
    title: 'Untitled',
    location: 'Kyoto',
    date: 'November 2025',
    orientation: 'landscape',
    weight: 'default',
  },
  {
    id: 'p06',
    src: 'https://picsum.photos/seed/hanoi-hands/800/1067',
    title: 'Her hands',
    location: 'Hanoi',
    date: 'May 2025',
    orientation: 'portrait',
    weight: 'anchor',
  },
  {
    id: 'p07',
    src: 'https://picsum.photos/seed/taipei-room/800/800',
    title: 'Untitled',
    location: 'Taipei',
    date: '2024',
    orientation: 'square',
    weight: 'isolated',
  },
  {
    id: 'p08',
    src: 'https://picsum.photos/seed/seoul-window/800/1067',
    title: 'Window, 6:14am',
    location: 'Seoul',
    date: 'March 2025',
    orientation: 'portrait',
    weight: 'default',
  },
  {
    id: 'p09',
    src: 'https://picsum.photos/seed/naoshima-art/1200/750',
    title: 'Untitled',
    location: 'Naoshima',
    date: 'October 2025',
    orientation: 'landscape',
    weight: 'anchor',
  },
  {
    id: 'p10',
    src: 'https://picsum.photos/seed/paris-room/800/1067',
    title: 'A small room',
    location: 'Paris',
    date: 'February 2025',
    orientation: 'portrait',
    weight: 'default',
  },
  {
    id: 'p11',
    src: 'https://picsum.photos/seed/sg-corner/800/800',
    title: 'Untitled',
    location: 'Singapore',
    date: '2026',
    orientation: 'square',
    weight: 'isolated',
  },
  {
    id: 'p12',
    src: 'https://picsum.photos/seed/sg-rain/1200/750',
    title: 'Rain, Marina South',
    location: 'Singapore',
    date: 'April 2026',
    orientation: 'landscape',
    weight: 'default',
  },
  {
    id: 'p13',
    src: 'https://picsum.photos/seed/reykjavik-light/800/1067',
    title: 'Untitled',
    location: 'Reykjavík',
    date: 'July 2024',
    orientation: 'portrait',
    weight: 'anchor',
  },
  {
    id: 'p14',
    src: 'https://picsum.photos/seed/lisbon-lemon/800/800',
    title: 'Lemon, kitchen table',
    location: 'Lisbon',
    date: 'August 2025',
    orientation: 'square',
    weight: 'default',
  },
  {
    id: 'p15',
    src: 'https://picsum.photos/seed/kyoto-quiet/800/1067',
    title: 'Untitled',
    location: 'Kyoto',
    date: 'November 2025',
    orientation: 'portrait',
    weight: 'isolated',
  },
  {
    id: 'p16',
    src: 'https://picsum.photos/seed/taipei-view/1200/750',
    title: 'Untitled',
    location: 'Taipei',
    date: '2024',
    orientation: 'landscape',
    weight: 'default',
  },
  {
    id: 'p17',
    src: 'https://picsum.photos/seed/sg-sister/800/1067',
    title: 'Sister, sleeping',
    location: 'Singapore',
    date: 'December 2025',
    orientation: 'portrait',
    weight: 'anchor',
  },
  {
    id: 'p18',
    src: 'https://picsum.photos/seed/hanoi-still/800/800',
    title: 'Untitled',
    location: 'Hanoi',
    date: 'May 2025',
    orientation: 'square',
    weight: 'default',
  },
];

export const byId: Record<string, Photo> = Object.fromEntries(photos.map(p => [p.id, p]));

// Page order: how photos appear in the editorial layout + any remaining
export const PAGE_ORDER = [
  'p01', 'p03', 'p04',        // Chapter I
  'p02', 'p06',               // Chapter II
  'p08', 'p07',               // Chapter III
  'p15',                      // Interlude divider
  'p10', 'p09', 'p11',        // Chapter IV
  'p17',                      // Chapter V
  'p14', 'p13',               // Chapter VI
  'p05', 'p12', 'p16', 'p18', // remaining in index
];
