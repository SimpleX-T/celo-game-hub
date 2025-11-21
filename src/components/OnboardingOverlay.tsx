import React from "react";

interface OnboardingOverlayProps {
  onComplete: () => void;
}

export const OnboardingOverlay: React.FC<OnboardingOverlayProps> = ({ onComplete }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-6 animate-in fade-in duration-300">
      <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl p-8 max-w-md w-full shadow-[0_0_50px_rgba(6,182,212,0.15)] text-center">
        <div className="mb-6">
          <span className="text-6xl">🌍</span>
        </div>

        <h2 className="text-3xl font-game font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-4">
          WELCOME TO GEOSTAKE
        </h2>

        <div className="space-y-4 text-slate-300 mb-8 text-left">
          <div className="flex items-start gap-3">
            <span className="text-cyan-400 text-xl">1.</span>
            <p><strong>Stake cUSD</strong> to enter high-reward levels. The higher the stake, the bigger the payout.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-purple-400 text-xl">2.</span>
            <p><strong>Solve Puzzles</strong> by guessing the location from 4 images.</p>
          </div>
          <div className="flex items-start gap-3">
            <span className="text-pink-400 text-xl">3.</span>
            <p><strong>Win Rewards</strong> and climb the leaderboard. Don't lose your streak!</p>
          </div>
        </div>

        <button
          onClick={onComplete}
          className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white py-4 rounded-xl font-bold tracking-wider uppercase transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg"
        >
          ENTER THE ARENA
        </button>
      </div>
    </div>
  );
};
