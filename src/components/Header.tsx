import React from "react";

interface HeaderProps {
  balance: string;
  lives?: number;
  streak?: number;
  onBack?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ balance, lives, streak, onBack }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-slate-950/80 backdrop-blur-md border-b border-slate-800 h-16 flex items-center justify-between px-4 shadow-lg">
      <div className="flex items-center gap-3">
        {onBack ? (
          <button onClick={onBack} className="text-slate-400 hover:text-white transition-colors">
            ←
          </button>
        ) : (
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.3)]">
            <span className="text-white font-bold text-lg">G</span>
          </div>
        )}
        <div className="flex items-center gap-4">
        {lives !== undefined && (
          <div className="flex items-center gap-1">
            <span className="text-red-500 animate-pulse">♥</span>
            <span className="font-bold text-white">{lives}</span>
          </div>
        )}
        {streak !== undefined && (
          <div className="flex items-center gap-1">
            <span className="text-yellow-500">🔥</span>
            <span className="font-bold text-white">{streak}</span>
          </div>
        )}
      </div>
      </div>
    </header>
  );
};
