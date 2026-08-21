import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
  FileAudio,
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
      setErrorMsg('Mot de passe incorrect. Veuillez réespérer ou contacter l\'administrateur.');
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
    <div className="pack-page">
      <AnimatePresence mode="wait">
        {!isAuthenticated ? (
          // ================= LOCKED AUTH GATE =================
          <motion.div
            key="auth-gate"
            className="auth-container"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
          >
            <div className="auth-card">
              <div className="auth-icon-wrapper">
                <LockKey size={48} weight="duotone" className="auth-lock-icon" />
              </div>
              <span className="auth-badge">Espace Privé</span>
              <h1 className="auth-title">Pack MP3 - Le Conjugarium</h1>
              <p className="auth-subtitle">
                Cet espace est réservé au téléchargement et à l’écoute du pack complet des pistes audio du Conjugarium.
              </p>

              <form onSubmit={handleLogin} className="auth-form">
                <div className="input-field-container">
                  <Key size={20} className="input-icon" />
                  <input
                    type="password"
                    placeholder="Saisissez votre mot de passe d'accès"
                    value={passwordInput}
                    onChange={(e) => {
                      setPasswordInput(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    className="auth-input"
                    autoFocus
                  />
                </div>

                {errorMsg && (
                  <motion.p
                    className="auth-error"
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    {errorMsg}
                  </motion.p>
                )}

                <button type="submit" className="auth-submit-btn">
                  Accéder à l'explorateur
                </button>
              </form>

              <div className="auth-footer-note">
                <p>💡 Mot de passe modifiable à tout moment dans la configuration du site.</p>
              </div>
            </div>
          </motion.div>
        ) : (
          // ================= UNLOCKED EXPLORER =================
          <motion.div
            key="pack-explorer"
            className="explorer-container"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
          >
            <header className="explorer-header">
              <div className="explorer-header-info">
                <div className="explorer-badges">
                  <span className="badge-tag">Clap ! Studio</span>
                  <span className="badge-status">
                    <CheckCircle size={14} weight="fill" /> Accès Autorisé
                  </span>
                </div>
                <h1 className="explorer-title">Explorateur Pack MP3</h1>
                <p className="explorer-subtitle">
                  Téléchargez l'intégralité de l'archive ZIP ou parcourez et écoutez chaque fichier MP3 individuellement.
                </p>
              </div>

              <button onClick={handleLogout} className="logout-btn" title="Verrouiller l'accès">
                <SignOut size={18} />
                <span>Déconnexion</span>
              </button>
            </header>

            {/* HERO ZIP DOWNLOAD CARD */}
            <div className="zip-hero-card">
              <div className="zip-hero-content">
                <div className="zip-hero-icon">
                  <FolderSimple size={52} weight="duotone" />
                </div>
                <div className="zip-hero-details">
                  <h2>Archive Complète MP3 (.ZIP)</h2>
                  <p>
                    Contient l'ensemble des 17 pistes audio : Le conte au complet, toutes les chansons et la version intégrale.
                  </p>
                  <div className="zip-meta-pills">
                    <span className="pill">Taille : {PACK_ZIP_SIZE}</span>
                    <span className="pill">17 Fichiers MP3</span>
                    <span className="pill">Haute Qualité (320 kbps)</span>
                  </div>
                </div>
              </div>

              <a
                href={PACK_ZIP_URL}
                download="conjugarium-pack-mp3.zip"
                className="zip-download-btn"
              >
                <DownloadSimple size={24} weight="bold" />
                <span>Télécharger le Pack Complet ({PACK_ZIP_SIZE})</span>
              </a>
            </div>

            {/* CONTROLS BAR: SEARCH & CATEGORY FILTERS */}
            <div className="explorer-controls">
              <div className="search-bar">
                <MagnifyingGlass size={20} className="search-icon" />
                <input
                  type="text"
                  placeholder="Rechercher une chanson, un conte, un personnage..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="search-input"
                />
              </div>

              <div className="category-filters">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`filter-chip ${selectedCategory === cat ? 'filter-chip--active' : ''}`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* TRACK LIST EXPLORER */}
            <div className="tracks-explorer">
              <div className="tracks-header-count">
                <span>{filteredTracks.length} fichier(s) disponible(s)</span>
              </div>

              <ul className="tracks-list">
                {filteredTracks.map((track, idx) => {
                  const isActive = currentTrack?.id === track.id;
                  const isCurrentlyPlaying = isActive && isPlaying;

                  // Map to Project interface for AudioContext player
                  const projectTrack: Project = {
                    id: track.id,
                    title: track.title,
                    category: track.category === 'Chansons' ? 'Chansons' : 'Contes',
                    description: track.character || '',
                    audioUrl: track.audioUrl,
                  };

                  return (
                    <motion.li
                      key={track.id}
                      className={`track-item ${isActive ? 'track-item--active' : ''}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03, duration: 0.2 }}
                    >
                      <div className="track-icon-col">
                        <FileAudio size={24} className="track-file-icon" />
                      </div>

                      <div className="track-info-col">
                        <div className="track-title-row">
                          <h3 className="track-title">{track.title}</h3>
                          <span className="track-category-tag">{track.category}</span>
                        </div>
                        {track.character && (
                          <p className="track-character">{track.character}</p>
                        )}
                        <div className="track-meta">
                          <span>{track.sizeMB} Mo</span>
                          <span>•</span>
                          <span>Format MP3</span>
                        </div>
                      </div>

                      <div className="track-actions-col">
                        <button
                          onClick={() => playTrack(projectTrack)}
                          className={`play-btn ${isCurrentlyPlaying ? 'play-btn--playing' : ''}`}
                          title={isCurrentlyPlaying ? 'Pause' : 'Écouter'}
                        >
                          {isCurrentlyPlaying ? (
                            <Pause size={20} weight="fill" />
                          ) : (
                            <Play size={20} weight="fill" />
                          )}
                          <span>{isCurrentlyPlaying ? 'Pause' : 'Écouter'}</span>
                        </button>

                        <a
                          href={track.audioUrl}
                          download={track.downloadFilename}
                          className="single-download-btn"
                          title={`Télécharger ${track.title}`}
                        >
                          <DownloadSimple size={20} />
                          <span>Télécharger</span>
                        </a>
                      </div>
                    </motion.li>
                  );
                })}

                {filteredTracks.length === 0 && (
                  <div className="empty-results">
                    <MusicNote size={40} weight="thin" />
                    <p>Aucun fichier audio ne correspond à votre recherche.</p>
                  </div>
                )}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
