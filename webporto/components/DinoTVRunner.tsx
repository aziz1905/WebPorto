'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { PixelCoin, PixelBug, PixelKeycap, PixelTrophy } from './PixelIcons';

interface Obstacle {
  x: number;
  width: number;
  height: number;
  type: 'cactus' | 'bug' | 'glitch';
}

interface TrackCoin {
  id: number;
  x: number;
  y: number;
  collected: boolean;
}

export const DinoTVRunner: React.FC = () => {
  const { playJumpSound, playGameOverSound, playCoinSound, addCoins, unlockAchievement } = useGame();

  const [gameState, setGameState] = useState<'playing' | 'gameover'>('playing');
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [sessionCoins, setSessionCoins] = useState(0);
  const [tvY, setTvY] = useState(0);
  const [isJumping, setIsJumping] = useState(false);
  const [legFrame, setLegFrame] = useState(0);
  const [coinParticles, setCoinParticles] = useState<{ id: number; x: number; y: number }[]>([]);

  const gameLoopRef = useRef<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const trackWidthRef = useRef(1200);

  const velocityRef = useRef(0);
  const tvYRef = useRef(0);
  const obstaclesRef = useRef<Obstacle[]>([
    { x: 650, width: 24, height: 34, type: 'cactus' },
    { x: 1080, width: 24, height: 26, type: 'bug' },
  ]);
  const coinsRef = useRef<TrackCoin[]>([
    { id: 1, x: 420, y: 18, collected: false },
    { id: 2, x: 470, y: 18, collected: false },
    { id: 3, x: 652, y: 55, collected: false },
    { id: 4, x: 880, y: 18, collected: false },
    { id: 5, x: 1082, y: 54, collected: false },
  ]);
  const scoreRef = useRef(0);
  const speedRef = useRef(5.5);
  const nextCoinId = useRef(10);

  // Pantau lebar layar secara dinamis agar track penuh dari kiri ke kanan di semua ukuran layar
  useEffect(() => {
    const updateWidth = () => {
      if (trackRef.current) {
        trackWidthRef.current = Math.max(trackRef.current.clientWidth, 400);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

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
    setSessionCoins(0);
    scoreRef.current = 0;
    tvYRef.current = 0;
    setTvY(0);
    velocityRef.current = 0;
    setIsJumping(false);
    speedRef.current = 5.5;
    const trackW = trackWidthRef.current;
    obstaclesRef.current = [
      { x: Math.min(750, trackW + 40), width: 24, height: 34, type: 'cactus' },
      { x: Math.max(1150, trackW + 20), width: 24, height: 26, type: 'bug' },
    ];
    coinsRef.current = [
      { id: Date.now(), x: 450, y: 18, collected: false },
      { id: Date.now() + 1, x: 500, y: 18, collected: false },
      { id: Date.now() + 2, x: Math.min(752, trackW + 42), y: 55, collected: false },
    ];
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowUp') {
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

      legTimer += delta;
      if (legTimer > 6) {
        setLegFrame((prev) => (prev === 0 ? 1 : 0));
        legTimer = 0;
      }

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

      const moveDistance = speedRef.current * delta;

      obstaclesRef.current = obstaclesRef.current.map((obs) => ({
        ...obs,
        x: obs.x - moveDistance,
      }));

      coinsRef.current = coinsRef.current.map((coin) => ({
        ...coin,
        x: coin.x - moveDistance,
      }));

      if (obstaclesRef.current.length > 0 && obstaclesRef.current[0].x < -50) {
        obstaclesRef.current.shift();
      }
      if (coinsRef.current.length > 0 && coinsRef.current[0].x < -50) {
        coinsRef.current.shift();
      }

      const trackW = trackWidthRef.current;

      const lastObs = obstaclesRef.current[obstaclesRef.current.length - 1];
      if (!lastObs || lastObs.x < trackW - 220) {
        const types: ('cactus' | 'bug' | 'glitch')[] = ['cactus', 'bug', 'glitch'];
        const chosenType = types[Math.floor(Math.random() * types.length)];
        const minGap = 320 + Math.random() * 240;
        const baseX = lastObs ? Math.max(lastObs.x + minGap, trackW + 30) : trackW + 30;

        obstaclesRef.current.push({
          x: baseX,
          width: chosenType === 'glitch' ? 28 : 24,
          height: chosenType === 'cactus' ? 36 : chosenType === 'bug' ? 26 : 30,
          type: chosenType,
        });

        if (Math.random() > 0.25) {
          nextCoinId.current += 1;
          coinsRef.current.push({
            id: nextCoinId.current,
            x: baseX + 2,
            y: 54,
            collected: false,
          });
        }
      }

      const lastCoin = coinsRef.current[coinsRef.current.length - 1];
      if (!lastCoin || lastCoin.x < trackW - 140) {
        nextCoinId.current += 1;
        const coinBaseX = lastCoin
          ? Math.max(lastCoin.x + 170 + Math.random() * 130, trackW + 20)
          : trackW + 20;
        coinsRef.current.push({
          id: nextCoinId.current,
          x: coinBaseX,
          y: Math.random() > 0.5 ? 18 : 50,
          collected: false,
        });
      }

      const tvBox = {
        left: 70,
        right: 70 + 44,
        bottom: tvYRef.current,
        top: tvYRef.current + 42,
      };

      coinsRef.current.forEach((coin) => {
        if (!coin.collected) {
          const coinBox = {
            left: coin.x,
            right: coin.x + 20,
            bottom: coin.y,
            top: coin.y + 20,
          };

          const isCollecting =
            tvBox.right > coinBox.left &&
            tvBox.left < coinBox.right &&
            tvBox.bottom < coinBox.top &&
            tvBox.top > coinBox.bottom;

          if (isCollecting) {
            coin.collected = true;
            addCoins(1);
            playCoinSound();
            setSessionCoins((prev) => prev + 1);

            const particleId = Date.now() + Math.random();
            setCoinParticles((prev) => [
              ...prev,
              { id: particleId, x: coin.x, y: coin.y + 15 },
            ]);
            setTimeout(() => {
              setCoinParticles((prev) => prev.filter((p) => p.id !== particleId));
            }, 700);
          }
        }
      });

      for (const obs of obstaclesRef.current) {
        const obsBox = {
          left: obs.x + 4,
          right: obs.x + obs.width - 4,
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
    <div className="relative w-full select-none z-20">
      {/* PETUNJUK & HUD MINI-GAME RAPI TEPAT DI ATAS TRACK GAMIFIKASI */}
      <div className="max-w-7xl xl:max-w-[1440px] mx-auto px-6 pb-2">
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#0a1438]/90 border-3 border-black shadow-[4px_4px_0_#000]">
          {/* Kiri: Petunjuk Kontrol Rapi (1 baris, jelas, di dekat game) */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-press text-[9px] text-white">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <PixelKeycap label="SPACE" />
              <span className="text-white/60">/</span>
              <PixelKeycap label="TAP" />
              <span className="text-[#5bf08a]">JUMP</span>
            </span>

            <span className="hidden sm:inline text-white/30">|</span>

            <span className="inline-flex items-center gap-1.5 text-[#ffc933] whitespace-nowrap">
              <PixelCoin size={12} />
              <span>COLLECT COINS</span>
            </span>
          </div>

          {/* Kanan: Score & Coin Live Counter */}
          <div className="flex items-center gap-4 font-press text-[9px] sm:text-[10px] whitespace-nowrap">
            <span className="inline-flex items-center gap-1.5 text-[#ffc933]">
              <PixelCoin size={12} className="animate-coin" />
              <span>x{sessionCoins}</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[#5bf08a]">
              <PixelTrophy size={11} />
              <span>HI {highScore.toString().padStart(5, '0')}</span>
            </span>
            <span className="text-white">
              SCORE {score.toString().padStart(5, '0')}
            </span>
          </div>
        </div>
      </div>

      {/* TRACK LARI TV (CLICKABLE AREA - DINAMIS PENUH SELEBAR LAYAR) */}
      <div
        ref={trackRef}
        onClick={jump}
        className="relative w-full h-36 cursor-pointer overflow-hidden"
        title="Tekan [SPACE] atau Klik di area lintasan untuk melompat!"
      >
        {/* Partikel Efek Koin +100 saat Diambil */}
        {coinParticles.map((cp) => (
          <span
            key={cp.id}
            className="absolute z-40 inline-flex items-center gap-1 font-press text-[10px] text-[#ffc933] font-bold drop-shadow-[2px_2px_0_#000] animate-bounce pointer-events-none"
            style={{
              left: `${cp.x}px`,
              bottom: `${cp.y}px`,
            }}
          >
            <span>+10</span>
            <PixelCoin size={12} />
          </span>
        ))}

        {/* KOIN-KOIN PIXEL EMAS DI LINTASAN */}
        {coinsRef.current.map((coin) => {
          if (coin.collected) return null;
          return (
            <div
              key={coin.id}
              className="absolute z-25 flex items-center justify-center animate-coin pointer-events-none"
              style={{
                left: `${coin.x}px`,
                bottom: `${coin.y}px`,
                width: '20px',
                height: '20px',
              }}
            >
              <PixelCoin size={18} />
            </div>
          );
        })}

        {/* KARAKTER: TV CRT Retro Berkaki dengan Foto M. Aziz Sukandar */}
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
            <div className="w-1.5 h-1.5 bg-[#ff3b5c] border border-black -translate-y-2.5 -translate-x-1" />
            <div className="w-0.5 h-3.5 bg-black rotate-25 origin-bottom ml-1" />
            <div className="w-1.5 h-1.5 bg-[#4ee2ec] border border-black -translate-y-2.5 translate-x-1" />
          </div>

          {/* Bodi Televisi Retro */}
          <div className="w-12 h-10 bg-[#ffc933] border-3 border-black shadow-[2px_2px_0_#000] p-1 flex items-center justify-between relative">
            {/* Layar Kaca TV Berisi Foto M. Aziz Sukandar */}
            <div className="w-7 h-7 bg-black border border-black overflow-hidden relative">
              <img
                src="/profile.jpg"
                alt="M. Aziz Sukandar TV Face"
                className="w-full h-full object-cover object-top pixelated"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white/25 via-transparent to-black/30 pointer-events-none" />
            </div>

            {/* Knobs TV */}
            <div className="flex flex-col gap-1 pr-0.5">
              <div className="w-2 h-2 bg-black" />
              <div className="w-2 h-2 bg-black" />
              <div className="w-2 h-1 bg-[#ff3b5c] border border-black" />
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

        {/* Rintangan 100% Pixel Art */}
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
              <div className="w-full h-full bg-[#16a34a] border-2 border-black relative shadow-[2px_2px_0_rgba(0,0,0,0.4)]">
                <div className="absolute top-2 -left-2 w-2 h-3 bg-[#16a34a] border-2 border-black" />
                <div className="absolute top-4 -right-2 w-2 h-3 bg-[#16a34a] border-2 border-black" />
                <div className="absolute top-1 left-1 w-1 h-4 bg-[#5bf08a]" />
              </div>
            )}
            {obs.type === 'bug' && (
              <div className="w-full h-full flex items-end justify-center">
                <PixelBug size={26} />
              </div>
            )}
            {obs.type === 'glitch' && (
              <div className="w-full h-full bg-[#7e22ce] border-2 border-black flex flex-col justify-between p-1 shadow-[2px_2px_0_rgba(0,0,0,0.4)]">
                <div className="w-full h-1.5 bg-[#4ee2ec]" />
                <div className="w-3/4 h-1.5 bg-[#ffc933]" />
                <div className="w-full h-1.5 bg-[#ff3b5c]" />
              </div>
            )}
          </div>
        ))}

        {/* Game Over Banner */}
        {gameState === 'gameover' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-40 bg-black/45">
            <div className="pixel-panel bg-[#232842] px-5 py-3 text-center flex flex-col items-center gap-1.5">
              <span className="font-press text-xs sm:text-sm text-[#ff3b5c]">
                GAME OVER! SCORE: {score}
              </span>
              <span className="inline-flex items-center gap-1.5 font-press text-[10px] text-[#ffc933]">
                <PixelCoin size={12} />
                <span>COINS: +{sessionCoins}</span>
              </span>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  restartGame();
                }}
                className="retro-btn px-4 py-1.5 bg-[#5bf08a] text-black font-press text-[10px] font-bold mt-1 hover:bg-[#7ef5a3]"
              >
                [SPACE / TAP] RESTART
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
