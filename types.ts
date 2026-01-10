
export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface TileData {
  id: number;
  value: number;
  row: number;
  col: number;
  mergedFrom?: TileData[];
}

export type Grid = (TileData | null)[][];

export interface GameState {
  grid: Grid;
  score: number;
  bestScore: number;
  gameOver: boolean;
  won: boolean;
  history: { grid: Grid; score: number }[];
}

export interface AIHint {
  move: Direction;
  reason: string;
}
