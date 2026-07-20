import { motion } from 'framer-motion';
import './About.css';

export const About = () => {
  return (
    <div className='about-page'>
      <header className='about-header'>
        <h1>L'ADN Clap</h1>
        <p>L'union du trait et de la voix.</p>
      </header>

      <div className='about-grid'>
        <motion.section 
          className='about-content'
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p>
            Clap Studio est le prolongement sonore de <strong>Clap ! Editions</strong>. 
            Fondée par Claire Rigaud (orthophoniste) et Marie Dortier (illustratrice), 
            notre maison d'édition s'est donné pour mission de mettre l'humour 
            et l'imagination au service des apprentissages.
          </p>
          <p>
            Avec Clap Studio, nous passons de la page à l'oreille. Notre équipe 
            de créateurs sonores, auteurs et ingénieurs du son met son expertise 
            au service des marques, institutions et lieux culturels qui souhaitent 
            s'adresser aux enfants avec intelligence, bienveillance et une touche de magie.
          </p>
          <div className='about-ctas'>
            <a href='https://clapeditions.fr' target='_blank' rel='noopener noreferrer' className='btn btn-secondary'>
              Découvrir Clap ! Editions
            </a>
          </div>
        </motion.section>

        <motion.div 
          className='about-image'
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <img src='/images/about-team.png' alt='Claire Rigaud et Marie Dortier - Clap Studio' className='team-portrait' />
        </motion.div>
      </div>

      <motion.section 
        className='mission-statement'
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <h2>Notre Mission</h2>
        <blockquote>
          "Offrir aux enfants une manière intelligente et magique de s'adresser à eux, 
          en mettant l'exigence pédagogique au cœur de l'émotion sonore."
        </blockquote>
      </motion.section>
    </div>
  );
};
