'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  reward: number;
  unlocked: boolean;
}

interface GameContextType {
  coins: number;
  score: number;
  soundEnabled: boolean;
  isNightMode: boolean;
  achievements: Achievement[];
  notification: string | null;
  toggleSound: () => void;
  toggleDayNight: () => void;
  setNightMode: (val: boolean) => void;
  addCoins: (amount?: number) => void;
  unlockAchievement: (id: string) => void;
  playCoinSound: () => void;
  playJumpSound: () => void;
  playGameOverSound: () => void;
  playLevelUpSound: () => void;
  playClickSound: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [coins, setCoins] = useState(10);
  const [score, setScore] = useState(1000);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isNightMode, setIsNightMode] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: 'FIRST_LOGIN',
      title: 'Press Start',
      desc: 'Mendarat di portofolio M. Aziz Sukandar',
      reward: 100,
      unlocked: true,
    },
    {
      id: 'DINO_RUNNER',
      title: 'TV Runner Champion',
      desc: 'Mencapai skor 100+ di mini game TV Dino Runner',
      reward: 500,
      unlocked: false,
    },
    {
      id: 'DAY_NIGHT',
      title: 'Night Shift',
      desc: 'Aktifkan mode malam di dashboard',
      reward: 150,
      unlocked: false,
    },
    {
      id: 'COIN_HUNTER',
      title: 'Coin Hunter',
      desc: 'Pukul Blok Misteri [?] minimal 5 kali',
      reward: 250,
      unlocked: false,
    },
    {
      id: 'EXPLORE_PROJECTS',
      title: 'Cartridge Scout',
      desc: 'Jelajahi dan pilih salah satu filter proyek',
      reward: 150,
      unlocked: false,
    },
    {
      id: 'DOWNLOAD_CV',
      title: 'Recruiter Quest',
      desc: 'Download atau klik tombol Resume / CV',
      reward: 300,
      unlocked: false,
    },
  ]);

  const getAudioContext = () => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    return new AudioCtx();
  };

  const playCoinSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = 'square';
      osc1.frequency.setValueAtTime(987.77, now);
      gain1.gain.setValueAtTime(0.12, now);
      gain1.gain.exponentialRampToValueAtTime(0.01, now + 0.1);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.1);

      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = 'square';
      osc2.frequency.setValueAtTime(1318.51, now + 0.08);
      gain2.gain.setValueAtTime(0.15, now + 0.08);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.08);
      osc2.stop(now + 0.35);
    } catch {}
  };

  const playJumpSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(880, now + 0.12);
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.12);
    } catch {}
  };

  const playGameOverSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.linearRampToValueAtTime(80, now + 0.35);
      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.35);
    } catch {}
  };

  const playLevelUpSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        const now = ctx.currentTime + i * 0.1;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.12, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.15);
      });
    } catch {}
  };

  const playClickSound = () => {
    if (!soundEnabled) return;
    try {
      const ctx = getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.05);
    } catch {}
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => !prev);
  };

  const toggleDayNight = () => {
    setIsNightMode((prev) => {
      const next = !prev;
      if (next) unlockAchievement('DAY_NIGHT');
      return next;
    });
    playClickSound();
  };

  const setNightMode = (val: boolean) => {
    setIsNightMode(val);
  };

  const addCoins = (amount = 1) => {
    setCoins((prev) => prev + amount);
    setScore((prev) => prev + amount * 100);
    playCoinSound();

    if (coins + amount >= 15) {
      unlockAchievement('COIN_HUNTER');
    }
  };

  const unlockAchievement = (id: string) => {
    setAchievements((prev) =>
      prev.map((ach) => {
        if (ach.id === id && !ach.unlocked) {
          setNotification(`★ UNLOCKED: ${ach.title} (+${ach.reward} PTS)!`);
          setScore((s) => s + ach.reward);
          playLevelUpSound();
          setTimeout(() => setNotification(null), 3500);
          return { ...ach, unlocked: true };
        }
        return ach;
      })
    );
  };

  return (
    <GameContext.Provider
      value={{
        coins,
        score,
        soundEnabled,
        isNightMode,
        achievements,
        notification,
        toggleSound,
        toggleDayNight,
        setNightMode,
        addCoins,
        unlockAchievement,
        playCoinSound,
        playJumpSound,
        playGameOverSound,
        playLevelUpSound,
        playClickSound,
      }}
    >
      {children}

      {/* Floating Retro Achievement Toast */}
      {notification && (
        <div className="fixed top-20 right-6 z-50 animate-bounce">
          <div className="bg-[#ffc933] text-black border-4 border-black p-3 font-press text-xs shadow-[5px_5px_0_#000] flex items-center gap-2">
            <span className="text-xl">🏆</span>
            <div>
              <span className="block font-bold text-[10px]">ACHIEVEMENT GET!</span>
              <span className="block text-xs">{notification}</span>
            </div>
          </div>
        </div>
      )}
    </GameContext.Provider>
  );
};

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
