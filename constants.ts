
export const GRID_SIZE = 4;

export const TILE_COLORS: Record<number, { bg: string; text: string; size?: string }> = {
  2: { bg: 'bg-[#eee4da]', text: 'text-[#776e65]' },
  4: { bg: 'bg-[#ede0c8]', text: 'text-[#776e65]' },
  8: { bg: 'bg-[#f2b179]', text: 'text-white' },
  16: { bg: 'bg-[#f59563]', text: 'text-white' },
  32: { bg: 'bg-[#f67c5f]', text: 'text-white' },
  64: { bg: 'bg-[#f65e3b]', text: 'text-white' },
  128: { bg: 'bg-[#edcf72]', text: 'text-white', size: 'text-3xl' },
  256: { bg: 'bg-[#edcc61]', text: 'text-white', size: 'text-3xl' },
  512: { bg: 'bg-[#edc850]', text: 'text-white', size: 'text-3xl' },
  1024: { bg: 'bg-[#edc53f]', text: 'text-white', size: 'text-2xl' },
  2048: { bg: 'bg-[#edc22e]', text: 'text-white', size: 'text-2xl' },
  4096: { bg: 'bg-[#3d3a33]', text: 'text-white', size: 'text-2xl' },
  8192: { bg: 'bg-[#2b2723]', text: 'text-white', size: 'text-xl' },
};

export const DEFAULT_TILE_STYLE = { bg: 'bg-[#2f2b27]', text: 'text-white', size: 'text-xl' };
