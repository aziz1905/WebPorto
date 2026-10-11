'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';

interface Obstacle {
  x: number;
  width: number;
  height: number;
  type: 'cactus' | 'bug' | 'glitch';
}

export const DinoTVRunner: React.FC = () => {
  const { playJumpSound, playGameOverSound, addCoins, unlockAchievement, isNightMode } = useGame();

  const [gameState, setGameState] = useState<'playing' | 'gameover'>('playing');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [tvY, setTvY] = useState(0); // 0 = di atas rumput
  const [isJumping, setIsJumping] = useState(false);
  const [legFrame, setLegFrame] = useState(0);

  const gameLoopRef = useRef<number | null>(null);

  // Fisika loncat
  const velocityRef = useRef(0);
  const tvYRef = useRef(0);
  const obstaclesRef = useRef<Obstacle[]>([
    { x: 750, width: 22, height: 34, type: 'cactus' },
  ]);
  const scoreRef = useRef(0);
  const speedRef = useRef(5.5);

  const jump = () => {
    if (gameState === 'gameover') {
      restartGame();
      return;
    }

    if (!isJumping && tvYRef.current <= 2) {
      velocityRef.current = 13.5;
      setIsJumping(true);
      playJumpSound();
    }
  };

  const restartGame = () => {
    setGameState('playing');
    setScore(0);
    scoreRef.current = 0;
    tvYRef.current = 0;
    setTvY(0);
    velocityRef.current = 0;
    setIsJumping(false);
    speedRef.current = 5.5;
    obstaclesRef.current = [
      { x: 800, width: 22, height: 34, type: 'cactus' },
    ];
  };

  // Keyboard Spacebar / ArrowUp listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
        // Hanya cegah scroll jika target bukan input/textarea
        if (
          document.activeElement?.tagName !== 'INPUT' &&
          document.activeElement?.tagName !== 'TEXTAREA'
        ) {
          e.preventDefault();
          jump();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, isJumping]);

  // Main Game Loop yang berjalan langsung di latar belakang
  useEffect(() => {
    if (gameState !== 'playing') {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
      return;
    }

    let lastFrameTime = performance.now();
    let legTimer = 0;

    const loop = (currentTime: number) => {
      const delta = Math.min(2.0, (currentTime - lastFrameTime) / 16.66);
      lastFrameTime = currentTime;

      // Update TV Jump Physics
      if (tvYRef.current > 0 || velocityRef.current > 0) {
        tvYRef.current += velocityRef.current * delta;
        velocityRef.current -= 0.85 * delta;
        if (tvYRef.current <= 0) {
          tvYRef.current = 0;
          velocityRef.current = 0;
          setIsJumping(false);
        }
        setTvY(Math.round(tvYRef.current));
      }

      // Animasi langkah kaki
      legTimer += delta;
      if (legTimer > 6) {
        setLegFrame((prev) => (prev === 0 ? 1 : 0));
        legTimer = 0;
      }

      // Update Skor
      scoreRef.current += 0.22 * delta;
      const currentScoreInt = Math.floor(scoreRef.current);
      setScore(currentScoreInt);

      if (currentScoreInt > highScore) {
        setHighScore(currentScoreInt);
      }

      if (currentScoreInt >= 100) {
        unlockAchievement('DINO_RUNNER');
      }

      speedRef.current = 5.5 + Math.min(6, currentScoreInt / 90);

      // Gerakkan rintangan
      const moveDistance = speedRef.current * delta;
      obstaclesRef.current = obstaclesRef.current.map((obs) => ({
        ...obs,
        x: obs.x - moveDistance,
      }));

      // Hapus rintangan yang keluar ke kiri
      if (obstaclesRef.current.length > 0 && obstaclesRef.current[0].x < -50) {
        obstaclesRef.current.shift();
      }

      // Spawn rintangan baru
      const lastObs = obstaclesRef.current[obstaclesRef.current.length - 1];
      if (!lastObs || lastObs.x < 550) {
        const types: ('cactus' | 'bug' | 'glitch')[] = ['cactus', 'bug', 'glitch'];
        const chosenType = types[Math.floor(Math.random() * types.length)];
        const minGap = 320 + Math.random() * 260;
        obstaclesRef.current.push({
          x: (lastObs ? lastObs.x : 800) + minGap,
          width: chosenType === 'glitch' ? 28 : 22,
          height: chosenType === 'cactus' ? 36 : chosenType === 'bug' ? 26 : 30,
          type: chosenType,
        });
      }

      // Hitbox Collision Detection (TV posisi x=70, w=44, h=42)
      const tvBox = {
        left: 70,
        right: 70 + 44,
        bottom: tvYRef.current,
        top: tvYRef.current + 42,
      };

      for (const obs of obstaclesRef.current) {
        const obsBox = {
          left: obs.x + 3,
          right: obs.x + obs.width - 3,
          bottom: 0,
          top: obs.height - 4,
        };

        const isColliding =
          tvBox.right > obsBox.left &&
          tvBox.left < obsBox.right &&
          tvBox.bottom < obsBox.top;

        if (isColliding) {
          setGameState('gameover');
          playGameOverSound();
          if (currentScoreInt > 10) {
            addCoins(Math.floor(currentScoreInt / 20));
          }
          return;
        }
      }

      gameLoopRef.current = requestAnimationFrame(loop);
    };

    gameLoopRef.current = requestAnimationFrame(loop);

    return () => {
      if (gameLoopRef.current) cancelAnimationFrame(gameLoopRef.current);
    };
  }, [gameState]);

  return (
    <div
      onClick={jump}
      className="relative w-full h-32 select-none cursor-pointer overflow-hidden z-20"
      title="Tekan [SPASI] atau Klik di sini untuk membuat TV melompat!"
    >
      {/* HUD Score Menyatu dengan Latar Langit (Tanpa Kotak Hitam Pop-up) */}
      <div className="absolute top-2 right-6 sm:right-10 z-30 font-press text-[11px] flex items-center gap-4 text-white drop-shadow-[2px_2px_0_#000]">
        <span className="text-[#5bf08a]">HI: {highScore.toString().padStart(5, '0')}</span>
        <span className="text-[#ffc933]">SCORE: {score.toString().padStart(5, '0')}</span>
        <span className="hidden sm:inline-block px-2 py-0.5 bg-black/60 border border-black text-[9px] text-white/90">
          [SPACE / TAP TO JUMP]
        </span>
      </div>

      {/* KARAKTER: TV CRT Retro Berkaki dengan Foto M. Aziz Sukandar Berlari di Atas Tanah */}
      <div
        className="absolute left-[70px] z-30 flex flex-col items-center"
        style={{
          bottom: `${tvY}px`,
          transition: isJumping ? 'none' : 'bottom 0.05s linear',
        }}
      >
        {/* Antena TV */}
        <div className="flex items-end justify-center w-8 h-3.5 relative">
          <div className="w-0.5 h-3.5 bg-black -rotate-25 origin-bottom" />
          <div className="w-1 h-1 bg-rose-500 border border-black -translate-y-2.5 -translate-x-1" />
          <div className="w-0.5 h-3.5 bg-black rotate-25 origin-bottom ml-1" />
          <div className="w-1 h-1 bg-cyan-400 border border-black -translate-y-2.5 translate-x-1" />
        </div>

        {/* Bodi Televisi Retro */}
        <div className="w-12 h-10 bg-[#eab308] border-3 border-black shadow-[2px_2px_0_#000] p-1 flex items-center justify-between relative">
          {/* Layar Kaca TV Berisi Foto M. Aziz Sukandar */}
          <div className="w-7 h-7 bg-black border border-black overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"
              alt="M. Aziz Sukandar TV Face"
              className="w-full h-full object-cover pixelated"
            />
            {/* CRT Scanline Gloss */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-black/30 pointer-events-none" />
          </div>

          {/* Knobs TV */}
          <div className="flex flex-col gap-1 pr-0.5">
            <div className="w-2 h-2 bg-black" />
            <div className="w-2 h-2 bg-black" />
            <div className="w-2 h-1 bg-rose-600 border border-black" />
          </div>
        </div>

        {/* Kaki Berlari Bergantian */}
        <div className="w-10 flex justify-between px-2 pt-0.5">
          <div
            className={`w-1.5 h-2.5 bg-black transition-transform ${
              legFrame === 0 ? '-rotate-20' : 'rotate-20'
            }`}
          />
          <div
            className={`w-1.5 h-2.5 bg-black transition-transform ${
              legFrame === 0 ? 'rotate-20' : '-rotate-20'
            }`}
          />
        </div>
      </div>

      {/* Rintangan yang Meluncur di Atas Rumput */}
      {obstaclesRef.current.map((obs, idx) => (
        <div
          key={idx}
          className="absolute bottom-0 z-20 flex flex-col items-center justify-end"
          style={{
            left: `${obs.x}px`,
            width: `${obs.width}px`,
            height: `${obs.height}px`,
          }}
        >
          {obs.type === 'cactus' && (
            <div className="w-full h-full bg-[#16a34a] border-2 border-black relative shadow-[2px_2px_0_rgba(0,0,0,0.3)]">
              <div className="absolute top-2 -left-2 w-2 h-3 bg-[#16a34a] border border-black" />
              <div className="absolute top-4 -right-2 w-2 h-3 bg-[#16a34a] border border-black" />
            </div>
          )}
          {obs.type === 'bug' && (
            <div className="w-full h-full bg-[#dc2626] border-2 border-black flex items-center justify-center font-press text-[10px] text-white shadow-[2px_2px_0_rgba(0,0,0,0.3)]">
              👾
            </div>
          )}
          {obs.type === 'glitch' && (
            <div className="w-full h-full bg-[#9333ea] border-2 border-black flex flex-col justify-between p-0.5 shadow-[2px_2px_0_rgba(0,0,0,0.3)]">
              <div className="w-full h-1 bg-[#38bdf8]" />
              <div className="w-full h-1 bg-[#f43f5e]" />
            </div>
          )}
        </div>
      ))}

      {/* Game Over Banner Halus (Tanpa Menutup Layar dengan Kotak Hitam Jelek) */}
      {gameState === 'gameover' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center z-40 bg-black/40 backdrop-blur-[1px] animate-in fade-in">
          <div className="bg-[#232842] border-3 border-black p-3.5 shadow-[5px_5px_0_#000] text-center flex flex-col items-center">
            <span className="font-press text-sm sm:text-base text-rose-500 mb-1">
              GAME OVER! SCORE: {score}
            </span>
            <button
              onClick={(e) => {
                e.stopPropagation();
                restartGame();
              }}
              className="retro-btn px-4 py-1.5 bg-[#5bf08a] text-black font-press text-xs font-bold shadow-[2px_2px_0_#000] mt-1 hover:bg-[#7ef5a3]"
            >
              TAP / SPACE TO RESTART 🔁
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
