import React from "react";
import { GameView } from "../types";

interface BottomNavProps {
  currentView: GameView;
  setView: (view: GameView) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  return (
    <div className="fixed bottom-0 w-full bg-slate-950/90 backdrop-blur-lg border-t border-slate-800 flex justify-around py-3 pb-6 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
      <button
        onClick={() => setView("home")}
        className={`flex flex-col items-center transition-all duration-300 ${
          currentView === "home"
            ? "text-purple-400 scale-110 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
            : "text-slate-600 hover:text-slate-400"
        }`}
      >
        <span className="text-xl mb-1">🏠</span>
        <span className="text-[10px] font-bold uppercase tracking-wider">
          Lobby
        </span>
      </button>
      <button
        onClick={() => setView("game")}
        className={`flex flex-col items-center transition-all duration-300 ${
          currentView === "game"
            ? "text-purple-400 scale-110 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
            : "text-slate-600 hover:text-slate-400"
        }`}
      >
        <span className="text-xl mb-1">🎲</span>
        <span className="text-[10px] font-bold uppercase tracking-wider">
          Play
        </span>
      </button>
      <button
        onClick={() => setView("shop")}
        className={`flex flex-col items-center transition-all duration-300 ${
          currentView === "shop"
            ? "text-purple-400 scale-110 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
            : "text-slate-600 hover:text-slate-400"
        }`}
      >
        <span className="text-xl mb-1">🛒</span>
        <span className="text-[10px] font-bold uppercase tracking-wider">
          Shop
        </span>
      </button>
      <button
        onClick={() => setView("create")}
        className={`flex flex-col items-center transition-all duration-300 ${
          currentView === "create"
            ? "text-purple-400 scale-110 drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
            : "text-slate-600 hover:text-slate-400"
        }`}
      >
        <span className="text-xl mb-1">⚒️</span>
        <span className="text-[10px] font-bold uppercase tracking-wider">
          Build
        </span>
      </button>
    </div>
  );
};
