import { GAME_MODES } from '../types';

interface StartScreenProps {
  onStart: (mode?: string) => void;
}

export function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full p-6 bg-surface-dim pixel-grid">
      <div className="text-center max-w-sm" style={{ animation: 'float-in 0.5s ease-out' }}>
        <div
          className="text-5xl mb-4 font-display text-neon-pink drop-shadow-lg"
          style={{ textShadow: '0 0 10px #ff2d95, 0 0 30px #ff2d9566' }}
        >
          BINGO
        </div>
        <div
          className="text-2xl font-display text-neon-blue mb-2"
          style={{ textShadow: '0 0 8px #00f0ff, 0 0 20px #00f0ff66' }}
        >
          MIXER
        </div>
        <p
          className="text-sm text-neon-yellow mb-8 font-display"
          style={{ animation: 'blink 1.2s steps(1) infinite' }}
        >
          INSERT COIN ▶
        </p>

        <div className="bg-surface border-2 border-neon-blue rounded-sm p-5 shadow-[4px_4px_0_#00f0ff44] mb-8">
          <h2 className="font-display text-neon-green text-xs mb-4 tracking-wide">HOW TO PLAY</h2>
          <ul className="text-left text-text-muted text-xl space-y-3">
            <li className="flex items-start gap-2">
              <span className="text-lg">🔍</span>
              <span>Mingle and find people who match each square</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">👆</span>
              <span>Tap a square when you find a match</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-lg">🎉</span>
              <span>Complete the pattern to win BINGO!</span>
            </li>
          </ul>
        </div>

        {/* Game mode selector */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          {GAME_MODES.map((mode) => (
            <button
              key={mode.id}
              onClick={() => onStart(mode.id)}
              className="bg-surface border-2 border-neon-pink text-text rounded-sm p-3 shadow-[3px_3px_0_#ff2d9544] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] transition-all cursor-pointer text-left hover:border-neon-yellow hover:shadow-[3px_3px_0_#ffe60044]"
            >
              <div className="text-sm font-display text-neon-pink">
                {mode.emoji} {mode.name}
              </div>
              <div className="text-base text-text-muted mt-1">{mode.description}</div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
