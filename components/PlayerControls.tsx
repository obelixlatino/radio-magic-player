import React from 'react';
import { PlayIcon, PauseIcon, VolumeUpIcon, VolumeMuteIcon } from './icons';

interface PlayerControlsProps {
  isPlaying: boolean;
  volume: number;
  isMuted: boolean;
  onPlayPause: () => void;
  onVolumeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  onMuteToggle: () => void;
}

export const PlayerControls: React.FC<PlayerControlsProps> = ({
  isPlaying,
  volume,
  isMuted,
  onPlayPause,
  onVolumeChange,
  onMuteToggle,
}) => {
  const volumePercentage = isMuted ? 0 : Math.round(volume * 100);
  const sliderBackground = `linear-gradient(to right, #22d3ee ${volumePercentage}%, #334155 ${volumePercentage}%)`;

  return (
    <div className="w-full max-w-sm p-4 bg-slate-800/50 backdrop-blur-sm rounded-2xl shadow-lg border border-slate-700/50">
      <div className="flex items-center justify-center">
        <button
          onClick={onPlayPause}
          className="p-4 rounded-full bg-cyan-500 text-slate-900 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all duration-300 transform hover:scale-110 shadow-lg shadow-cyan-500/20"
          aria-label={isPlaying ? 'Pausa' : 'Riproduci'}
        >
          {isPlaying ? <PauseIcon className="w-10 h-10" /> : <PlayIcon className="w-10 h-10" />}
        </button>
      </div>
      <div className="flex items-center gap-4 mt-4">
        <button 
          onClick={onMuteToggle} 
          className="text-slate-300 hover:text-white transition-colors"
          aria-label={isMuted ? 'Riattiva audio' : 'Muto'}
        >
          {isMuted || volume === 0 ? <VolumeMuteIcon className="w-6 h-6" /> : <VolumeUpIcon className="w-6 h-6" />}
        </button>
        <div className="flex-1 group flex items-center">
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={isMuted ? 0 : volume}
            onChange={onVolumeChange}
            className="w-full h-2 rounded-lg appearance-none cursor-pointer"
            style={{ background: sliderBackground }}
            aria-label="Volume"
          />
        </div>
      </div>
    </div>
  );
};
