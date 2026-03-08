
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
    <div className="relative bg-gradient-to-b from-[#b8aa9c] to-[#aa9b8a] p-3 rounded-2xl w-full max-w-[420px] aspect-square shadow-[0_18px_34px_rgba(119,110,101,0.28)] border border-white/25">
      {/* Background cells */}
      <div className="grid grid-cols-4 grid-rows-4 gap-3 w-full h-full">
        {Array(16).fill(0).map((_, i) => (
          <div key={i} className="bg-gradient-to-b from-[#cec2b6] to-[#c2b5a8] rounded-lg w-full h-full shadow-inner" />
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
        <div className="absolute inset-0 bg-[#eee4da]/75 backdrop-blur-[1px] flex flex-col items-center justify-center rounded-2xl z-20 animate-fade-in">
          <h2 className="text-5xl font-bold mb-4 text-[#776e65]">
            {won ? 'You Win!' : 'Game Over!'}
          </h2>
          <button
            onClick={onRestart}
            className="bg-gradient-to-b from-[#9f8a76] to-[#8f7a66] text-white px-6 py-3 rounded-xl font-bold text-xl hover:brightness-95 active:scale-95 transition-all shadow-lg"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default Board;
