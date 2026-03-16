import { motion } from 'framer-motion';
import { InstagramFeed } from '../components/social/InstagramFeed';
import './Home.css';

export const Home = () => {
  return (
    <div className='home-page'>
      <motion.section 
        className='hero'
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <h1 className='hero-title'>Donner une voix à l’imaginaire.</h1>
        <p className='hero-subtitle'>
          Clap Studio conçoit et produit des univers sonores immersifs pour la jeunesse. 
          De l'écriture au mixage, nous transformons vos récits en expériences audio inoubliables.
        </p>
        <div className='hero-ctas'>
          <a href='#portfolio' className='btn btn-primary'>Écouter nos créations</a>
          <a href='#contact' className='btn btn-secondary'>Nous confier votre projet</a>
        </div>
      </motion.section>

      <section className='usp-section'>
        <motion.div 
          className='usp-grid'
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delayChildren: 0.3, staggerChildren: 0.2 }}
        >
          <motion.div className='usp-card' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3>Le sans-écran par excellence</h3>
            <p>Offrez aux enfants une parenthèse créative loin des yeux rivés sur les tablettes.</p>
          </motion.div>
          <motion.div className='usp-card' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3>Émotion et Mémorisation</h3>
            <p>Le son crée un lien intime et durable avec votre public.</p>
          </motion.div>
          <motion.div className='usp-card' initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h3>Expertise inclusive</h3>
            <p>Des contenus pensés pour tous les enfants, portés par l'exigence pédagogique de Clap ! Editions.</p>
          </motion.div>
        </motion.div>
      </section>

      <InstagramFeed />
    </div>
  );
};
