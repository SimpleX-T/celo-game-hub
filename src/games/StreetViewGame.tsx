import React, { useState, useEffect } from "react";
import { toast } from "sonner";

// Mock Data for Street View Locations
const LOCATIONS = [
  {
    id: 1,
    name: "Eiffel Tower, Paris",
    lat: 48.8584,
    lng: 2.2945,
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=2073&auto=format&fit=crop",
    clue: "The Iron Lady watches over this city of love."
  },
  {
    id: 2,
    name: "Times Square, New York",
    lat: 40.7580,
    lng: -73.9855,
    image: "https://images.unsplash.com/photo-1534270804882-6b5048b1c1fc?q=80&w=2060&auto=format&fit=crop",
    clue: "The city that never sleeps, bright lights and big screens."
  },
  {
    id: 3,
    name: "Santorini, Greece",
    lat: 36.3932,
    lng: 25.4615,
    image: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=2029&auto=format&fit=crop",
    clue: "White buildings, blue domes, and the Aegean Sea."
  },
  {
    id: 4,
    name: "Shibuya Crossing, Tokyo",
    lat: 35.6595,
    lng: 139.7004,
    image: "https://images.unsplash.com/photo-1542051841857-5f90071e7989?q=80&w=2070&auto=format&fit=crop",
    clue: "The busiest pedestrian crossing in the world."
  },
  {
    id: 5,
    name: "Sydney Opera House, Australia",
    lat: -33.8568,
    lng: 151.2153,
    image: "https://images.unsplash.com/photo-1624138784181-dc7f5b75e52e?q=80&w=2070&auto=format&fit=crop",
    clue: "Iconic sails in the harbor down under."
  }
];

export const StreetViewGame: React.FC = () => {
  const [round, setRound] = useState(0);
  const [score, setScore] = useState(0);
  const [guess, setGuess] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  const currentLocation = LOCATIONS[round];

  const handleGuess = () => {
    if (!guess.trim()) return;

    const isCorrect = guess.toLowerCase().includes(currentLocation.name.split(",")[0].toLowerCase()) ||
                      guess.toLowerCase().includes(currentLocation.name.split(",")[1].trim().toLowerCase());

    if (isCorrect) {
      setScore(s => s + 100);
      toast.success("Correct! +100 Points");
    } else {
      toast.error(`Wrong! It was ${currentLocation.name}`);
    }

    setShowResult(true);
  };

  const nextRound = () => {
    if (round < LOCATIONS.length - 1) {
      setRound(r => r + 1);
      setGuess("");
      setShowResult(false);
    } else {
      setGameOver(true);
    }
  };

  if (gameOver) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] p-6 text-center animate-fade-in">
        <h2 className="text-4xl font-game font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 mb-4">
          EXPEDITION COMPLETE
        </h2>
        <p className="text-slate-300 text-xl mb-8">
          Final Score: <span className="text-white font-bold">{score}</span> / {LOCATIONS.length * 100}
        </p>
        <button
          onClick={() => window.location.reload()} // Simple reload to return to hub for now
          className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-3 rounded-xl font-bold transition-all"
        >
          Return to Base
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 pb-24 animate-fade-in">
      <div className="flex justify-between items-center mb-4">
        <span className="text-slate-400 text-sm font-bold">LOC: {round + 1}/{LOCATIONS.length}</span>
        <span className="text-emerald-400 font-mono font-bold">{score} PTS</span>
      </div>

      {/* "Street View" Image */}
      <div className="relative aspect-video w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl mb-6 border border-slate-800">
        <img
          src={currentLocation.image}
          alt="Location"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
          <p className="text-slate-300 text-sm italic">"{currentLocation.clue}"</p>
        </div>
      </div>

      {/* Guess Input */}
      <div className="space-y-4">
        {!showResult ? (
          <>
            <input
              type="text"
              value={guess}
              onChange={(e) => setGuess(e.target.value)}
              placeholder="Enter City or Country..."
              className="w-full bg-slate-900 border border-slate-700 rounded-xl p-4 text-white focus:border-emerald-500 focus:outline-none transition-colors"
            />
            <button
              onClick={handleGuess}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white py-4 rounded-xl font-bold tracking-wider uppercase transition-all shadow-lg active:scale-95"
            >
              Submit Scan
            </button>
          </>
        ) : (
          <div className="space-y-4 animate-fade-in">
            <div className="bg-slate-900/50 border border-slate-800 p-4 rounded-xl text-center">
              <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">IDENTIFIED LOCATION</p>
              <p className="text-xl font-bold text-white">{currentLocation.name}</p>
            </div>
            <button
              onClick={nextRound}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white py-4 rounded-xl font-bold tracking-wider uppercase transition-all"
            >
              Next Location →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
