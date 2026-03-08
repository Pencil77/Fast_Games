
import React, { useState, useEffect, useCallback, useRef } from 'react';
import Board from './components/Board';
import { Direction, GameState } from './types';
import { createEmptyGrid, spawnTile, moveGrid, isGameOver, hasWon } from './services/gameLogic';
import { audioService } from './services/audioService';

const App: React.FC = () => {
  const [isMuted, setIsMuted] = useState(audioService.getMuted());
  const [state, setState] = useState<GameState>(() => {
    const initialGrid = spawnTile(spawnTile(createEmptyGrid()));
    return {
      grid: initialGrid,
      score: 0,
      bestScore: Number(localStorage.getItem('best-2048')) || 0,
      gameOver: false,
      won: false,
      history: []
    };
  });

  const restart = () => {
    const initialGrid = spawnTile(spawnTile(createEmptyGrid()));
    setState(prev => ({
      ...prev,
      grid: initialGrid,
      score: 0,
      gameOver: false,
      won: false,
      history: []
    }));
  };

  const toggleMute = () => {
    const newMute = !isMuted;
    audioService.setMuted(newMute);
    setIsMuted(newMute);
  };

  const undo = () => {
    if (state.history.length === 0) return;
    audioService.playMove();
    const last = state.history[state.history.length - 1];
    setState(prev => ({
      ...prev,
      grid: last.grid,
      score: last.score,
      history: prev.history.slice(0, -1),
      gameOver: false,
      won: hasWon(last.grid)
    }));
  };

  const handleMove = useCallback((direction: Direction) => {
    if (state.gameOver) return;

    setState(prev => {
      const { newGrid, scoreInc, moved } = moveGrid(prev.grid, direction);
      
      if (!moved) return prev;

      // Play sound logic
      if (scoreInc > 0) {
        audioService.playMerge();
      } else {
        audioService.playMove();
      }

      const gridWithSpawn = spawnTile(newGrid);
      const newScore = prev.score + scoreInc;
      const newBest = Math.max(newScore, prev.bestScore);
      const gameIsOver = isGameOver(gridWithSpawn);
      const userWon = hasWon(gridWithSpawn);

      if (gameIsOver) audioService.playGameOver();
      if (userWon && !prev.won) audioService.playWin();

      if (newBest > prev.bestScore) {
        localStorage.setItem('best-2048', newBest.toString());
      }

      return {
        ...prev,
        grid: gridWithSpawn,
        score: newScore,
        bestScore: newBest,
        gameOver: gameIsOver,
        won: prev.won || userWon,
        history: [...prev.history, { grid: prev.grid, score: prev.score }].slice(-20)
      };
    });
  }, [state.gameOver]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          e.preventDefault();
          handleMove('UP');
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          e.preventDefault();
          handleMove('DOWN');
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          e.preventDefault();
          handleMove('LEFT');
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          e.preventDefault();
          handleMove('RIGHT');
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleMove]);

  // Touch controls
  const touchStart = useRef<{ x: number, y: number } | null>(null);
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStart.current) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    const absX = Math.abs(dx);
    const absY = Math.abs(dy);

    if (Math.max(absX, absY) > 30) {
      if (absX > absY) {
        handleMove(dx > 0 ? 'RIGHT' : 'LEFT');
      } else {
        handleMove(dy > 0 ? 'DOWN' : 'UP');
      }
    }
    touchStart.current = null;
  };

  return (
    <div 
      className="min-h-screen flex flex-col items-center px-4 py-8 select-none touch-none bg-gradient-to-b from-[#faf8ef] via-[#f5f0e6] to-[#efe6d6]"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <header className="w-full max-w-[420px] flex flex-col gap-4 mb-6 bg-white/35 backdrop-blur-sm border border-white/40 p-4 rounded-2xl shadow-[0_10px_30px_rgba(119,110,101,0.12)]">
        <div className="flex justify-between items-center">
          <h1 className="text-6xl font-extrabold text-[#776e65]">2048</h1>
          <div className="flex gap-2">
            <div className="bg-gradient-to-b from-[#bdaea0] to-[#aa9888] px-4 py-2 rounded-xl text-white text-center min-w-[86px] shadow-md">
              <div className="text-xs font-bold uppercase opacity-80">Score</div>
              <div className="text-xl font-bold">{state.score}</div>
            </div>
            <div className="bg-gradient-to-b from-[#bdaea0] to-[#aa9888] px-4 py-2 rounded-xl text-white text-center min-w-[86px] shadow-md">
              <div className="text-xs font-bold uppercase opacity-80">Best</div>
              <div className="text-xl font-bold">{state.bestScore}</div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-between gap-3 items-center text-[#776e65]">
          <p className="text-lg font-medium leading-tight">
            Join the numbers and get to the <strong>2048 tile!</strong>
          </p>
          <div className="flex gap-2">
            <button
              onClick={toggleMute}
              className="bg-gradient-to-b from-[#bdaea0] to-[#aa9888] text-white p-2.5 rounded-xl hover:brightness-95 active:scale-95 transition-all shadow-md flex items-center justify-center"
              title={isMuted ? "Unmute" : "Mute"}
            >
              {isMuted ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
                </svg>
              )}
            </button>
            <button
              onClick={undo}
              disabled={state.history.length === 0}
              className={`px-4 py-2.5 rounded-xl font-bold text-white transition-all shadow-md ${state.history.length === 0 ? 'bg-gray-300 cursor-not-allowed' : 'bg-gradient-to-b from-[#9f8a76] to-[#8f7a66] hover:brightness-95 active:scale-95'}`}
            >
              Undo
            </button>
            <button
              onClick={restart}
              className="bg-gradient-to-b from-[#9f8a76] to-[#8f7a66] text-white px-4 py-2.5 rounded-xl font-bold hover:brightness-95 active:scale-95 transition-all shadow-md"
            >
              New Game
            </button>
          </div>
        </div>
      </header>

      <main className="w-full max-w-[400px]">
        <Board 
          grid={state.grid} 
          gameOver={state.gameOver} 
          won={state.won} 
          onRestart={restart} 
        />
      </main>

      <footer className="mt-12 text-[#6d645a] text-center max-w-[600px] px-4">
        <h4 className="font-bold text-lg mb-2 underline decoration-[#edc22e] decoration-4">HOW TO PLAY:</h4>
        <p className="text-sm">
          Use your <strong>arrow keys</strong> or <strong>swipe</strong> to move the tiles. 
          When two tiles with the same number touch, they <strong>merge into one!</strong>
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs text-[#8b8178]">
          <span>Responsive 2048 Game</span>
          <span>Built with React + Tailwind</span>
          <span>© 2024 Classic 2048 Edition</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
