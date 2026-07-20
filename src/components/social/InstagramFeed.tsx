import { motion } from 'framer-motion';
import { InstagramLogo } from '@phosphor-icons/react';
import './InstagramFeed.css';

const IMAGES_BASE_PATH = '/social';

export const InstagramFeed = () => {
  const instaPosts = [
    { id: 'CuSAZW8N2bb', author: '@maisquefaitlamaitresse', label: 'Découverte en classe', image: `${IMAGES_BASE_PATH}/maisquefaitlamaitresse.jpg` },
    { id: 'CqTS9_ZoE96', author: '@lutinbazar', label: 'Affabulapolis qui cartonne !', image: `${IMAGES_BASE_PATH}/lutinbazar.jpg` },
    { id: 'DF3VxzgPrYG', author: '@petitschapitresetcie', label: 'Chronique du conte musical', image: `${IMAGES_BASE_PATH}/petitschapitresetcie.jpg` },
    { id: 'C490DxjNXZV', author: '@dans.la.classe.de.marion', label: 'Tables de multiplication en livrets', image: `${IMAGES_BASE_PATH}/dans.la.classe.de.marion.jpg` },
  ];

  return (
    <section className='instagram-section'>
      <div className='insta-header'>
        <InstagramLogo size={48} weight='light' />
        <h2>Insta-Clap</h2>
        <p>Affabulapolis : les posts qui font parler d'eux.</p>
      </div>

      <div className='insta-grid'>
        {instaPosts.map((post) => (
          <motion.a 
            key={post.id}
            href={`https://www.instagram.com/p/${post.id}/`}
            target='_blank'
            rel='noopener noreferrer'
            className='insta-item-placeholder'
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}
          >
            <div className='insta-visual-box' style={{ width: '100%', aspectRatio: '1', backgroundColor: '#f0f0f0', borderRadius: '12px', position: 'relative', overflow: 'hidden' }}>
              <img src={post.image} alt={post.label} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              <div className='insta-overlay' style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.25)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', opacity: 0, transition: 'opacity 0.3s' }}
                onMouseEnter={e => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={e => (e.currentTarget.style.opacity = '0')}
              >
                <InstagramLogo size={32} />
                <span className='insta-author' style={{ fontSize: '0.9rem', fontWeight: 'bold' }}>{post.author}</span>
              </div>
            </div>
            <div className='insta-caption' style={{ fontSize: '0.85rem', color: '#666', textAlign: 'center' }}>
              {post.label}
            </div>
          </motion.a>
        ))}
      </div>

      <div className='insta-footer'>
        <a href='https://www.instagram.com/clap.editions/' target='_blank' rel='noopener noreferrer' className='btn btn-secondary'>
          Suivre @clap.editions
        </a>
      </div>
    </section>
  );
};
