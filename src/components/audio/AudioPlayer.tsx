import { useState, useRef } from 'react';
import ReactPlayer from 'react-player';
import { Play, Pause, SpeakerHigh, SpeakerSlash, X } from '@phosphor-icons/react';
import { useAudio } from '../../context/AudioContext';
import { trackNames } from '../../data/trackNames';
import './AudioPlayer.css';

export const AudioPlayer = () => {
  const { currentTrack, isPlaying, togglePlay, pauseTrack } = useAudio();
  const [played, setPlayed] = useState(0);
  const [duration, setDuration] = useState(0);
  const [seeking, setSeeking] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [muted, setMuted] = useState(false);
  const playerRef = useRef<HTMLVideoElement>(null);

  if (!currentTrack) return null;

  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs === 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const handleSeekMouseDown = () => setSeeking(true);

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlayed(parseFloat(e.target.value));
  };

  const handleSeekMouseUp = (e: React.MouseEvent<HTMLInputElement>) => {
    setSeeking(false);
    const el = playerRef.current;
    if (el && el.duration) {
      el.currentTime = parseFloat((e.target as HTMLInputElement).value) * el.duration;
    }
  };

  const handleSeekTouchEnd = () => {
    setSeeking(false);
    const el = playerRef.current;
    if (el && el.duration) {
      el.currentTime = played * el.duration;
    }
  };

  const handleTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    if (!seeking) {
      const el = e.currentTarget;
      if (el.duration) {
        setDuration(el.duration);
        setPlayed(el.currentTime / el.duration);
      }
    }
  };

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const el = e.currentTarget;
    if (el.duration) {
      setDuration(el.duration);
    }
  };

  return (
    <div className="minisite-player">
      <div className="player-inner">
        <button
          className="player-playbtn"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause' : 'Lecture'}
        >
          {isPlaying ? (
            <Pause size={26} weight="fill" />
          ) : (
            <Play size={26} weight="fill" />
          )}
        </button>

        <div className="player-meta">
          <span
            className="player-track-title"
            onClick={togglePlay}
            style={{ cursor: 'pointer' }}
          >
            {trackNames[currentTrack.audioUrl]?.title ?? currentTrack.title}
          </span>
          <div className="player-progress-row">
            <span className="player-time">{formatTime(played * duration)}</span>
            <input
              className="player-seek"
              type="range"
              min={0}
              max={0.999999}
              step="any"
              value={played}
              onMouseDown={handleSeekMouseDown}
              onChange={handleSeekChange}
              onMouseUp={handleSeekMouseUp}
              onTouchStart={handleSeekMouseDown}
              onTouchEnd={handleSeekTouchEnd}
            />
            <span className="player-time">{formatTime(duration)}</span>
          </div>
        </div>

        <div className="player-side-controls">
          <button
            className="player-icon-btn"
            onClick={() => setMuted((m) => !m)}
            aria-label={muted ? 'Activer le son' : 'Couper le son'}
          >
            {muted || volume === 0 ? (
              <SpeakerSlash size={20} weight="fill" />
            ) : (
              <SpeakerHigh size={20} weight="fill" />
            )}
          </button>
          <input
            className="player-volume"
            type="range"
            min={0}
            max={1}
            step="any"
            value={muted ? 0 : volume}
            onChange={(e) => {
              setVolume(parseFloat(e.target.value));
              setMuted(false);
            }}
          />
          <button
            className="player-icon-btn close-btn"
            onClick={pauseTrack}
            aria-label="Fermer le lecteur"
            title="Fermer"
          >
            <X size={18} weight="bold" />
          </button>
        </div>
      </div>

      <ReactPlayer
        ref={playerRef}
        src={currentTrack.audioUrl}
        playing={isPlaying}
        volume={muted ? 0 : volume}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => pauseTrack()}
        width="0"
        height="0"
      />
    </div>
  );
};
