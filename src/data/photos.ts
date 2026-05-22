export interface Photo {
  id: string;
  src: string;
  title: string;
  location: string;
  date: string;
  orientation: 'portrait' | 'landscape' | 'square';
}

export const photos: Photo[] = [
  {
    id: '1',
    src: 'https://picsum.photos/seed/forest1/800/1100',
    title: 'Morning Light',
    location: 'Beijing, China',
    date: '2025 · Spring',
    orientation: 'portrait',
  },
  {
    id: '2',
    src: 'https://picsum.photos/seed/coast2/1200/800',
    title: 'Still Water',
    location: 'Qingdao',
    date: '2025 · Summer',
    orientation: 'landscape',
  },
  {
    id: '3',
    src: 'https://picsum.photos/seed/city3/900/900',
    title: 'Geometry',
    location: 'Shanghai',
    date: '2024 · Autumn',
    orientation: 'square',
  },
  {
    id: '4',
    src: 'https://picsum.photos/seed/mountain4/800/1200',
    title: 'High Ground',
    location: 'Yunnan, China',
    date: '2024 · Winter',
    orientation: 'portrait',
  },
  {
    id: '5',
    src: 'https://picsum.photos/seed/street5/1100/750',
    title: 'Afternoon',
    location: 'Paris, France',
    date: '2024 · Summer',
    orientation: 'landscape',
  },
  {
    id: '6',
    src: 'https://picsum.photos/seed/detail6/800/1050',
    title: 'Texture',
    location: 'Kyoto, Japan',
    date: '2023 · Spring',
    orientation: 'portrait',
  },
  {
    id: '7',
    src: 'https://picsum.photos/seed/wide7/1200/780',
    title: 'Open Road',
    location: 'Inner Mongolia',
    date: '2023 · Autumn',
    orientation: 'landscape',
  },
  {
    id: '8',
    src: 'https://picsum.photos/seed/square8/900/900',
    title: 'Corner',
    location: 'Barcelona, Spain',
    date: '2023 · Summer',
    orientation: 'square',
  },
  {
    id: '9',
    src: 'https://picsum.photos/seed/portrait9/800/1150',
    title: 'Quiet',
    location: 'Chengdu, China',
    date: '2025 · Winter',
    orientation: 'portrait',
  },
  {
    id: '10',
    src: 'https://picsum.photos/seed/horizon10/1100/720',
    title: 'Horizon',
    location: 'Lima, Peru',
    date: '2025 · Spring',
    orientation: 'landscape',
  },
  {
    id: '11',
    src: 'https://picsum.photos/seed/arch11/800/1080',
    title: 'Structure',
    location: 'Rome, Italy',
    date: '2022 · Spring',
    orientation: 'portrait',
  },
  {
    id: '12',
    src: 'https://picsum.photos/seed/field12/1150/780',
    title: 'Distance',
    location: 'Hokkaido, Japan',
    date: '2022 · Summer',
    orientation: 'landscape',
  },
  {
    id: '13',
    src: 'https://picsum.photos/seed/reflect13/900/900',
    title: 'Mirror',
    location: 'West Lake, Hangzhou',
    date: '2024 · Spring',
    orientation: 'square',
  },
  {
    id: '14',
    src: 'https://picsum.photos/seed/narrow14/800/1200',
    title: 'Lane',
    location: 'Old Town, Chengdu',
    date: '2023 · Winter',
    orientation: 'portrait',
  },
  {
    id: '15',
    src: 'https://picsum.photos/seed/golden15/1200/800',
    title: 'Last Light',
    location: 'Santorini, Greece',
    date: '2022 · Autumn',
    orientation: 'landscape',
  },
];
