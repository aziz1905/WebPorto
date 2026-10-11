'use client';

import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { PixelStar } from './PixelStar';

export const QuestWidget: React.FC = () => {
  const { achievements, soundEnabled, toggleSound, coins, score } = useGame();
  const [modalOpen, setModalOpen] = useState(false);

  const completedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {/* Floating Pill Button */}
      <button
        onClick={() => setModalOpen(!modalOpen)}
        className="retro-btn px-3.5 py-2.5 bg-[#232842] text-white border-3 border-black shadow-[4px_4px_0_#000] font-press text-[10px] flex items-center gap-2 hover:bg-[#343b61]"
        aria-label="Open Quest Log"
      >
        <span className="text-base">🏆</span>
        <span>QUESTS ({completedCount}/{achievements.length})</span>
        <span className="w-2 h-2 rounded-none bg-[#5bf08a] animate-ping" />
      </button>

      {/* Retro Quest Log Modal */}
      {modalOpen && (
        <div className="absolute bottom-14 right-0 w-80 sm:w-96 bg-[#162758] border-4 border-black p-5 shadow-[8px_8px_0_#000] text-white select-none animate-in fade-in zoom-in-95">
          {/* Header */}
          <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-black">
            <div className="flex items-center gap-2">
              <PixelStar size={14} color="#ffc933" />
              <h4 className="font-press text-xs text-[#ffc933]">
                QUEST LOG & STATS
              </h4>
            </div>
            <button
              onClick={() => setModalOpen(false)}
              className="font-press text-xs text-rose-400 hover:text-white"
            >
              [X]
            </button>
          </div>

          {/* Quick HUD Bar */}
          <div className="bg-[#0b1638] border-2 border-black p-2.5 mb-4 flex items-center justify-between font-press text-[10px]">
            <span className="text-[#ffc933]">🪙 COINS: {coins}</span>
            <span className="text-[#5bf08a]">PTS: {score}</span>
            <button
              onClick={toggleSound}
              className={`px-2 py-0.5 border border-black ${
                soundEnabled ? 'bg-[#5bf08a] text-black font-bold' : 'bg-rose-900 text-rose-300'
              }`}
            >
              {soundEnabled ? 'SFX ON 🔊' : 'SFX OFF 🔇'}
            </button>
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
                <span className="text-base mt-0.5">
                  {item.unlocked ? '✅' : '🔒'}
                </span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="font-press text-[10px] text-white font-bold">
                      {item.title}
                    </span>
                    <span className="font-press text-[9px] text-[#ffc933]">
                      +{item.reward} XP
                    </span>
                  </div>
                  <p className="font-pixel text-xs text-white/80 mt-0.5">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Footer Hint */}
          <div className="text-center pt-2 border-t border-white/10 font-press text-[8px] text-white/60">
            KLIK BLOK [?] DI ATAS UNTUK MENGUMPULKAN KOIN!
          </div>
        </div>
      )}
    </div>
  );
};
