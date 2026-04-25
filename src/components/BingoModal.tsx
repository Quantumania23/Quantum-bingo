import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import type { BingoLine } from '../types';
import { triggerHaptic } from '../utils/haptics';
import { playBingoSound } from '../utils/sounds';

interface BingoModalProps {
  onDismiss: () => void;
  onNewGame: () => void;
  winningLine: BingoLine | null;
  elapsedMinutes: number;
}

function getLineDescription(line: BingoLine | null): string {
  if (!line) return 'a line';
  switch (line.type) {
    case 'row': return `row ${line.index + 1}`;
    case 'column': return `column ${line.index + 1}`;
    case 'diagonal': return 'a diagonal';
    case 'corners': return '4 corners';
  }
}

export function BingoModal({ onDismiss, onNewGame, winningLine, elapsedMinutes }: BingoModalProps) {
  useEffect(() => {
    // Fire confetti
    const duration = 2000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ['#39ff14', '#ff2d95', '#00f0ff', '#ffe600'],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ['#39ff14', '#ff2d95', '#00f0ff', '#ffe600'],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();

    // Sound + haptics
    playBingoSound();
    triggerHaptic('success');
  }, []);

  const timeText =
    elapsedMinutes < 1
      ? 'under a minute'
      : elapsedMinutes === 1
        ? '1 minute'
        : `${elapsedMinutes} minutes`;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
      <div
        className="bg-surface border-3 border-neon-pink rounded-sm p-8 max-w-xs w-full text-center shadow-[6px_6px_0_#ff2d9544]"
        style={{ animation: 'float-in 0.4s ease-out' }}
      >
        <div
          className="text-6xl mb-3"
          style={{ animation: 'confetti-text 0.6s ease-out 0.2s both' }}
        >
          🎉
        </div>
        <h2
          className="text-2xl font-display text-neon-pink mb-2"
          style={{
            textShadow: '0 0 10px #ff2d95, 0 0 30px #ff2d9566',
            animation: 'confetti-text 0.6s ease-out 0.3s both',
          }}
        >
          BINGO!
        </h2>
        <p className="text-text-muted mb-1 text-xl font-body">
          You completed {getLineDescription(winningLine)}!
        </p>
        <p className="text-text-muted/70 mb-6 text-lg font-body">
          ⏱️ Done in {timeText}
        </p>

        <div className="flex flex-col gap-3">
          <button
            onClick={onDismiss}
            className="w-full bg-neon-green text-surface-dim font-display text-xs py-3.5 px-6 rounded-sm border-2 border-neon-green shadow-[3px_3px_0_#39ff1444] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] transition-all cursor-pointer"
          >
            CONTINUE ▶
          </button>
          <button
            onClick={onNewGame}
            className="w-full bg-surface text-neon-blue font-display text-xs py-3 px-6 rounded-sm border-2 border-neon-blue shadow-[3px_3px_0_#00f0ff44] active:shadow-none active:translate-x-[3px] active:translate-y-[3px] transition-all cursor-pointer"
          >
            NEW GAME
          </button>
        </div>
      </div>
    </div>
  );
}
