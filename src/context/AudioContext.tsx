import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { Project } from '../data/projects';

interface AudioContextType {
  currentTrack: Project | null;
  isPlaying: boolean;
  playTrack: (track: Project) => void;
  togglePlay: () => void;
  pauseTrack: () => void;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export const AudioProvider = ({ children }: { children: ReactNode }) => {
  const [currentTrack, setCurrentTrack] = useState<Project | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const playTrack = (track: Project) => {
    if (currentTrack?.id === track.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentTrack(track);
      setIsPlaying(true);
    }
  };

  const togglePlay = () => setIsPlaying(!isPlaying);
  const pauseTrack = () => setIsPlaying(false);

  return (
    <AudioContext.Provider value={{ currentTrack, isPlaying, playTrack, togglePlay, pauseTrack }}>
      {children}
    </AudioContext.Provider>
  );
};

export const useAudio = () => {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within an AudioProvider');
  }
  return context;
};
