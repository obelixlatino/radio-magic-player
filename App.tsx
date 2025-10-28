import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Logo } from './components/Logo';
import { PlayerControls } from './components/PlayerControls';

const STREAM_URL = 'https://whsh4u-clients.com/proxy/rpdcumuv?mp=/stream';

const App: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.75);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isInteracted, setIsInteracted] = useState<boolean>(false);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlayPause = useCallback(() => {
    if (!isInteracted) setIsInteracted(true);
    if (!audioRef.current) return;
    
    const audio = audioRef.current;
    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play().catch(error => {
        console.error("Playback failed:", error);
        setIsPlaying(false);
      });
      setIsPlaying(true);
    }
  }, [isPlaying, isInteracted]);
  
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  const toggleMute = () => {
    setIsMuted(prevMuted => !prevMuted);
  };

  return (
    <div className="h-screen w-screen bg-gradient-to-br from-slate-900 to-black text-white flex flex-col items-center justify-center p-4 font-sans overflow-hidden antialiased">
      <div className="absolute inset-0 bg-[url('https://picsum.photos/1080/1920?blur=10')] bg-cover bg-center opacity-10"></div>
      
      <main className="w-full h-full flex flex-col items-center justify-between max-w-md mx-auto py-8 md:py-16 relative z-10">
        <div className="flex-grow flex items-center justify-center">
            <Logo isPlaying={isPlaying} />
        </div>

        <div className="w-full">
            <PlayerControls 
                isPlaying={isPlaying}
                volume={volume}
                isMuted={isMuted}
                onPlayPause={togglePlayPause}
                onVolumeChange={handleVolumeChange}
                onMuteToggle={toggleMute}
            />
        </div>
      </main>

      <audio ref={audioRef} src={STREAM_URL} preload="auto" crossOrigin="anonymous"></audio>

      {!isInteracted && (
         <div className="absolute inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
             <button
                 onClick={togglePlayPause}
                 className="px-8 py-4 text-xl font-bold rounded-full bg-cyan-500 text-slate-900 hover:bg-cyan-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-900 focus:ring-cyan-500 transition-all duration-300 transform hover:scale-105"
             >
                 Avvia la Radio
             </button>
         </div>
      )}
    </div>
  );
};

export default App;
