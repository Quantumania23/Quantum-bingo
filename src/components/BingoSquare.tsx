import { useState, useCallback } from 'react';
import type { BingoSquareData } from '../types';
import { triggerHaptic } from '../utils/haptics';
import { playTapSound, playUntapSound } from '../utils/sounds';

interface BingoSquareProps {
  square: BingoSquareData;
  isWinning: boolean;
  onClick: () => void;
}

export function BingoSquare({ square, isWinning, onClick }: BingoSquareProps) {
  const [animating, setAnimating] = useState(false);
  const [showPrompt, setShowPrompt] = useState(false);

  const handleClick = useCallback(() => {
    if (square.isFreeSpace) return;

    // Trigger animation
    setAnimating(true);

    // Sound + haptics
    if (!square.isMarked) {
      playTapSound();
      triggerHaptic('light');
      // Show social prompt after marking
      if (square.socialPrompt) {
        setShowPrompt(true);
        setTimeout(() => setShowPrompt(false), 3000);
      }
    } else {
      playUntapSound();
    }

    onClick();
  }, [square.isFreeSpace, square.isMarked, square.socialPrompt, onClick]);

  const baseClasses =
    'relative flex flex-col items-center justify-center p-1.5 text-center rounded-sm transition-all duration-100 select-none min-h-[72px] min-w-[60px] text-[13px] leading-tight cursor-pointer border-2 font-body';

  const stateClasses = square.isMarked
    ? isWinning
      ? 'bg-neon-yellow/20 border-neon-yellow text-neon-yellow shadow-[2px_2px_0_#ffe60066]'
      : 'bg-neon-green/20 border-neon-green text-neon-green shadow-[2px_2px_0_#39ff1444]'
    : 'bg-surface border-neon-blue/30 text-text-muted active:translate-y-[1px] active:shadow-none hover:border-neon-pink/60';

  const freeSpaceClasses = square.isFreeSpace
    ? 'bg-neon-pink/10 border-neon-pink/40 font-display text-[8px] text-neon-pink cursor-default'
    : '';

  const winAnimation = isWinning ? 'glow-pulse 1.5s ease-in-out infinite' : '';
  const popAnimation = animating ? 'pop 0.3s ease-out' : '';

  return (
    <div className="relative">
      <button
        onClick={handleClick}
        disabled={square.isFreeSpace}
        className={`${baseClasses} ${stateClasses} ${freeSpaceClasses} w-full`}
        style={{ animation: popAnimation || winAnimation }}
        onAnimationEnd={() => setAnimating(false)}
        aria-pressed={square.isMarked}
        aria-label={square.isFreeSpace ? 'Free space' : square.text}
      >
        {square.emoji && (
          <span className="text-sm mb-0.5">{square.emoji}</span>
        )}
        <span className="wrap-break-word hyphens-auto">{square.text}</span>
        {square.isMarked && !square.isFreeSpace && (
          <span className="absolute top-0.5 right-1 text-neon-green text-xs font-display">✓</span>
        )}
      </button>

      {/* Social prompt tooltip */}
      {showPrompt && square.socialPrompt && (
        <div
          className="absolute left-1/2 -translate-x-1/2 bottom-full mb-2 z-50 bg-surface border-2 border-neon-blue text-text text-sm font-body rounded-sm px-3 py-2 shadow-[3px_3px_0_#00f0ff44] whitespace-nowrap max-w-[200px] text-wrap text-center pointer-events-none"
          style={{ animation: 'slide-up 0.2s ease-out' }}
        >
          {square.socialPrompt}
          <div className="absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-neon-blue" />
        </div>
      )}
    </div>
  );
}
