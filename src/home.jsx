import { useState } from "react";
import GameCanvas from "./components/game-canvas";
import StartScreen from "./components/start-screen";

export function App() {
  const [gameStarted, setGameStarted] = useState(false);

  return (
    <main className="w-screen h-[100dvh] flex items-center justify-center bg-background">
      <div className="relative w-full h-full">
        {!gameStarted ? (
          <StartScreen onStart={() => setGameStarted(true)} />
        ) : (
          <GameCanvas onGameOver={() => setGameStarted(false)} />
        )}
      </div>
    </main>
  );
}
