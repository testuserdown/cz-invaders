import bg from "../assets/bg.png";

export default function GameOverScreen({ score, onRestart }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center z-20"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/70" />

      <div className="text-center space-y-8 relative z-10">
        <h2 className="text-6xl md:text-8xl font-bold pixel-text neon-glow text-neon-magenta animate-pulse drop-shadow-2xl">
          GAME OVER
        </h2>

        <div className="space-y-4">
          <p className="text-3xl pixel-text text-neon-cyan drop-shadow-lg">
            FINAL SCORE
          </p>
          <p className="text-5xl font-bold pixel-text text-neon-yellow neon-glow drop-shadow-2xl">
            {score.toString().padStart(6, "0")}
          </p>
        </div>

        <button class="button-82-pushable" role="button" onClick={onRestart}>
          <span class="button-82-shadow"></span>
          <span class="button-82-edge"></span>
          <span class="button-82-front text">PLAY AGAIN</span>
        </button>
      </div>
    </div>
  );
}
