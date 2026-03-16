export interface Project {
  id: string;
  title: string;
  category: 'Podcasts' | 'Contes' | 'Chansons' | 'Institutionnel';
  description: string;
  thumbnail?: string;
  audioUrl: string;
}

export const projects: Project[] = [
  {
    id: 'conjugarium',
    title: 'Le Conjugarium',
    category: 'Contes',
    description: 'Apprivoiser les verbes par l\u2019aventure sonore. (Ludique / Entraînant)',
    thumbnail: '/images/conjugarium.avif',
    audioUrl: '/audio/Conjugarium - 0 - Introduction.m4a'
  },
  {
    id: 'surhumains',
    title: 'Surhumains',
    category: 'Podcasts',
    description: 'Documentaire sonore sur les capacités extraordinaires de l\u2019humain. (Immersif / Organique)',
    thumbnail: '/images/surhumains.avif',
    audioUrl: 'https://soundcloud.com/clapeditions/surhumains-extrait'
  },
  {
    id: 'affabulapolis',
    title: 'Affabulapolis',
    category: 'Contes',
    description: 'Bienvenue dans la ville où les histoires se croisent. (Fantaisiste / Fiction)',
    thumbnail: '/images/affabulapolis.avif',
    audioUrl: '/audio/Affabulapolis, les chansons - table de 1.mp3'
  },
  {
    id: 'abc-podcast',
    title: 'Drôle d\u2019ABC',
    category: 'Podcasts',
    description: 'Un abécédaire vivant et chantant. (Joyeux / Pédagogique)',
    thumbnail: '/images/abc-podcast.avif',
    audioUrl: '/audio/ABC-Integral.mp3'
  },
  {
    id: 'mini-max',
    title: 'Les Voyages de Mini Max',
    category: 'Contes',
    description: 'Éveil et découverte du monde pour les petits. (Doux / Voyage)',
    thumbnail: '/images/mini-max.avif',
    audioUrl: 'https://soundcloud.com/clapeditions/mini-max-extrait'
  },
  {
    id: 'comment-sait-on',
    title: 'Comment sait-on ?',
    category: 'Institutionnel',
    description: 'La vulgarisation scientifique par le son. (Clair / Stimulant)',
    audioUrl: 'https://soundcloud.com/clapeditions/comment-sait-on-extrait'
  }
];
