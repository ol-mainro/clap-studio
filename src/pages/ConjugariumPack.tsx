import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  LockKey,
  DownloadSimple,
  Play,
  Pause,
  MusicNote,
  MagnifyingGlass,
  CheckCircle,
  SignOut,
  FolderSimple,
  Key,
} from '@phosphor-icons/react';
import { validatePackPassword } from '../config/passwords';
import { PACK_TRACKS, PACK_ZIP_URL, PACK_ZIP_SIZE } from '../data/conjugariumPackData';
import { useAudio } from '../context/AudioContext';
import { WaveDrips } from '../components/WaveDrips';
import type { Project } from '../data/projects';
import './ConjugariumPack.css';

const AUTH_STORAGE_KEY = 'conjugarium_pack_unlocked';

const ClapLogo = ({ size = 90 }: { size?: number }) => (
  <img src="/images/clap-logo.png" alt="Clap !" width={size} height={size} style={{ display: 'block' }} />
);

export const ConjugariumPack = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [passwordInput, setPasswordInput] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('Tous');

  const { currentTrack, isPlaying, playTrack } = useAudio();

  // Check existing session auth state on mount
  useEffect(() => {
    const storedAuth = sessionStorage.getItem(AUTH_STORAGE_KEY);
    if (storedAuth === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (validatePackPassword(passwordInput)) {
      setIsAuthenticated(true);
      setErrorMsg('');
      sessionStorage.setItem(AUTH_STORAGE_KEY, 'true');
    } else {
      setErrorMsg('Mot de passe incorrect. Veuillez réessayer ou contacter l’administrateur.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setPasswordInput('');
    sessionStorage.removeItem(AUTH_STORAGE_KEY);
  };

  const filteredTracks = PACK_TRACKS.filter((track) => {
    const matchesCategory =
      selectedCategory === 'Tous' || track.category === selectedCategory;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      track.title.toLowerCase().includes(query) ||
      (track.character && track.character.toLowerCase().includes(query)) ||
      track.category.toLowerCase().includes(query);
    return matchesCategory && matchesSearch;
  });

  const categories = ['Tous', 'Version Intégrale', 'Chansons', 'Conte'];

  return (
    <div className="pack-page-root">
      {/* ── Header ── */}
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

      {/* ── Content Section (Navy #0D1B2E) ── */}
      <main className="content-section">
        <div className="content-inner">
          {!isAuthenticated ? (
            // ================= LOCKED AUTH GATE =================
            <div className="auth-card">
              <div className="auth-icon-circle">
                <LockKey size={40} weight="fill" />
              </div>
              <span className="project-badge">Espace Privé</span>
              <h1 className="auth-heading">Pack MP3 — Le Conjugarium</h1>
              <p className="auth-description">
                Cet espace est réservé au téléchargement du pack audio complet et à l’écoute des pistes du Conjugarium.
              </p>

              <form onSubmit={handleLogin} className="auth-form-minisite">
                <div className="auth-input-wrapper">
                  <Key size={20} className="auth-key-icon" />
                  <input
                    type="password"
                    placeholder="Entrez votre mot de passe d'accès"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    className="auth-input-field"
                    autoFocus
                  />
                </div>

                {errorMsg && <p className="auth-error-msg">{errorMsg}</p>}

                <button type="submit" className="auth-button">
                  Déverrouiller l'accès
                </button>
              </form>

              <div className="auth-back-link">
                <Link to="/conjugarium">← Retour à la page Le Conjugarium</Link>
              </div>
            </div>
          ) : (
            // ================= UNLOCKED EXPLORER =================
            <>
              <div className="project-hero">
                <img
                  src="/images/pochette-carre.jpeg"
                  alt="Le Conjugarium — couverture"
                  className="project-cover"
                />
                <div className="project-info">
                  <div className="hero-top-badges">
                    <span className="project-badge">Pack MP3 Exclusif</span>
                    <span className="auth-verified-badge">
                      <CheckCircle size={14} weight="fill" /> Accès Autorisé
                    </span>
                    <button onClick={handleLogout} className="logout-button" title="Verrouiller la session">
                      <SignOut size={16} /> Déconnexion
                    </button>
                  </div>
                  <h1 className="project-title">Pack MP3 — Le Conjugarium</h1>
                  <p className="project-desc">
                    Téléchargez l'intégralité du pack (17 fichiers MP3) ou explorez, écoutez et téléchargez chaque titre individuellement.
                  </p>
                </div>
              </div>

              {/* ── ZIP HERO CARD ── */}
              <div className="zip-banner-card">
                <div className="zip-banner-left">
                  <div className="zip-banner-icon">
                    <FolderSimple size={44} weight="fill" />
                  </div>
                  <div>
                    <h3 className="zip-banner-title">Archive Complète MP3 (.ZIP)</h3>
                    <p className="zip-banner-subtitle">
                      17 pistes audio haute fidélité (conte intégral, chapitres & chansons).
                    </p>
                  </div>
                </div>

                <a
                  href={PACK_ZIP_URL}
                  download="conjugarium-pack-mp3.zip"
                  className="download-link download-link--large"
                >
                  <DownloadSimple size={22} weight="bold" />
                  <span>Télécharger tout le Pack ({PACK_ZIP_SIZE})</span>
                </a>
              </div>

              {/* ── CONTROLS: SEARCH & CATEGORIES ── */}
              <div className="explorer-controls-bar">
                <div className="search-box">
                  <MagnifyingGlass size={18} className="search-icon" />
                  <input
                    type="text"
                    placeholder="Rechercher une chanson, un conte, un verbe..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="search-input-field"
                  />
                </div>

                <div className="category-pill-group">
                  {categories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`cat-pill ${selectedCategory === cat ? 'cat-pill--active' : ''}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* ── TRACKS PLAYLIST ── */}
              <ul className="playlist">
                {filteredTracks.map((track, idx) => {
                  const isActive = currentTrack?.id === track.id;
                  const playing = isActive && isPlaying;

                  const projectTrack: Project = {
                    id: track.id,
                    title: track.title,
                    category: track.category === 'Chansons' ? 'Chansons' : 'Contes',
                    description: track.character || '',
                    audioUrl: track.audioUrl,
                  };

                  return (
                    <li
                      key={track.id}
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
                        <div className="row-title-row">
                          <span className="row-title">{track.title}</span>
                          <span className="row-badge">{track.category}</span>
                        </div>
                        <span className="row-desc">
                          {track.character ? `${track.character} • ` : ''}{track.sizeMB} Mo • MP3
                        </span>
                      </div>

                      <div className="row-actions-group">
                        <button
                          className="row-play-btn"
                          onClick={() => playTrack(projectTrack)}
                          aria-label={playing ? `Pause — ${track.title}` : `Écouter — ${track.title}`}
                          title={playing ? 'Pause' : 'Écouter'}
                        >
                          {playing ? (
                            <Pause size={22} weight="fill" />
                          ) : (
                            <Play size={22} weight="fill" />
                          )}
                        </button>

                        <a
                          href={track.audioUrl}
                          download={track.downloadFilename}
                          className="row-download-btn"
                          title={`Télécharger ${track.title}`}
                        >
                          <DownloadSimple size={20} weight="bold" />
                        </a>
                      </div>
                    </li>
                  );
                })}
              </ul>

              {filteredTracks.length === 0 && (
                <div className="empty-state">
                  <p>Aucun fichier ne correspond à votre recherche.</p>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <WaveDrips color="#FFFFFF" bgColor="#0D1B2E" />

      {/* ── About Section ── */}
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

      {/* ── Footer ── */}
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
