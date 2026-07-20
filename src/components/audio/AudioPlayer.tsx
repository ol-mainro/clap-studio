import { useState, useRef } from 'react';
import ReactPlayer from 'react-player';
import { Play, Pause, X, SpeakerHigh, SpeakerLow, SpeakerSlash } from '@phosphor-icons/react';
import { useAudio } from '../../context/AudioContext';
import { trackNames } from '../../data/trackNames';
import './AudioPlayer.css';

export const AudioPlayer = () => {
  const { currentTrack, isPlaying, togglePlay, pauseTrack } = useAudio();
  const [played, setPlayed] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [seeking, setSeeking] = useState(false);
  const playerRef = useRef<HTMLVideoElement>(null);

  if (!currentTrack) return null;

  const handleSeekChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPlayed(parseFloat(e.target.value));
  };

  const handleSeekMouseDown = () => {
    setSeeking(true);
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
        setPlayed(el.currentTime / el.duration);
      }
    }
  };

  return (
    <div className='audio-player-fixed'>
      <div className='player-content'>
        <div className='track-info' onClick={togglePlay} style={{ cursor: 'pointer' }}>
          <h4 className='player-title'>{trackNames[currentTrack.audioUrl]?.title ?? currentTrack.title}</h4>
          <span className='player-category'>{currentTrack.category}</span>
        </div>

        <div className='player-controls'>
          <button className='play-pause-btn' onClick={togglePlay} aria-label={isPlaying ? 'Pause' : 'Play'}>
            {isPlaying ? <Pause size={32} weight='fill' /> : <Play size={32} weight='fill' />}
          </button>

          <input
            className='progress-slider'
            type='range' min={0} max={0.999999} step='any'
            value={played}
            onMouseDown={handleSeekMouseDown}
            onChange={handleSeekChange}
            onMouseUp={handleSeekMouseUp}
            onTouchStart={handleSeekMouseDown}
            onTouchEnd={handleSeekTouchEnd}
          />
        </div>

        <div className='volume-controls'>
          {volume === 0 ? <SpeakerSlash size={24} /> : volume < 0.5 ? <SpeakerLow size={24} /> : <SpeakerHigh size={24} />}
          <input
            className='volume-slider'
            type='range' min={0} max={1} step='any'
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
          />
        </div>

        <button className='close-player' onClick={pauseTrack} aria-label='Close player'>
          <X size={24} />
        </button>
      </div>

      <ReactPlayer
        ref={playerRef}
        src={currentTrack.audioUrl}
        playing={isPlaying}
        volume={volume}
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => pauseTrack()}
        width='0'
        height='0'
      />
    </div>
  );
};
