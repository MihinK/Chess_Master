export type GameResult = '*' | '0-1' | '1-0' | '1/2-1/2';

export type GameStatus = 'aborted' | 'active' | 'completed';

export interface GameMove {
  fenAfter?: string;
  playedAt: Date;
  san?: string;
  uci: string;
}

export interface Game {
  academyId?: string;
  blackPlayerId: string;
  fen: string;
  moves: GameMove[];
  pgn: string;
  result?: GameResult;
  status: GameStatus;
  whitePlayerId: string;
}
