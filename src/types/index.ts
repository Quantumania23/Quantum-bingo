/** Domain types for the Bingo game */

export interface Question {
  text: string;
  emoji: string;
  socialPrompt: string;
}

export interface BingoSquareData {
  id: number;
  text: string;
  isMarked: boolean;
  isFreeSpace: boolean;
  emoji?: string;
  socialPrompt?: string;
}

export interface BingoLine {
  type: 'row' | 'column' | 'diagonal' | 'corners';
  index: number;
  squares: number[];
}

export type GameState = 'start' | 'playing' | 'bingo';

export interface GameMode {
  id: string;
  name: string;
  emoji: string;
  description: string;
}

export const GAME_MODES: GameMode[] = [
  { id: 'classic', name: 'Classic', emoji: '🎯', description: '5 in a row — any direction' },
  { id: 'four-corners', name: 'Four Corners', emoji: '📐', description: 'Mark all 4 corners' },
  { id: 'blackout', name: 'Blackout', emoji: '🌑', description: 'Mark every single square' },
  { id: 'x-pattern', name: 'X Pattern', emoji: '✖️', description: 'Complete both diagonals' },
];
