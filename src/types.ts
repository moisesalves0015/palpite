export interface Top10Item {
  rank: number; // 1 to 10
  name: string; // "São Paulo"
  details: string; // "Cerca de 12.3 milhões de habitantes. Maior do país."
  acceptedMatches: string[]; // ["sao paulo", "sp", "sampa"]
}

export interface Top10Category {
  id: string;
  title: string;
  description: string;
  items: Top10Item[];
  isCustom?: boolean;
}

export interface Player {
  id: string;
  name: string;
  score: number;
  strikes: number;
  color: string; // class name or color hex like '#ef4444'
  isEliminated: boolean;
}

export type GameMode = "competitive" | "cooperative";

export interface GameHistoryEntry {
  id: string;
  timestamp: string;
  playerName: string;
  playerColor: string;
  guess: string;
  isCorrect: boolean;
  rankRevealed?: number;
  rewardPoints?: number;
  itemRevealed?: string;
}

export interface GameSession {
  status: "idle" | "setup" | "playing" | "ended";
  mode: GameMode;
  currentCategory: Top10Category | null;
  players: Player[];
  currentPlayerIdx: number;
  revealedRanks: number[]; // Ranks (1-10) that have been successfully guessed
  strikesAllowed: number; // e.g. 3 strikes and you're out
  history: GameHistoryEntry[];
  winnerId: string | null;
}
