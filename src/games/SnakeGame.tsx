import React, { useState, useEffect, useRef } from "react";

const GRID_SIZE = 20;
const CELL_SIZE = 15;
const SPEED = 150;

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<number[][]>([[10, 10]]);
  const [food, setFood] = useState<number[]>([15, 15]);
  const [direction, setDirection] = useState<number[]>([0, -1]); // Up
  const [gameOver, setGameOver] = useState(false);
  const [score, setScore] = useState(0);
  const gameLoopRef = useRef<NodeJS.Timeout | null>(null);

  const moveSnake = () => {
    if (gameOver) return;

    setSnake((prevSnake) => {
      const newHead = [
        prevSnake[0][0] + direction[0],
        prevSnake[0][1] + direction[1],
      ];

      // Check collisions
      if (
        newHead[0] < 0 ||
        newHead[0] >= GRID_SIZE ||
        newHead[1] < 0 ||
        newHead[1] >= GRID_SIZE ||
        prevSnake.some((segment) => segment[0] === newHead[0] && segment[1] === newHead[1])
      ) {
        setGameOver(true);
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check food
      if (newHead[0] === food[0] && newHead[1] === food[1]) {
        setScore((s) => s + 10);
        setFood([
          Math.floor(Math.random() * GRID_SIZE),
          Math.floor(Math.random() * GRID_SIZE),
        ]);
      } else {
        newSnake.pop();
      }

      return newSnake;
    });
  };

  useEffect(() => {
    if (!gameOver) {
      gameLoopRef.current = setInterval(moveSnake, SPEED);
    } else if (gameLoopRef.current) {
      clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [direction, gameOver, food]); // Re-run when direction changes to ensure latest state

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowUp": if (direction[1] !== 1) setDirection([0, -1]); break;
      case "ArrowDown": if (direction[1] !== -1) setDirection([0, 1]); break;
      case "ArrowLeft": if (direction[0] !== 1) setDirection([-1, 0]); break;
      case "ArrowRight": if (direction[0] !== -1) setDirection([1, 0]); break;
    }
  };

  // Touch controls
  const handleControl = (dir: string) => {
    switch (dir) {
      case "UP": if (direction[1] !== 1) setDirection([0, -1]); break;
      case "DOWN": if (direction[1] !== -1) setDirection([0, 1]); break;
      case "LEFT": if (direction[0] !== 1) setDirection([-1, 0]); break;
      case "RIGHT": if (direction[0] !== -1) setDirection([1, 0]); break;
    }
  };

  return (
    <div className="flex flex-col items-center p-4 pb-24 animate-fade-in outline-none" tabIndex={0} onKeyDown={handleKeyDown}>
      <div className="mb-4 text-center">
        <h2 className="text-2xl font-game font-bold text-purple-400">NEON SNAKE</h2>
        <p className="text-slate-400">Score: {score}</p>
      </div>

      <div
        className="relative bg-slate-900 border-2 border-purple-500/50 rounded-lg shadow-[0_0_20px_rgba(168,85,247,0.2)]"
        style={{ width: GRID_SIZE * CELL_SIZE, height: GRID_SIZE * CELL_SIZE }}
      >
        {gameOver && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/80 z-10">
            <div className="text-center">
              <p className="text-red-500 font-bold text-xl mb-2">GAME OVER</p>
              <button
                onClick={() => {
                  setSnake([[10, 10]]);
                  setScore(0);
                  setGameOver(false);
                  setDirection([0, -1]);
                }}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Food */}
        <div
          className="absolute bg-green-400 rounded-full shadow-[0_0_10px_rgba(74,222,128,0.8)]"
          style={{
            width: CELL_SIZE - 2,
            height: CELL_SIZE - 2,
            left: food[0] * CELL_SIZE + 1,
            top: food[1] * CELL_SIZE + 1,
          }}
        />

        {/* Snake */}
        {snake.map((segment, i) => (
          <div
            key={i}
            className="absolute bg-purple-500 rounded-sm"
            style={{
              width: CELL_SIZE - 1,
              height: CELL_SIZE - 1,
              left: segment[0] * CELL_SIZE,
              top: segment[1] * CELL_SIZE,
              opacity: 1 - i / (snake.length + 5), // Fade tail
            }}
          />
        ))}
      </div>

      {/* Mobile Controls */}
      <div className="grid grid-cols-3 gap-2 mt-8 w-48">
        <div />
        <button onClick={() => handleControl("UP")} className="bg-slate-800 p-4 rounded-lg active:bg-purple-600 transition-colors">⬆️</button>
        <div />
        <button onClick={() => handleControl("LEFT")} className="bg-slate-800 p-4 rounded-lg active:bg-purple-600 transition-colors">⬅️</button>
        <button onClick={() => handleControl("DOWN")} className="bg-slate-800 p-4 rounded-lg active:bg-purple-600 transition-colors">⬇️</button>
        <button onClick={() => handleControl("RIGHT")} className="bg-slate-800 p-4 rounded-lg active:bg-purple-600 transition-colors">➡️</button>
      </div>
    </div>
  );
};
