export interface PackTrack {
  id: string;
  title: string;
  category: 'Version Intégrale' | 'Chansons' | 'Conte';
  character?: string;
  audioUrl: string;
  downloadFilename: string;
  sizeMB: number;
}

export const PACK_ZIP_URL = '/pack/conjugarium-pack-mp3.zip';
export const PACK_ZIP_SIZE = '194 Mo';

export const PACK_TRACKS: PackTrack[] = [
  // --- VERSION INTEGRALE ---
  {
    id: 'pack-integral',
    title: 'Bienvenue au Conjugarium - Version intégrale',
    category: 'Version Intégrale',
    character: 'Ensemble du conte et des chansons',
    audioUrl: '/audio/Conjugarium - l\'intégrale.mp3',
    downloadFilename: 'Bienvenue au Conjugarium - version intégrale.mp3',
    sizeMB: 63.4,
  },

  // --- CHANSONS ---
  {
    id: 'pack-song-1',
    title: '1. Les verbes en ER (Chanson)',
    category: 'Chansons',
    character: 'Madame Javel',
    audioUrl: '/audio/pack/chansons/1 - Les verbes en ER par Madame Javel (chanson).mp3',
    downloadFilename: '1 - Les verbes en ER par Madame Javel (chanson).mp3',
    sizeMB: 8.7,
  },
  {
    id: 'pack-song-2',
    title: '2. Les verbes en DRE (Chanson)',
    category: 'Chansons',
    character: 'Justin Chandelle',
    audioUrl: '/audio/pack/chansons/2 - Les verbes en DRE par Justin Chandelle (chanson).mp3',
    downloadFilename: '2 - Les verbes en DRE par Justin Chandelle (chanson).mp3',
    sizeMB: 7.9,
  },
  {
    id: 'pack-song-3',
    title: '3. Les verbes en IR, OIR, RE, INDRE et SOUDRE (Chanson)',
    category: 'Chansons',
    character: 'Gaby',
    audioUrl: '/audio/pack/chansons/3 - Les verbes en IR, OIR, RE, INDRE et SOUDRE par Gaby (chanson).mp3',
    downloadFilename: '3 - Les verbes en IR, OIR, RE, INDRE et SOUDRE par Gaby (chanson).mp3',
    sizeMB: 9.6,
  },
  {
    id: 'pack-song-4',
    title: '4. Le verbe Avoir (Chanson)',
    category: 'Chansons',
    character: 'Mister A',
    audioUrl: '/audio/pack/chansons/4 - Le verbe Avoir par Mister A (chanson).mp3',
    downloadFilename: '4 - Le verbe Avoir par Mister A (chanson).mp3',
    sizeMB: 4.8,
  },
  {
    id: 'pack-song-5',
    title: '5. Le verbe Être (Chanson)',
    category: 'Chansons',
    character: 'Big E',
    audioUrl: '/audio/pack/chansons/5 - Le verbe Être par Big E (chanson).mp3',
    downloadFilename: '5 - Le verbe Être par Big E (chanson).mp3',
    sizeMB: 9.3,
  },
  {
    id: 'pack-song-6',
    title: '6. Les verbes Valoir, Vouloir, Pouvoir (Chanson)',
    category: 'Chansons',
    character: 'Les Sœurs Miroir',
    audioUrl: '/audio/pack/chansons/6 - Les verbes Valoir, Vouloir, Pouvoir par les soeurs Miroir (chanson).mp3',
    downloadFilename: '6 - Les verbes Valoir, Vouloir, Pouvoir par les soeurs Miroir (chanson).mp3',
    sizeMB: 7.3,
  },
  {
    id: 'pack-song-7',
    title: '7. Le verbe Aller (Chanson)',
    category: 'Chansons',
    character: 'Raoul',
    audioUrl: '/audio/pack/chansons/7 - Le verbe Aller par Raoul (chanson).mp3',
    downloadFilename: '7 - Le verbe Aller par Raoul (chanson).mp3',
    sizeMB: 9.8,
  },

  // --- CONTE ---
  {
    id: 'pack-story-1',
    title: '1. Prologue (Conte)',
    category: 'Conte',
    character: 'Introduction au royaume',
    audioUrl: '/audio/Chap 0 -  Introduction.mp3',
    downloadFilename: '1 - Prologue (conte).mp3',
    sizeMB: 4.4,
  },
  {
    id: 'pack-story-2',
    title: '2. Les verbes en ER (Conte)',
    category: 'Conte',
    character: 'Madame Javel',
    audioUrl: '/audio/Chap 1 - Mme Javel.mp3',
    downloadFilename: '2 - Les verbes en ER par Madame Javel (conte).mp3',
    sizeMB: 8.7,
  },
  {
    id: 'pack-story-3',
    title: '3. Les verbes en DRE (Conte)',
    category: 'Conte',
    character: 'Justin Chandelle',
    audioUrl: '/audio/Chap 2 - Justin Chandelle.mp3',
    downloadFilename: '3 - Les verbes en DRE par Justin Chandelle (conte).mp3',
    sizeMB: 7.9,
  },
  {
    id: 'pack-story-4',
    title: '4. Les verbes en IR, OIR, RE, INDRE et SOUDRE (Conte)',
    category: 'Conte',
    character: 'Gaby',
    audioUrl: '/audio/Chap 3 - Gaby.mp3',
    downloadFilename: '4 - Les verbes en IR, OIR, RE, INDRE et SOUDRE par Gaby (conte).mp3',
    sizeMB: 9.6,
  },
  {
    id: 'pack-story-5',
    title: '5. Entracte (Conte)',
    category: 'Conte',
    character: 'Intermède sonore',
    audioUrl: '/audio/Chap 3b - Intermède.mp3',
    downloadFilename: '5 - Entracte (conte).mp3',
    sizeMB: 2.2,
  },
  {
    id: 'pack-story-6',
    title: '6. Le verbe Avoir & Le verbe Être (Conte)',
    category: 'Conte',
    character: 'Mister A & Big E',
    audioUrl: '/audio/Chap 4 - Big E et Mister A.mp3',
    downloadFilename: '6 - Le verbe Avoir par Mister A et le verbe Être par Big E (conte).mp3',
    sizeMB: 9.7,
  },
  {
    id: 'pack-story-7',
    title: '7. Les verbes Valoir, Vouloir, Pouvoir (Conte)',
    category: 'Conte',
    character: 'Les Sœurs Miroir',
    audioUrl: '/audio/Chap 5 - Sœurs Miroir.mp3',
    downloadFilename: '7 - Les verbes Valoir, Vouloir, Pouvoir par les soeurs Miroir (conte).mp3',
    sizeMB: 7.4,
  },
  {
    id: 'pack-story-8',
    title: '8. Le verbe Aller (Conte)',
    category: 'Conte',
    character: 'Raoul',
    audioUrl: '/audio/Chap 6 - Raoul.mp3',
    downloadFilename: '8 - Le verbe Aller par Raoul (conte).mp3',
    sizeMB: 9.8,
  },
  {
    id: 'pack-story-9',
    title: '9. Finale (Conte)',
    category: 'Conte',
    character: 'Conclusion du Conjugarium',
    audioUrl: '/audio/Chap 7 - Conclusion.mp3',
    downloadFilename: '9 - Finale (conte).mp3',
    sizeMB: 3.1,
  },
];
