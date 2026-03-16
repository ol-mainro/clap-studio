import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause } from '@phosphor-icons/react';
import { projects } from '../data/projects';
import { useAudio } from '../context/AudioContext';
import './Portfolio.css';

export const Portfolio = () => {
  const [filter, setFilter] = useState('All');
  const { currentTrack, isPlaying, playTrack } = useAudio();

  const categories = ['All', 'Podcasts', 'Contes', 'Chansons', 'Institutionnel'];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div className='portfolio-page'>
      <header className='portfolio-header'>
        <h1>Nos Réalisations</h1>
        <p>Le son au service de l'histoire.</p>
      </header>

      <nav className='filter-nav'>
        {categories.map(cat => (
          <button 
            key={cat} 
            className={`filter-btn ${filter === cat ? 'active' : ''}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </nav>

      <motion.div layout className='project-grid'>
        <AnimatePresence mode='popLayout'>
          {filteredProjects.map(project => (
            <motion.div 
              key={project.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4 }}
              className='project-card'
            >
              <div className='card-thumbnail' style={!project.thumbnail ? { background: 'var(--color-pink-soft)' } : undefined}>
                {project.thumbnail
                  ? <img src={project.thumbnail} alt={project.title} className='thumbnail-img' />
                  : <span className='thumbnail-label'>{project.title[0]}</span>
                }
                <button
                  className='play-overlay-btn'
                  onClick={() => playTrack(project)}
                  aria-label={currentTrack?.id === project.id && isPlaying ? 'Pause' : 'Play'}
                >
                  {currentTrack?.id === project.id && isPlaying
                    ? <Pause size={48} weight='fill' />
                    : <Play size={48} weight='fill' />}
                </button>
              </div>
              <div className='card-content'>
                <span className='card-category'>{project.category}</span>
                <h3 className='card-title'>{project.title}</h3>
                <p className='card-description'>{project.description}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};
