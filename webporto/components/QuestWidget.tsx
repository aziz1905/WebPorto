'use client';

import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { PixelStar } from './PixelStar';
import {
  PixelTrophy,
  PixelCoin,
  PixelSpeaker,
  PixelCheck,
  PixelLock,
} from './PixelIcons';

export const QuestWidget: React.FC = () => {
  const {
    achievements,
    soundEnabled,
    toggleSound,
    bgmUnlocked,
    bgmPlaying,
    toggleBgm,
    bgmTargetScore,
    coins,
    score,
    lang,
  } = useGame();
  const [modalOpen, setModalOpen] = useState(false);

  const completedCount = achievements.filter((a) => a.unlocked).length;
  const progressPct = Math.min(100, Math.round((score / bgmTargetScore) * 100));

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Floating Pill Button */}
      <button
        onClick={() => setModalOpen(!modalOpen)}
        className="retro-btn px-3.5 py-2.5 bg-[#232842] text-white font-press text-[9px] sm:text-[10px] flex items-center gap-2 hover:bg-[#343b61]"
        aria-label="Open Quest Log"
      >
        <PixelTrophy size={15} />
        <span>QUESTS ({completedCount}/{achievements.length})</span>
        <span className="w-2 h-2 bg-[#5bf08a] animate-ping" />
      </button>

      {/* Retro Quest Log Modal */}
      {modalOpen && (
        <div className="absolute bottom-14 right-0 w-80 sm:w-96 bg-[#162758] pixel-panel p-5 text-white select-none">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 mb-4 border-b-3 border-black">
            <div className="flex items-center gap-2">
              <PixelStar size={14} color="#ffc933" />
              <h4 className="font-press text-[10px] text-[#ffc933]">
                QUEST LOG &amp; STATS
              </h4>
            </div>
            <button
              onClick={() => setModalOpen(false)}
              className="font-press text-[10px] text-[#ff3b5c] hover:text-white cursor-pointer"
            >
              [X]
            </button>
          </div>

          {/* Quick HUD Bar */}
          <div className="bg-[#0b1638] border-2 border-black p-2.5 mb-4 flex items-center justify-between font-press text-[9px]">
            <span className="text-[#ffc933] inline-flex items-center gap-1">
              <PixelCoin size={12} />
              <span>{coins}</span>
            </span>
            <span className="text-[#5bf08a]">PTS: {score}</span>
            <button
              onClick={toggleSound}
              className={`px-2 py-0.5 border-2 border-black inline-flex items-center gap-1 cursor-pointer ${
                soundEnabled ? 'bg-[#5bf08a] text-black font-bold' : 'bg-[#3b1525] text-[#ff7aa2]'
              }`}
            >
              <PixelSpeaker size={11} muted={!soundEnabled} />
              <span>{soundEnabled ? 'ON' : 'OFF'}</span>
            </button>
          </div>

          {/* BGM Unlock Progress Bar */}
          <div className="bg-[#0d1842] border-2 border-black p-2.5 mb-4">
            <div className="flex items-center justify-between font-press text-[8px] mb-1.5">
              <span className={bgmUnlocked ? 'text-[#5bf08a]' : 'text-[#ffc933]'}>
                {bgmUnlocked
                  ? lang === 'id'
                    ? 'REWARD: BGM TERBUKA!'
                    : 'REWARD: BGM UNLOCKED!'
                  : lang === 'id'
                  ? `BUKA BGM: ${score}/${bgmTargetScore} PTS`
                  : `UNLOCK BGM: ${score}/${bgmTargetScore} PTS`}
              </span>
              {bgmUnlocked && (
                <button
                  onClick={toggleBgm}
                  className="px-1.5 py-0.5 bg-[#5bf08a] text-black border border-black font-bold cursor-pointer"
                >
                  {bgmPlaying ? 'PAUSE' : 'PLAY'}
                </button>
              )}
            </div>
            <div className="w-full h-3 bg-black border border-black p-0.5">
              <div
                className={`h-full transition-all duration-300 ${
                  bgmUnlocked ? 'bg-[#5bf08a]' : 'bg-[#ffc933]'
                }`}
                style={{ width: `${bgmUnlocked ? 100 : progressPct}%` }}
              />
            </div>
          </div>

          {/* Achievements List */}
          <div className="space-y-2.5 mb-4 max-h-60 overflow-y-auto pr-1">
            {achievements.map((item) => (
              <div
                key={item.id}
                className={`p-2.5 border-2 border-black flex items-start gap-2.5 ${
                  item.unlocked
                    ? 'bg-[#0a237a] border-[#5bf08a]'
                    : 'bg-[#101938] opacity-75'
                }`}
              >
                <span className="mt-0.5">
                  {item.unlocked ? <PixelCheck size={14} /> : <PixelLock size={14} />}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-press text-[9px] text-white font-bold">
                      {item.title}
                    </span>
                    <span className="font-press text-[8px] text-[#ffc933] shrink-0">
                      +{item.reward} XP
                    </span>
                  </div>
                  <p className="font-pixel text-xs text-white/80 mt-0.5">
                    {lang === 'id' ? item.desc : item.descEn}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Hint */}
          <div className="text-center pt-2 border-t-2 border-black/50 font-press text-[8px] text-white/70">
            MAIN TV RUNNER &amp; KUMPULKAN KOIN DI LINTASAN!
          </div>
        </div>
      )}
    </div>
  );
};
