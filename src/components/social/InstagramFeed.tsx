import { motion } from 'framer-motion';
import { InstagramLogo } from '@phosphor-icons/react';
import './InstagramFeed.css';

export const InstagramFeed = () => {
  const placeholders = [1, 2, 3, 4];

  return (
    <section className='instagram-section'>
      <div className='insta-header'>
        <InstagramLogo size={48} weight='light' />
        <h2>Insta-Clap</h2>
        <p>Suivez nos coulisses et nos dernières créations.</p>
      </div>

      <div className='insta-grid'>
        {placeholders.map((id) => (
          <motion.div 
            key={id}
            className='insta-item-placeholder'
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            <div className='insta-overlay'>
              <InstagramLogo size={32} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className='insta-footer'>
        <a href='https://instagram.com' target='_blank' rel='noopener noreferrer' className='btn btn-secondary'>
          Voir sur Instagram
        </a>
      </div>
    </section>
  );
};
