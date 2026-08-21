import { Link } from 'react-router-dom';
import { Play, Pause, MusicNote, DownloadSimple, LockKey } from '@phosphor-icons/react';
import { useAudio } from '../context/AudioContext';
import { trackNames } from '../data/trackNames';
import { WaveDrips } from '../components/WaveDrips';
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

const ClapLogo = ({ size = 90 }: { size?: number }) => (
  <img src="/images/clap-logo.png" alt="Clap !" width={size} height={size} style={{ display: 'block' }} />
);

export const Conjugarium = () => {
  const { currentTrack, isPlaying, playTrack } = useAudio();

  return (
    <div className="page-root">
      <header className="site-header">
        <Link to="/" style={{ textDecoration: 'none' }}>
          <ClapLogo size={90} />
        </Link>
        <p className="site-tagline">
          Aventures audio & podcasts<br />
          <span className="site-tagline-accent">pour les enfants</span>
        </p>
      </header>

      <WaveDrips color="#0D1B2E" bgColor="#FFFFFF" />

      <main className="content-section">
        <div className="content-inner">
          <div className="project-hero">
            <img
              src="/images/pochette-carre.jpeg"
              alt="Le Conjugarium — couverture"
              className="project-cover"
            />
            <div className="project-info">
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center', flexWrap: 'wrap' }}>
                <span className="project-badge">Clap ! Original</span>
                <Link
                  to="/conjugarium/pack"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    background: 'rgba(255, 209, 0, 0.15)',
                    border: '1px solid #ffd100',
                    borderRadius: '50px',
                    color: '#ffd100',
                    fontSize: '0.72rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    padding: '4px 14px',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                >
                  <LockKey size={14} weight="fill" />
                  <span>Espace Pack MP3</span>
                </Link>
              </div>
              <h1 className="project-title">Le Conjugarium</h1>
              <p className="project-desc">
                Avec Bertille, Nono et Ali, découvrez un monde fascinant où la conjugaison est une affaire de musique !
              </p>
            </div>
          </div>

          <ul className="playlist">
            {episodes.map((ep, idx) => {
              const isActive = currentTrack?.id === ep.id;
              const playing = isActive && isPlaying;
              return (
                <li
                  key={ep.id}
                  className={`playlist-row${isActive ? ' playlist-row--active' : ''}`}
                >
                  <div className="row-num">
                    {isActive ? (
                      <MusicNote size={18} weight="fill" className={playing ? 'icon-pulse' : ''} />
                    ) : (
                      <span>{idx + 1}</span>
                    )}
                  </div>

                  <div className="row-info">
                    <span className="row-title">{trackNames[ep.audioUrl]?.title ?? ep.title}</span>
                    <span className="row-desc">{trackNames[ep.audioUrl]?.description ?? ep.description}</span>
                  </div>

                  <button
                    className="row-play-btn"
                    onClick={() => playTrack(ep)}
                    aria-label={playing ? `Pause — ${ep.title}` : `Écouter — ${ep.title}`}
                  >
                    {playing ? (
                      <Pause size={22} weight="fill" />
                    ) : (
                      <Play size={22} weight="fill" />
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', margin: '1.5rem auto 2rem' }}>
            <a
              href="/audio/Conjugarium - l'intégrale.mp3"
              download
              className="download-link"
            >
              <DownloadSimple size={20} weight="bold" />
              Télécharger l'album en intégralité
            </a>

            <Link
              to="/conjugarium/pack"
              className="download-link"
              style={{ background: '#162235', color: '#ffd100', border: '1px solid #ffd100' }}
            >
              <LockKey size={20} weight="bold" />
              Accéder au Pack Complet MP3 (.ZIP)
            </Link>
          </div>
        </div>
      </main>

      <WaveDrips color="#FFFFFF" bgColor="#0D1B2E" />

      <section className="about-section">
        <div className="about-inner">
          <h2 className="about-title">
            La Conjugaison en <span className="about-highlight">BD</span><br />
            et en Musique&nbsp;!
          </h2>
          <p className="about-text">
            Vous avez remarqué comme les enfants retiennent facilement les chansons qu'ils aiment&nbsp;? Et si la conjugaison devenait aussi simple et amusante à mémoriser&nbsp;?
          </p>
          <p className="about-text">
            C'est exactement ce que propose <strong>Bienvenue au Conjugarium</strong>, une bande dessinée qui révolutionne l'apprentissage des conjugaisons à travers un conte musical rempli d'humour et de fantaisie.
          </p>
          <p className="about-text">
            Imaginez un univers décalé, un peu à la manière de <em>Charlie et la chocolaterie</em>, où vous visiterez une fabrique extraordinaire&nbsp;: le Conjugarium. Avec Bertille, Nono et Ali, vous découvrirez un monde fascinant où la conjugaison est une affaire de musique&nbsp;!
          </p>
          <p className="about-text">
            Le résultat&nbsp;? Une méthode irrésistible qui permet de maîtriser ces redoutables conjugaisons, une bonne fois pour toutes&nbsp;!
          </p>
        </div>
      </section>

      <WaveDrips color="#FFD100" bgColor="#FFFFFF" />

      <footer className="site-footer">
        <ClapLogo size={72} />
        <p className="footer-tagline">Studio de création audio<br /><em>pour la jeunesse</em></p>
        <a href="mailto:clapeditions@gmail.com" className="footer-contact">
          clapeditions@gmail.com
        </a>
        <p className="footer-legal">© Clap ! Studio — tous droits réservés</p>
      </footer>
    </div>
  );
};
