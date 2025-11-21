import React from "react";
import { Inventory } from "../types";

interface HomeViewProps {
  setView: (view: any) => void;
  currentLevelIndex: number;
  inventory: Inventory;
}

export const HomeView: React.FC<HomeViewProps> = ({
  setView,
  currentLevelIndex,
  inventory,
}) => {
  return (
    <div className="p-4 space-y-6 pb-24 animate-fade-in">
      {/* Hero Card */}
      <div className="relative overflow-hidden bg-gradient-to-br from-purple-900 to-slate-900 rounded-2xl p-6 text-white shadow-2xl border border-purple-500/20 group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/20 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-purple-500/30 transition-all duration-700"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-cyan-500/10 rounded-full blur-3xl -ml-10 -mb-10"></div>

        <h2 className="text-3xl font-game font-bold mb-2 tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
          HIGH STAKES
        </h2>
        <p className="text-purple-200 text-sm mb-6 font-medium leading-relaxed">
          Wager on your knowledge. Identify locations to multiply your cUSD.
        </p>

        <button
          onClick={() => setView("game")}
          className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white px-6 py-4 rounded-xl font-bold font-game tracking-widest uppercase shadow-[0_0_20px_rgba(147,51,234,0.4)] transition-all active:scale-95 border border-white/10"
        >
          Enter Arena
        </button>
      </div>

      {/* Stats Grid */}
      <div>
        <h3 className="font-game text-slate-500 mb-3 text-xs uppercase tracking-widest pl-1">
          Operative Status
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 shadow-lg backdrop-blur-sm hover:border-purple-500/30 transition-colors">
            <div className="text-slate-500 text-[10px] uppercase font-bold mb-1 tracking-wider">
              Clearance Level
            </div>
            <div className="text-3xl font-game font-bold text-white">
              {currentLevelIndex + 1}
            </div>
          </div>
          <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 shadow-lg backdrop-blur-sm hover:border-yellow-500/30 transition-colors">
            <div className="text-slate-500 text-[10px] uppercase font-bold mb-1 tracking-wider">
              Total Winnings
            </div>
            <div className="text-3xl font-game font-bold text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.3)]">
              {inventory.coins}
            </div>
          </div>
        </div>
      </div>

      {/* Builder Promo */}
      <div className="bg-slate-900 p-5 rounded-xl border border-dashed border-slate-800 relative group overflow-hidden hover:border-slate-600 transition-colors">
        <div className="absolute inset-0 bg-indigo-500/5 group-hover:bg-indigo-500/10 transition-colors"></div>
        <h3 className="font-game text-indigo-400 mb-2 text-lg">
          Architect Guild
        </h3>
        <p className="text-sm text-slate-400 mb-4 leading-relaxed">
          Construct levels for the community. Earn royalties from hint usage.
        </p>
        <button
          onClick={() => setView("create")}
          className="text-xs font-bold text-indigo-300 hover:text-white flex items-center gap-2 uppercase tracking-widest transition-colors"
        >
          Access Terminal <span className="text-lg">→</span>
        </button>
      </div>
    </div>
  );
};
