import type { BingoSquareData } from '../types';
import { GAME_MODES } from '../types';
import { BingoBoard } from './BingoBoard';

interface GameScreenProps {
  board: BingoSquareData[];
  winningSquareIds: Set<number>;
  hasBingo: boolean;
  gameMode: string;
  onSquareClick: (squareId: number) => void;
  onReset: () => void;
}

export function GameScreen({
  board,
  winningSquareIds,
  hasBingo,
  gameMode,
  onSquareClick,
  onReset,
}: GameScreenProps) {
  const markedCount = board.filter((s) => s.isMarked && !s.isFreeSpace).length;
  const totalSquares = gameMode === 'blackout' ? 24 : 24;
  const modeInfo = GAME_MODES.find((m) => m.id === gameMode);

  return (
    <div className="flex flex-col min-h-full bg-surface-dim pixel-grid">
      {/* Header */}
      <header className="flex items-center justify-between p-3 bg-surface border-b-2 border-neon-pink">
        <button
          onClick={onReset}
          className="text-neon-blue text-xs font-display px-3 py-1.5 rounded-sm border border-neon-blue/40 active:bg-neon-blue/20 transition-colors cursor-pointer"
        >
          ← BACK
        </button>
        <h1 className="font-display text-neon-pink text-xs" style={{ textShadow: '0 0 8px #ff2d9566' }}>
          {modeInfo?.emoji} {modeInfo?.name ?? 'Bingo'}
        </h1>
        <div className="text-xs font-display text-neon-green px-2.5 py-1 border border-neon-green/40 rounded-sm">
          {String(markedCount).padStart(2, '0')}/{totalSquares}
        </div>
      </header>

      {/* Progress bar — segmented pixel style */}
      <div className="h-2 bg-surface flex">
        {Array.from({ length: 24 }, (_, i) => (
          <div
            key={i}
            className={`flex-1 border-r border-surface-dim transition-colors duration-300 ${
              i < markedCount ? 'bg-neon-green' : 'bg-surface'
            }`}
          />
        ))}
      </div>

      {/* Bingo indicator */}
      {hasBingo && (
        <div
          className="bg-neon-yellow text-surface-dim text-center py-2 font-display text-xs tracking-wider"
          style={{ animation: 'blink 0.6s steps(1) infinite' }}
        >
          !! BINGO !! YOU GOT A LINE !!
        </div>
      )}

      {/* Board */}
      <div className="flex-1 flex items-center justify-center p-3">
        <BingoBoard
          board={board}
          winningSquareIds={winningSquareIds}
          onSquareClick={onSquareClick}
        />
      </div>
    </div>
  );
}
