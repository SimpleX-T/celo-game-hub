import React, { useState, useEffect } from "react";
import { Level, Inventory } from "../types";
import { getHint } from "../services/geminiService";

interface GameViewProps {
  level: Level;
  inventory: Inventory;
  setInventory: React.Dispatch<React.SetStateAction<Inventory>>;
  onLevelComplete: () => void;
  onLevelFail: () => void;
  setView: (view: any) => void;
}

export const GameView: React.FC<GameViewProps> = ({
  level,
  inventory,
  setInventory,
  onLevelComplete,
  onLevelFail,
  setView,
}) => {
  const [userGuess, setUserGuess] = useState<string>("");
  const [scrambledLetters, setScrambledLetters] = useState<string[]>([]);
  const [usedIndices, setUsedIndices] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<"none" | "correct" | "wrong">("none");
  const [currentHint, setCurrentHint] = useState<string | null>(null);
  const [loadingHint, setLoadingHint] = useState(false);

  useEffect(() => {
    // Reset state for new level
    setUserGuess("");
    setUsedIndices([]);
    setFeedback("none");
    setCurrentHint(null);

    // Scramble letters
    const answer = level.answer.toUpperCase();
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let pool = answer.split("");
    while (pool.length < 12) {
      pool.push(alphabet[Math.floor(Math.random() * alphabet.length)]);
    }
    pool = pool.sort(() => Math.random() - 0.5);
    setScrambledLetters(pool);
  }, [level]);

  const handleLetterClick = (letter: string, index: number) => {
    if (feedback === "correct") return;
    if (userGuess.length < level.answer.length) {
      setUserGuess((prev) => prev + letter);
      setUsedIndices((prev) => [...prev, index]);
    }
  };

  const handleBackspace = () => {
    if (feedback === "correct") return;
    setUserGuess((prev) => prev.slice(0, -1));
    setUsedIndices((prev) => prev.slice(0, -1));
  };

  const checkAnswer = () => {
    if (userGuess === level.answer) {
      setFeedback("correct");
      setTimeout(onLevelComplete, 1500);
    } else {
      setFeedback("wrong");
      onLevelFail();
      setTimeout(() => setFeedback("none"), 1000);
    }
  };

  const useHint = async () => {
    if (inventory.hints > 0 && !currentHint) {
      setInventory((prev) => ({ ...prev, hints: prev.hints - 1 }));
      setLoadingHint(true);
      const hintText = await getHint(level.answer, level.category);
      setCurrentHint(hintText);
      setLoadingHint(false);
    }
  };

  if (inventory.lives <= 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] p-4 text-center animate-fade-in">
        <div className="text-6xl mb-6 animate-pulse drop-shadow-[0_0_15px_rgba(220,38,38,0.5)]">💔</div>
        <h2 className="text-3xl font-game font-bold text-white mb-2">
          CRITICAL FAILURE
        </h2>
        <p className="text-slate-400 mb-8 font-medium">
          Life support depleted. Restore power to continue operations.
        </p>
        <button
          onClick={() => setView("shop")}
          className="bg-red-600 hover:bg-red-500 text-white px-8 py-4 rounded-xl font-game font-bold tracking-wider shadow-[0_0_30px_rgba(220,38,38,0.4)] transition-all active:scale-95 uppercase"
        >
          Recharge System
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 pb-24 flex flex-col h-full animate-fade-in">
      <div className="flex justify-between items-end mb-3 px-1">
        <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-[0.2em] border border-cyan-500/30 px-2 py-1 rounded bg-cyan-950/30 shadow-[0_0_10px_rgba(34,211,238,0.1)]">
          {level.category}
        </span>
        <span className="text-[10px] text-slate-500 font-mono">
          ID: {level.id.toString().padStart(3, '0')}
        </span>
      </div>

      {/* 4 Images Grid */}
      <div className="grid grid-cols-2 gap-2 mb-5 aspect-square p-1 bg-slate-900/50 rounded-xl border border-slate-800 shadow-2xl">
        {level.images.map((img, i) => (
          <div
            key={i}
            className="relative overflow-hidden rounded-lg bg-slate-950 group"
          >
            <img
              src={img}
              alt="Clue"
              className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 scale-100 group-hover:scale-110"
            />
            <div className="absolute inset-0 ring-1 ring-inset ring-black/20 rounded-lg"></div>
          </div>
        ))}
      </div>

      {/* Hint Area */}
      <div className="min-h-[40px] flex items-center justify-center mb-6">
        {currentHint ? (
          <div className="bg-indigo-950/50 text-indigo-200 text-sm p-3 rounded-lg border border-indigo-500/30 text-center animate-fade-in backdrop-blur-sm shadow-[0_0_15px_rgba(99,102,241,0.1)]">
            <span className="text-indigo-400 mr-2 font-bold">AI_NODE:</span>{" "}
            {currentHint}
          </div>
        ) : (
          <button
            onClick={useHint}
            disabled={inventory.hints === 0 || loadingHint}
            className="group flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <span className="text-lg">{loadingHint ? "⏳" : "💡"}</span>
            <span className="text-xs font-bold text-slate-400 group-hover:text-indigo-300 uppercase tracking-wider transition-colors">
              {loadingHint ? "Decrypting..." : `Decrypt Hint (${inventory.hints})`}
            </span>
          </button>
        )}
      </div>

      {/* Answer Slots */}
      <div className="flex justify-center gap-2 mb-8">
        {Array.from({ length: level.answer.length }).map((_, i) => (
          <div
            key={i}
            className={`w-10 h-14 border-b-2 flex items-center justify-center text-3xl font-game font-bold transition-all duration-300
            ${
              feedback === "correct"
                ? "border-green-500 text-green-400 drop-shadow-[0_0_10px_rgba(74,222,128,0.5)]"
                : feedback === "wrong"
                ? "border-red-500 text-red-500 drop-shadow-[0_0_10px_rgba(248,113,113,0.5)]"
                : userGuess[i]
                ? "border-cyan-500 text-white drop-shadow-[0_0_5px_rgba(6,182,212,0.5)]"
                : "border-slate-800 text-slate-700"
            }
          `}
          >
            {userGuess[i] || ""}
          </div>
        ))}
      </div>

      {/* Keyboard */}
      <div className="grid grid-cols-6 gap-2 max-w-sm mx-auto mb-6">
        {scrambledLetters.map((char, i) => (
          <button
            key={i}
            onClick={() => handleLetterClick(char, i)}
            disabled={usedIndices.includes(i)}
            className={`aspect-square bg-slate-900 border-b-4 border-slate-950 rounded-lg font-bold text-lg text-slate-300 hover:bg-slate-800 hover:text-white hover:border-slate-900 active:border-b-0 active:translate-y-1 transition-all shadow-lg active:shadow-none
              ${usedIndices.includes(i) ? "opacity-0 pointer-events-none" : ""}
            `}
          >
            {char}
          </button>
        ))}
      </div>

      <div className="flex justify-center gap-4">
        <button
          onClick={handleBackspace}
          className="px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-white hover:bg-slate-900 transition-colors"
        >
          DEL
        </button>
        <button
          onClick={checkAnswer}
          disabled={userGuess.length !== level.answer.length}
          className="bg-cyan-600 hover:bg-cyan-500 text-white px-8 py-3 rounded-lg text-xs font-game font-bold uppercase tracking-widest disabled:opacity-30 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(8,145,178,0.4)] transition-all active:scale-95"
        >
          Execute
        </button>
      </div>
    </div>
  );
};
