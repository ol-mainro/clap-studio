import { motion } from 'framer-motion';
import { Play, Pause, MusicNote } from '@phosphor-icons/react';
import { useAudio } from '../context/AudioContext';
import { trackNames } from '../data/trackNames';
import type { Project } from '../data/projects';
import './Conjugarium.css';

const episodes: Project[] = [
  { id: 'conj-0', title: 'Introduction', category: 'Contes', description: '', audioUrl: '/audio/Chap 0 -  Introduction.mp3' },
  { id: 'conj-1', title: 'Mme Javel', category: 'Contes', description: '', audioUrl: '/audio/Chap 1 - Mme Javel.mp3' },
  { id: 'conj-2', title: 'Justin Chandelle', category: 'Contes', description: '', audioUrl: '/audio/Chap 2 - Justin Chandelle.mp3' },
  { id: 'conj-3', title: 'Gaby', category: 'Contes', description: '', audioUrl: '/audio/Chap 3 - Gaby.mp3' },
  { id: 'conj-3b', title: 'Intermède', category: 'Contes', description: '', audioUrl: '/audio/Chap 3b - Intermède.mp3' },
  { id: 'conj-4', title: 'Big E et Mister A', category: 'Contes', description: '', audioUrl: '/audio/Chap 4 - Big E et Mister A.mp3' },
  { id: 'conj-5', title: 'Sœurs Miroir', category: 'Contes', description: '', audioUrl: '/audio/Chap 5 - Sœurs Miroir.mp3' },
  { id: 'conj-6', title: 'Raoul', category: 'Contes', description: '', audioUrl: '/audio/Chap 6 - Raoul.mp3' },
  { id: 'conj-7', title: 'Conclusion', category: 'Contes', description: '', audioUrl: '/audio/Chap 7 - Conclusion.mp3' },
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
            const meta = trackNames[ep.audioUrl];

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
                  <h3 className="episode-title">{meta?.title ?? ep.title}</h3>
                  {meta?.description && <p className="episode-description">{meta.description}</p>}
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
