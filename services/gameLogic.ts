
import { Grid, Direction, TileData } from '../types';
// Fix: GRID_SIZE is exported from constants.ts, not types.ts
import { GRID_SIZE } from '../constants';

let nextId = 0;

export const createEmptyGrid = (): Grid => 
  Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(null));

export const getRandomEmptyCell = (grid: Grid): { row: number; col: number } | null => {
  const emptyCells = [];
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (!grid[r][c]) emptyCells.push({ row: r, col: c });
    }
  }
  if (emptyCells.length === 0) return null;
  return emptyCells[Math.floor(Math.random() * emptyCells.length)];
};

export const spawnTile = (grid: Grid): Grid => {
  const cell = getRandomEmptyCell(grid);
  if (!cell) return grid;

  const newGrid = grid.map(row => [...row]);
  newGrid[cell.row][cell.col] = {
    id: nextId++,
    value: Math.random() < 0.9 ? 2 : 4,
    row: cell.row,
    col: cell.col
  };
  return newGrid;
};

const slideRow = (row: (TileData | null)[]): { newRow: (TileData | null)[], scoreInc: number } => {
  const filtered = row.filter(t => t !== null) as TileData[];
  const newRow: (TileData | null)[] = [];
  let scoreInc = 0;

  for (let i = 0; i < filtered.length; i++) {
    if (filtered[i + 1] && filtered[i].value === filtered[i + 1].value) {
      const combinedValue = filtered[i].value * 2;
      newRow.push({
        ...filtered[i],
        value: combinedValue,
        mergedFrom: [filtered[i], filtered[i + 1]]
      });
      scoreInc += combinedValue;
      i++;
    } else {
      newRow.push({ ...filtered[i], mergedFrom: undefined });
    }
  }

  while (newRow.length < GRID_SIZE) {
    newRow.push(null);
  }

  return { newRow, scoreInc };
};

export const moveGrid = (grid: Grid, direction: Direction): { newGrid: Grid; scoreInc: number; moved: boolean } => {
  let scoreInc = 0;
  let moved = false;
  const newGrid = createEmptyGrid();

  const process = (r: number, c: number, newR: number, newC: number, val: TileData | null) => {
    if (val) {
        newGrid[newR][newC] = { ...val, row: newR, col: newC };
        if (r !== newR || c !== newC) moved = true;
    }
  };

  if (direction === 'LEFT' || direction === 'RIGHT') {
    for (let r = 0; r < GRID_SIZE; r++) {
      const row = grid[r];
      const targetRow = direction === 'LEFT' ? row : [...row].reverse();
      const { newRow, scoreInc: rowScore } = slideRow(targetRow);
      scoreInc += rowScore;
      
      const finalRow = direction === 'LEFT' ? newRow : [...newRow].reverse();
      for (let c = 0; c < GRID_SIZE; c++) {
        if (finalRow[c]) {
            if (!grid[r][c] || grid[r][c]?.id !== finalRow[c]?.id || grid[r][c]?.value !== finalRow[c]?.value) moved = true;
            newGrid[r][c] = { ...finalRow[c]!, row: r, col: c };
        }
      }
    }
  } else {
    // UP or DOWN
    for (let c = 0; c < GRID_SIZE; c++) {
      const col = [grid[0][c], grid[1][c], grid[2][c], grid[3][c]];
      const targetCol = direction === 'UP' ? col : [...col].reverse();
      const { newRow: newCol, scoreInc: colScore } = slideRow(targetCol);
      scoreInc += colScore;

      const finalCol = direction === 'UP' ? newCol : [...newCol].reverse();
      for (let r = 0; r < GRID_SIZE; r++) {
        if (finalCol[r]) {
             if (!grid[r][c] || grid[r][c]?.id !== finalCol[r]?.id || grid[r][c]?.value !== finalCol[r]?.value) moved = true;
             newGrid[r][c] = { ...finalCol[r]!, row: r, col: c };
        }
      }
    }
  }

  return { newGrid, scoreInc, moved };
};

export const isGameOver = (grid: Grid): boolean => {
  if (getRandomEmptyCell(grid)) return false;

  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      const current = grid[r][c];
      if (!current) continue;

      // Check right
      if (c < GRID_SIZE - 1 && grid[r][c + 1]?.value === current.value) return false;
      // Check down
      if (r < GRID_SIZE - 1 && grid[r + 1][c]?.value === current.value) return false;
    }
  }
  return true;
};

export const hasWon = (grid: Grid): boolean => {
  for (let r = 0; r < GRID_SIZE; r++) {
    for (let c = 0; c < GRID_SIZE; c++) {
      if (grid[r][c]?.value === 2048) return true;
    }
  }
  return false;
};
