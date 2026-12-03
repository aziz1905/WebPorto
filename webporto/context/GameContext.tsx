'use client';

import React, { createContext, useContext, useState, useRef, useEffect } from 'react';
import { PixelTrophy } from '../components/PixelIcons';

export type Language = 'id' | 'en';

export interface Achievement {
  id: string;
  title: string;
  desc: string;
  descEn: string;
  reward: number;
  unlocked: boolean;
}

export const BGM_UNLOCK_SCORE = 500;

interface GameContextType {
  coins: number;
  score: number;
  bgmTargetScore: number;
  soundEnabled: boolean;
  bgmUnlocked: boolean;
  bgmPlaying: boolean;
  isNightMode: boolean;
  lang: Language;
  achievements: Achievement[];
  notification: string | null;
  toggleSound: () => void;
  toggleBgm: () => void;
  toggleDayNight: () => void;
  toggleLang: () => void;
  setNightMode: (val: boolean) => void;
  addCoins: (amount?: number) => void;
  addGameScore: (points: number) => void;
  unlockAchievement: (id: string) => void;
  playCoinSound: () => void;
  playJumpSound: () => void;
  playGameOverSound: () => void;
  playLevelUpSound: () => void;
  playClickSound: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [coins, setCoins] = useState(0);
  const [score, setScore] = useState(100);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [bgmUnlocked, setBgmUnlocked] = useState(false);
  const [bgmPlaying, setBgmPlaying] = useState(false);
  const [isNightMode, setIsNightMode] = useState(false);
  const [lang, setLang] = useState<Language>('id');
  const [notification, setNotification] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const chiptuneTimerRef = useRef<number | null>(null);
  const bgmUnlockedRef = useRef(false);

  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: 'FIRST_LOGIN',
      title: 'Press Start',
      desc: 'Mendarat di portofolio M. Aziz Sukandar',
      descEn: 'Visited M. Aziz Sukandar portfolio',
      reward: 100,
      unlocked: true,
    },
    {
      id: 'DINO_RUNNER',
      title: 'Rage Ribbit Champion',
      desc: 'Mencapai skor 100+ di mini game Kodok Runner',
      descEn: 'Reach 100+ score in the Frog Runner mini-game',
      reward: 200,
      unlocked: false,
    },
    {
      id: 'DAY_NIGHT',
      title: 'Night Shift',
      desc: 'Aktifkan mode malam di dashboard',
      descEn: 'Activate Night Mode on the dashboard',
      reward: 100,
      unlocked: false,
    },
    {
      id: 'COIN_HUNTER',
      title: 'Coin Hunter',
      desc: 'Kumpulkan 5 koin di lintasan Kodok (+10 PTS/koin)',
      descEn: 'Collect 5 coins on the Frog Runner track (+10 PTS/coin)',
      reward: 100,
      unlocked: false,
    },
    {
      id: 'EXPLORE_PROJECTS',
      title: 'Cartridge Scout',
      desc: 'Jelajahi dan pilih salah satu filter proyek',
      descEn: 'Explore and filter the project gallery',
      reward: 100,
      unlocked: false,
    },
    {
      id: 'DOWNLOAD_CV',
      title: 'Recruiter Quest',
      desc: 'Download atau klik tombol Resume / CV',
      descEn: 'Click or download the Resume / CV',
      reward: 100,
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

  const stopChiptuneFallback = () => {
    if (chiptuneTimerRef.current) {
      window.clearInterval(chiptuneTimerRef.current);
      chiptuneTimerRef.current = null;
    }
  };

  const startChiptuneFallback = () => {
    stopChiptuneFallback();
    const melody = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33];
    let step = 0;
    chiptuneTimerRef.current = window.setInterval(() => {
      try {
        const ctx = getAudioContext();
        if (!ctx) return;
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(melody[step % melody.length], now);
        gain.gain.setValueAtTime(0.035, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.19);
        step += 1;
      } catch {}
    }, 240);
  };

  useEffect(() => {
    return () => {
      stopChiptuneFallback();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  // Cek otomatis apakah BGM sudah terbuka (skor >= 500 PTS atau semua quest selesai)
  useEffect(() => {
    const allQuestsDone = achievements.every((a) => a.unlocked);
    if (!bgmUnlockedRef.current && (score >= BGM_UNLOCK_SCORE || allQuestsDone)) {
      bgmUnlockedRef.current = true;
      setBgmUnlocked(true);
      playLevelUpSound();
      setNotification(
        lang === 'id'
          ? 'BGM TERBUKA! Klik [BGM] di Navbar untuk putar musik!'
          : 'BGM UNLOCKED! Click [BGM] in the Navbar to play music!'
      );
      setTimeout(() => setNotification(null), 4500);
    }
  }, [score, achievements, lang]);

  const toggleBgm = () => {
    if (!bgmUnlocked) {
      playClickSound();
      setNotification(
        lang === 'id'
          ? `BGM TERKUNCI! Kumpulkan ${BGM_UNLOCK_SCORE} PTS (${score}/${BGM_UNLOCK_SCORE}) atau selesaikan semua Quest!`
          : `BGM LOCKED! Reach ${BGM_UNLOCK_SCORE} PTS (${score}/${BGM_UNLOCK_SCORE}) or complete all Quests!`
      );
      setTimeout(() => setNotification(null), 3500);
      return;
    }

    if (bgmPlaying) {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      stopChiptuneFallback();
      setBgmPlaying(false);
      return;
    }

    if (!audioRef.current) {
      const audio = new Audio('/audio/bgm.mp3');
      audio.loop = true;
      audio.volume = 0.25;
      audioRef.current = audio;
    }

    audioRef.current
      .play()
      .then(() => {
        setBgmPlaying(true);
      })
      .catch(() => {
        startChiptuneFallback();
        setBgmPlaying(true);
      });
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

  const toggleLang = () => {
    setLang((prev) => (prev === 'id' ? 'en' : 'id'));
    playClickSound();
  };

  const setNightMode = (val: boolean) => {
    setIsNightMode(val);
  };

  // Setiap koin di mini-game bernilai 10 poin!
  const addCoins = (amount = 1) => {
    setCoins((prev) => {
      const next = prev + amount;
      if (next >= 5) {
        unlockAchievement('COIN_HUNTER');
      }
      return next;
    });
    setScore((prev) => prev + amount * 10);
    playCoinSound();
  };

  const addGameScore = (points: number) => {
    if (points > 0) {
      setScore((prev) => prev + points);
    }
  };

  const unlockAchievement = (id: string) => {
    setAchievements((prev) =>
      prev.map((ach) => {
        if (ach.id === id && !ach.unlocked) {
          setNotification(`UNLOCKED: ${ach.title} (+${ach.reward} PTS)`);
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
        bgmTargetScore: BGM_UNLOCK_SCORE,
        soundEnabled,
        bgmUnlocked,
        bgmPlaying,
        isNightMode,
        lang,
        achievements,
        notification,
        toggleSound,
        toggleBgm,
        toggleDayNight,
        toggleLang,
        setNightMode,
        addCoins,
        addGameScore,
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
          <div className="pixel-panel bg-[#ffc933] text-black p-3 font-press text-[10px] flex items-center gap-3">
            <PixelTrophy size={22} />
            <div>
              <span className="block font-bold text-[9px]">ACHIEVEMENT GET!</span>
              <span className="block text-[10px] mt-0.5">{notification}</span>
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
