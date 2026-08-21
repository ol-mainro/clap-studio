import { useState, useEffect } from 'react';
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
import type { Project } from '../data/projects';
import './ConjugariumPack.css';

const AUTH_STORAGE_KEY = 'conjugarium_pack_unlocked';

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
      setErrorMsg('Mot de passe incorrect. Veuillez réessayer.');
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
    <div className="pack-standalone-root">
      <main className="pack-main-container">
        <div className="pack-inner-content">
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
    </div>
  );
};
