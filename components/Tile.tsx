
import React from 'react';
import { TileData } from '../types';
import { TILE_COLORS, DEFAULT_TILE_STYLE } from '../constants';

interface TileProps {
  tile: TileData;
}

const Tile: React.FC<TileProps> = ({ tile }) => {
  const styles = TILE_COLORS[tile.value] || DEFAULT_TILE_STYLE;
  
  // The outer div handles positioning (translate). 
  // We use transition-all here so the tile slides smoothly between cells.
  // The inner div handles the visual style and the "pop/merge" scale animations.
  return (
    <div
      className="absolute inset-0 transition-all duration-150 ease-out pointer-events-none"
      style={{
        transform: `translate(${tile.col * 100}%, ${tile.row * 100}%)`,
        width: '25%',
        height: '25%',
        padding: '6px',
        zIndex: tile.mergedFrom ? 10 : 1 // Ensure merging tiles appear above others
      }}
    >
      <div
        className={`
          w-full h-full flex items-center justify-center 
          rounded-lg font-extrabold shadow-[0_10px_18px_rgba(50,40,30,0.22)]
          ${styles.bg} ${styles.text} ${styles.size || 'text-4xl'}
          ${tile.mergedFrom ? 'tile-merge' : 'tile-pop'}
        `}
      >
        <div className="w-full h-full flex items-center justify-center rounded-md bg-gradient-to-b from-white/35 via-white/10 to-transparent border border-white/15">
          {tile.value}
        </div>
      </div>
    </div>
  );
};

export default Tile;
