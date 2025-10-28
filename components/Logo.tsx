import React from 'react';

interface LogoProps {
  isPlaying: boolean;
}

export const Logo: React.FC<LogoProps> = ({ isPlaying }) => {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-48 h-48 md:w-64 md:h-64 mb-4">
        <div 
          className={`absolute inset-0 rounded-full bg-slate-800/50 ring-2 ring-slate-700/50 transition-all duration-1000 ${isPlaying ? 'animate-pulse' : ''}`}
          style={{ animationDuration: isPlaying ? '2s' : '0s' }}
        ></div>
        <svg
          viewBox="0 0 100 100"
          className="absolute inset-0 text-cyan-400 drop-shadow-[0_0_8px_rgba(56,189,248,0.5)]"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 50 Q 35 30, 50 50 T 80 50" className={`transition-all duration-500 ${isPlaying ? 'opacity-100' : 'opacity-50'}`} />
          <path d="M25 55 Q 40 40, 55 55 T 85 55" className={`transition-all duration-500 delay-100 ${isPlaying ? 'opacity-100' : 'opacity-50'}`} />
        </svg>
      </div>
      <h1 className="text-4xl md:text-5xl font-thin text-white tracking-widest uppercase">
        Radio <span className="font-bold text-cyan-400">Magic</span>
      </h1>
      <p className="text-slate-400 mt-2 text-sm tracking-wider">Online Streaming</p>
    </div>
  );
};
