export interface TrackMeta {
  title: string;
  description?: string;
}

export const trackNames: Record<string, TrackMeta> = {
  "/audio/Conjugarium - l'intégrale.mp3": {
    title: 'Le Conjugarium — Intégrale',
    description: 'L’aventure complète du Conjugarium, de l’introduction à la conclusion.',
  },
  '/audio/Chap 0 -  Introduction.mp3': {
    title: 'L’entrée au Conjugarium',
    description: 'Bienvenue au Conjugarium ! Le point de départ de notre épopée sonore pour dompter les verbes.',
  },
  '/audio/Chap 1 - Mme Javel.mp3': {
    title: 'Chez Mme Javel : les verbes en ER',
    description: 'Rencontrez Mme Javel, autoritaire mais inoubliable.',
  },
  '/audio/Chap 2 - Justin Chandelle.mp3': {
    title: 'Chez Justin Chandelle : les verbes en DRE',
    description: 'Justin a une passion pour lui même. Il faut reconnaître qu’il a du charme',
  },
  '/audio/Chap 3 - Gaby.mp3': {
    title: 'Chez Gaby : IR, OIR, RE, INDRE, SOUDRE',
    description: 'Gaby entre en scène et bouscule les règles.',
  },
  '/audio/Chap 3b - Intermède.mp3': {
    title: 'Vers le bâtiment des verbes spéciaux',
    description: 'Une pause au cœur de l’aventure.',
  },
  '/audio/Chap 4 - Big E et Mister A.mp3': {
    title: 'Chez Big E et Mister A : être et avoir',
    description: 'Ah, l’amour fraternel…',
  },
  '/audio/Chap 5 - Sœurs Miroir.mp3': {
    title: 'Chez les Sœurs Miroir : valoir, vouloir, pouvoir',
    description: 'Maximilien se laisse embarquer par trois séductrices.',
  },
  '/audio/Chap 6 - Raoul.mp3': {
    title: 'Chez Raoul : le verbe aller',
    description: 'Raoul, le gardien du verbe Aller, nous fait s’envoler avec lui.',
  },
  '/audio/Chap 7 - Conclusion.mp3': {
    title: 'Fin de la visite et au-delà',
    description: 'Le voyage s’achève. Pour l’instant ?',
  },
};
