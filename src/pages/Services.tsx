import { motion } from 'framer-motion';
import { PencilLine, Microphone, PlayCircle, MusicNotes, Waves } from '@phosphor-icons/react';
import './Services.css';

const services = [
  {
    id: 1,
    title: 'Écriture & Scénarisation',
    description: 'Création de contes originaux, écriture de dialogues percutants et saynètes sur-mesure.',
    icon: <PencilLine size={48} weight='light' />
  },
  {
    id: 2,
    title: 'Enregistrement & Casting',
    description: 'Direction d\'acteurs spécialisés jeunesse pour donner vie à vos personnages avec justesse.',
    icon: <Microphone size={48} weight='light' />
  },
  {
    id: 3,
    title: 'Réalisation & Montage',
    description: 'Un montage professionnel pour un rythme parfait, adapté à l\'attention des plus jeunes.',
    icon: <PlayCircle size={48} weight='light' />
  },
  {
    id: 4,
    title: 'Design Sonore & Mixage',
    description: 'Création d\'ambiances, bruitages et mixage haute fidélité pour une immersion totale.',
    icon: <Waves size={48} weight='light' />
  },
  {
    id: 5,
    title: 'Composition Musicale',
    description: 'Chansons originales et génériques qui restent en tête (pour les bonnes raisons !).',
    icon: <MusicNotes size={48} weight='light' />
  }
];

export const Services = () => {
  return (
    <div className='services-page'>
      <header className='services-header'>
        <h1>L'Atelier du Son</h1>
        <p>Un savoir-faire de A à Z pour vos projets audios jeunesse.</p>
      </header>

      <div className='services-grid'>
        {services.map((service, index) => (
          <motion.div 
            key={service.id}
            className='service-card'
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <div className='service-icon'>{service.icon}</div>
            <h3 className='service-title'>{service.title}</h3>
            <p className='service-description'>{service.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
