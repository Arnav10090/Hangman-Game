export type GameStatus = 'playing' | 'won' | 'lost';
export type LetterStatus = 'available' | 'correct' | 'incorrect' | 'disabled';
export type Difficulty = 'easy' | 'medium' | 'hard';

export interface GameState {
  currentWord: string;
  displayWord: string[];
  selectedLetters: string[];
  correctLetters: string[];
  incorrectLetters: string[];
  hangmanStage: number;
  gameStatus: GameStatus;
  score: number;
  livesRemaining: number;
  startTime: number;
  endTime?: number;
  difficulty: Difficulty;
}

export interface LetterButtonProps {
  letter: string;
  status: LetterStatus;
  onClick: (letter: string) => void;
  disabled: boolean;
}

export interface GameStats {
  timeTaken: number;
  attempts: number;
  difficulty: Difficulty;
  word: string;
  success: boolean;
  score: number;
}

export const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export const MAX_WRONG_GUESSES = {
  easy: 8,
  medium: 6,
  hard: 4
} as const;
