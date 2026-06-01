// components/SoundControls.jsx
import React from 'react';

const SoundControls = ({ soundEnabled, soundVolume, onToggle, onVolumeChange }) => {
  return (
    <div className="flex flex-col items-end gap-2 bg-black/40 backdrop-blur-md rounded-2xl p-3 border border-white/20">
      <div className="flex items-center gap-3">
        <button
          onClick={() => onToggle(!soundEnabled)}
          className={`text-xl md:text-2xl p-2 rounded-full transition-all ${soundEnabled ? 'bg-cyan-500/30 text-cyan-200' : 'bg-white/10 text-gray-400'}`}
          aria-label="Toggle Space Sound"
        >
          {soundEnabled ? '🔊' : '🔇'}
        </button>
        <span className="text-xs uppercase font-mono">Cosmic Audio</span>
      </div>
      {soundEnabled && (
        <div className="flex items-center gap-2 w-full">
          <span className="text-xs">🎚️</span>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={soundVolume}
            onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
            className="w-28 md:w-32 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-cyan-400"
          />
          <span className="text-xs">{Math.round(soundVolume * 100)}%</span>
        </div>
      )}
      <div className="text-[10px] text-white/40 text-right">
        {soundEnabled ? '🌌 Deep space transmission' : '🤫 Muted'}
      </div>
    </div>
  );
};

export default SoundControls;