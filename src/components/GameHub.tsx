import React from "react";
import { GAMES_LIST } from "../constants";

interface GameHubProps {
  onSelectGame: (gameId: string) => void;
  balance: string;
}

export const GameHub: React.FC<GameHubProps> = ({ onSelectGame, balance }) => {
  return (
    <div className="p-4 pb-24 animate-fade-in">
      {/* Hub Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-game font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-2">
          MINIPAY ARCADE
        </h1>
        <p className="text-slate-400 text-sm tracking-widest uppercase">
          Select Your Challenge
        </p>
      </div>

      {/* Featured Section */}
      <div className="mb-8">
        <h2 className="text-white font-bold text-lg mb-4 flex items-center gap-2">
          <span className="text-yellow-400">★</span> FEATURED
        </h2>
        <div className="grid gap-4">
          {GAMES_LIST.filter(g => g.category === "Featured").map((game) => (
            <button
              key={game.id}
              onClick={() => onSelectGame(game.id)}
              className={`relative overflow-hidden rounded-2xl p-6 text-left transition-all hover:scale-[1.02] active:scale-95 group`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${game.color} opacity-20 group-hover:opacity-30 transition-opacity`} />
              <div className="absolute inset-0 border border-white/10 rounded-2xl" />

              <div className="relative z-10 flex items-start justify-between">
                <div>
                  <div className="text-4xl mb-3">{game.icon}</div>
                  <h3 className="text-2xl font-game font-bold text-white mb-1">
                    {game.name}
                  </h3>
                  <p className="text-slate-300 text-sm max-w-[80%]">
                    {game.description}
                  </p>
                </div>
                <div className="bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider">
                  Play Now
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Other Categories */}
      <div className="grid grid-cols-2 gap-4">
        {GAMES_LIST.filter(g => g.category !== "Featured").map((game) => (
          <button
            key={game.id}
            onClick={() => onSelectGame(game.id)}
            className="bg-slate-900/50 border border-slate-800 rounded-xl p-4 text-left hover:bg-slate-800 transition-colors active:scale-95"
          >
            <div className="text-2xl mb-2">{game.icon}</div>
            <h3 className="font-bold text-white mb-1">{game.name}</h3>
            <p className="text-xs text-slate-500 line-clamp-2">{game.description}</p>
          </button>
        ))}
      </div>
    </div>
  );
};
