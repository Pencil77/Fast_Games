
import React from 'react';
import { Grid } from '../types';
import Tile from './Tile';

interface BoardProps {
  grid: Grid;
  gameOver: boolean;
  won: boolean;
  onRestart: () => void;
}

const Board: React.FC<BoardProps> = ({ grid, gameOver, won, onRestart }) => {
  // Extract non-null tiles for rendering
  const tiles = grid.flat().filter(t => t !== null);

  return (
    <div className="relative bg-[#bbada0] p-3 rounded-lg w-full max-w-[400px] aspect-square shadow-xl">
      {/* Background cells */}
      <div className="grid grid-cols-4 grid-rows-4 gap-3 w-full h-full">
        {Array(16).fill(0).map((_, i) => (
          <div key={i} className="bg-[#cdc1b4] rounded-md w-full h-full" />
        ))}
      </div>

      {/* Tiles layer */}
      <div className="absolute top-3 left-3 right-3 bottom-3 pointer-events-none">
        {tiles.map(tile => (
          <Tile key={tile!.id} tile={tile!} />
        ))}
      </div>

      {/* Overlays */}
      {(gameOver || won) && (
        <div className="absolute inset-0 bg-[#eee4da] bg-opacity-70 flex flex-col items-center justify-center rounded-lg z-20 animate-fade-in">
          <h2 className="text-5xl font-bold mb-4 text-[#776e65]">
            {won ? 'You Win!' : 'Game Over!'}
          </h2>
          <button
            onClick={onRestart}
            className="bg-[#8f7a66] text-white px-6 py-3 rounded-md font-bold text-xl hover:bg-[#7f6a56] transition-colors"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default Board;
