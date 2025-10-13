import bg from "../assets/bg.png";

const env = window.__ENV || {
  TITLE: "CZ INVADERS",
  X_LINK: "https://x.com/new",
  FOOTER: "Arcade Edition",
};

export default function StartScreen({ onStart }) {
  return (
    <div
      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `url(${bg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* 🔹 animated overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/60 to-black/90 animate-pulse-slow" />

      {/* 🔹 floating particles / glow lines */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,255,255,0.15),transparent_70%)]" />

      {/* 🔹 content */}
      <div className="relative z-10 text-center flex flex-col items-center space-y-10">
        <h1 className="text-[4rem] md:text-[6rem] font-bold pixel-text neon-glow text-neon-cyan animate-flicker drop-shadow-[0_0_20px_rgba(0,255,255,0.8)]">
          {env.TITLE}
        </h1>

        <div className="space-y-2 text-white pixel-text text-lg md:text-xl drop-shadow-[0_0_8px_rgba(255,255,255,0.6)]">
          <p className="text-neon-yellow tracking-widest">
            {"<"} USE&nbsp;←→&nbsp;TO&nbsp;MOVE {">"}
          </p>
          <p className="text-neon-magenta tracking-widest">
            {"<"} PRESS&nbsp;SPACE&nbsp;TO&nbsp;SHOOT {">"}
          </p>
          <p className="text-neon-green mt-3 text-base">
            DEFEAT&nbsp;ALL&nbsp;CZ&nbsp;ENEMIES&nbsp;TO&nbsp;SURVIVE
          </p>
        </div>

        {/* 🔹 start button */}
        <button class="button-82-pushable" role="button" onClick={onStart}>
          <span class="button-82-shadow"></span>
          <span class="button-82-edge"></span>
          <span class="button-82-front text">START&nbsp;GAME</span>
        </button>

        {/* 🔹 social / X follow button */}
        <button
          class="button-45"
          role="button"
          onClick={() => window.open(env.X_LINK, "_blank")}
        >
          Follow&nbsp;Us&nbsp;on&nbsp;X
        </button>

        {/* 🔹 info area */}
        <div className="mt-8 space-y-1 text-sm text-white/90 pixel-text">
          <p className="text-neon-orange">100 PTS PER ENEMY</p>
          <p className="text-neon-pink">3 LIVES = 1 CHANCE</p>
        </div>

        <p className="text-xs text-gray-400 mt-8 pixel-text">
          © 2025 – {new Date().getFullYear()} {env.FOOTER}
        </p>
      </div>

      {/* 🔹 bottom scanline effect */}
      <div className="absolute inset-0 opacity-30 bg-[repeating-linear-gradient(transparent_0_2px,rgba(0,0,0,0.35)_3px_5px)] pointer-events-none" />
    </div>
  );
}
