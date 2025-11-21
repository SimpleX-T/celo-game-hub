import React, { useState } from "react";
import { toast } from "sonner";

interface OnboardingFlowProps {
  onComplete: (preferences: UserPreferences) => void;
}

export interface UserPreferences {
  name: string;
  continent: string;
  difficulty: "easy" | "hard";
}

export const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [continent, setContinent] = useState("Europe");
  const [difficulty, setDifficulty] = useState<"easy" | "hard">("easy");

  const handleNext = () => {
    if (step === 1 && !name.trim()) {
      toast.error("Please enter your agent name.");
      return;
    }
    if (step === 3) {
      onComplete({ name, continent, difficulty });
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-6 animate-in fade-in duration-500">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-game font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500 mb-2">
            GEOSTAKE
          </h1>
          <p className="text-slate-400 tracking-widest text-sm">AGENT RECRUITMENT PROTOCOL</p>
        </div>

        {/* Step 1: Identity */}
        {step === 1 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
              <label className="block text-cyan-400 text-sm font-bold mb-2 uppercase tracking-wider">
                Identify Yourself
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter Agent Name"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl p-4 text-white focus:border-cyan-500 focus:outline-none transition-colors font-mono"
                autoFocus
              />
            </div>
          </div>
        )}

        {/* Step 2: Region */}
        {step === 2 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
              <label className="block text-purple-400 text-sm font-bold mb-4 uppercase tracking-wider">
                Select Operation Zone
              </label>
              <div className="grid grid-cols-2 gap-3">
                {["Europe", "Asia", "Africa", "Americas"].map((c) => (
                  <button
                    key={c}
                    onClick={() => setContinent(c)}
                    className={`p-4 rounded-xl border transition-all ${
                      continent === c
                        ? "bg-purple-500/20 border-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                        : "bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-600"
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Difficulty */}
        {step === 3 && (
          <div className="space-y-6 animate-in slide-in-from-right duration-300">
            <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
              <label className="block text-pink-400 text-sm font-bold mb-4 uppercase tracking-wider">
                Clearance Level
              </label>
              <div className="space-y-3">
                <button
                  onClick={() => setDifficulty("easy")}
                  className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${
                    difficulty === "easy"
                      ? "bg-green-500/20 border-green-500 text-white"
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  <span className="font-bold">ROOKIE</span>
                  <span className="text-xs opacity-70">Standard Rewards</span>
                </button>
                <button
                  onClick={() => setDifficulty("hard")}
                  className={`w-full p-4 rounded-xl border flex items-center justify-between transition-all ${
                    difficulty === "hard"
                      ? "bg-red-500/20 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                      : "bg-slate-950 border-slate-800 text-slate-400"
                  }`}
                >
                  <span className="font-bold">ELITE AGENT</span>
                  <span className="text-xs opacity-70">2x Rewards • Obscure Locations</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex gap-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-2 w-8 rounded-full transition-colors ${
                  step >= i ? "bg-cyan-500" : "bg-slate-800"
                }`}
              />
            ))}
          </div>
          <button
            onClick={handleNext}
            className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-cyan-50 transition-colors shadow-lg flex items-center gap-2"
          >
            {step === 3 ? "INITIALIZE" : "NEXT"}
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};
