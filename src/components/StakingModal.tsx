import React, { useState } from "react";

interface StakingModalProps {
  onConfirm: (amount: string) => void;
  onCancel: () => void;
  balance: string;
}

export const StakingModal: React.FC<StakingModalProps> = ({
  onConfirm,
  onCancel,
  balance,
}) => {
  const [stakeAmount, setStakeAmount] = useState<string>("0.10");

  const stakes = [
    { label: "Rookie", amount: "0.10", multiplier: "2x" },
    { label: "Pro", amount: "0.50", multiplier: "3x" },
    { label: "High Roller", amount: "1.00", multiplier: "5x" },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-6 max-w-sm w-full shadow-[0_0_50px_rgba(147,51,234,0.2)] relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-indigo-500"></div>

        <h2 className="text-2xl font-game font-bold text-white mb-2 text-center">
          Place Your Stake
        </h2>
        <p className="text-slate-400 text-center text-sm mb-6">
          Wager cUSD on your knowledge. Win to multiply.
        </p>

        <div className="space-y-3 mb-6">
          {stakes.map((stake) => (
            <button
              key={stake.amount}
              onClick={() => setStakeAmount(stake.amount)}
              className={`w-full p-4 rounded-xl border flex justify-between items-center transition-all ${
                stakeAmount === stake.amount
                  ? "bg-purple-900/30 border-purple-500 shadow-[0_0_15px_rgba(168,85,247,0.2)]"
                  : "bg-slate-800 border-slate-700 hover:border-purple-500/50"
              }`}
            >
              <div className="flex flex-col items-start">
                <span className={`font-bold text-sm uppercase tracking-wider ${
                  stakeAmount === stake.amount ? "text-purple-300" : "text-slate-300"
                }`}>
                  {stake.label}
                </span>
                <span className="text-xs text-slate-500">
                  Entry Fee
                </span>
              </div>
              <div className="flex flex-col items-end">
                <span className="font-mono font-bold text-white">
                  {stake.amount} cUSD
                </span>
                <span className="text-xs font-bold text-yellow-400">
                  Win {stake.multiplier}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 py-3 rounded-xl font-bold text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => onConfirm(stakeAmount)}
            className="flex-1 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white py-3 rounded-xl font-bold font-game tracking-wider shadow-lg shadow-purple-900/20 active:scale-95 transition-all"
          >
            STAKE
          </button>
        </div>

        <div className="mt-4 text-center">
            <span className="text-[10px] text-slate-500">
                Wallet Balance: {balance} cUSD
            </span>
        </div>
      </div>
    </div>
  );
};
