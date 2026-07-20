import { motion } from 'framer-motion';
import { Play, Pause, MusicNote } from '@phosphor-icons/react';
import { useAudio } from '../context/AudioContext';
import type { Project } from '../data/projects';
import './Conjugarium.css';

const episodes: Project[] = [
  {
    id: 'conj-0',
    title: 'Introduction',
    category: 'Contes',
    description: 'Bienvenue au Conjugarium ! Le point de départ de notre épopée sonore pour dompter les verbes.',
    audioUrl: '/audio/Conjugarium - 0 - Introduction.m4a',
  },
  {
    id: 'conj-1',
    title: 'Mme Javel',
    category: 'Contes',
    description: 'Rencontrez Mme Javel, un personnage haut en couleurs qui rend les règles de français inoubliables.',
    audioUrl: '/audio/Conjugarium - 1 - Mme Javel_ok .m4a',
  },
  {
    id: 'conj-2',
    title: 'Justine Chandelle',
    category: 'Contes',
    description: 'Justine vous éclaire sur les mystères du futur. Une leçon de conjugaison qui brille par son humour.',
    audioUrl: '/audio/Conjugarium - 2 - Justine chandelle.m4a',
  },
  {
    id: 'conj-3',
    title: 'Gaby',
    category: 'Contes',
    description: 'Gaby entre en scène et bouscule les règles avec style.',
    audioUrl: '/audio/Conjugarium - 3 - Gaby.m4a',
  },
  {
    id: 'conj-3b',
    title: 'Intermède',
    category: 'Contes',
    description: 'Une pause musicale au cœur de l\'aventure.',
    audioUrl: '/audio/Conjugarium - 3b - Intermède.m4a',
  },
  {
    id: 'conj-4',
    title: 'Big Et et Mr A',
    category: 'Contes',
    description: 'La rencontre entre deux forces grammaticales opposées.',
    audioUrl: '/audio/Conjugarium - 4 - Big Et et Mr A.m4a',
  },
  {
    id: 'conj-5',
    title: 'Sœurs Miroirs',
    category: 'Contes',
    description: 'Le reflet des verbes irréguliers à travers deux personnages mystérieux.',
    audioUrl: '/audio/Conjugarium - 5 -Sœurs Miroirs.m4a',
  },
  {
    id: 'conj-6',
    title: 'Raoul',
    category: 'Contes',
    description: 'Raoul, le gardien du présent, révèle les secrets de la conjugaison.',
    audioUrl: '/audio/Conjugarium - 6 - Raoul.m4a',
  },
  {
    id: 'conj-7',
    title: 'Conclusion',
    category: 'Contes',
    description: 'Le voyage s\'achève. Les verbes sont domptés.',
    audioUrl: '/audio/Conjugarium - 7 - Conclusion.m4a',
  },
];

export const Conjugarium = () => {
  const { currentTrack, isPlaying, playTrack } = useAudio();

  return (
    <div className="conjugarium-page">
      <header className="conjugarium-header">
        <div className="conjugarium-header-inner">
          <span className="conjugarium-tag">Clap ! Original</span>
          <h1 className="conjugarium-title">Le Conjugarium</h1>
          <p className="conjugarium-subtitle">
            Un univers où la grammaire devient une aventure sonore.
            <br />
            Dompter les verbes, un épisode à la fois.
          </p>
        </div>
      </header>

      <main className="playlist-container">
        <ul className="playlist">
          {episodes.map((ep, index) => {
            const isActive = currentTrack?.id === ep.id;
            const isCurrentlyPlaying = isActive && isPlaying;

            return (
              <motion.li
                key={ep.id}
                className={`playlist-item ${isActive ? 'playlist-item--active' : ''}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
              >
                <div className="episode-number">
                  {isActive ? (
                    <MusicNote
                      size={20}
                      weight="fill"
                      className={`playing-icon ${isCurrentlyPlaying ? 'playing-icon--animate' : ''}`}
                    />
                  ) : (
                    <span>{index + 1}</span>
                  )}
                </div>

                <div className="episode-info">
                  <h3 className="episode-title">{ep.title}</h3>
                  <p className="episode-description">{ep.description}</p>
                </div>

                <button
                  className="episode-play-btn"
                  onClick={() => playTrack(ep)}
                  aria-label={isCurrentlyPlaying ? `Pause ${ep.title}` : `Écouter ${ep.title}`}
                >
                  {isCurrentlyPlaying
                    ? <Pause size={28} weight="fill" />
                    : <Play size={28} weight="fill" />}
                </button>
              </motion.li>
            );
          })}
        </ul>
      </main>
    </div>
  );
};
