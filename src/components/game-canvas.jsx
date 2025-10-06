import { useRef, useState } from "react";
import { useGameLoop } from "../hooks/use-game-loop";
import GameOverScreen from "./game-over-screen";

export default function GameCanvas({ onGameOver }) {
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [isGameOver, setIsGameOver] = useState(false);

  const { gameState } = useGameLoop(canvasRef, {
    onScoreChange: setScore,
    onLivesChange: setLives,
    onGameOver: () => setIsGameOver(true),
  });

  const handleRestart = () => {
    setIsGameOver(false);
    setScore(0);
    setLives(3);
    onGameOver();
  };

  return (
    <div className="relative w-full h-full neon-border rounded-lg overflow-hidden bg-[#0a0520]">
      <div className="absolute top-0 left-0 right-0 z-10 flex justify-between items-center p-6 bg-gradient-to-b from-black/60 to-transparent">
        <div className="pixel-text text-neon-yellow neon-glow flex items-center">
          <span className="coin-icon"></span>
          <span>{score.toString().padStart(4, "0")}</span>
        </div>
        <div className="pixel-text flex items-center gap-1">
          {Array.from({ length: lives }).map((_, i) => (
            <span key={i} className="heart-icon">
              ♥
            </span>
          ))}
        </div>
      </div>

      <canvas
        ref={canvasRef}
        className="w-full h-full scanlines"
        width={800}
        height={600}
      />

      {isGameOver && <GameOverScreen score={score} onRestart={handleRestart} />}
    </div>
  );
}
