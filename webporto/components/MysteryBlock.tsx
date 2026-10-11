'use client';

import React, { useState } from 'react';
import { useGame } from '../context/GameContext';

export const MysteryBlock: React.FC = () => {
  const { addCoins } = useGame();
  const [bumping, setBumping] = useState(false);
  const [floatCoins, setFloatCoins] = useState<{ id: number; text: string }[]>([]);

  const handleHit = () => {
    setBumping(true);
    addCoins(1);

    const newId = Date.now();
    setFloatCoins((prev) => [...prev, { id: newId, text: '+100 PTS' }]);

    setTimeout(() => {
      setFloatCoins((prev) => prev.filter((item) => item.id !== newId));
    }, 900);

    setTimeout(() => {
      setBumping(false);
    }, 150);
  };

  return (
    <div className="relative inline-flex flex-col items-center select-none">
      {/* Floating Score Text Particle */}
      {floatCoins.map((fc) => (
        <span
          key={fc.id}
          className="absolute -top-10 font-press text-[10px] text-[#ffc933] font-bold drop-shadow-[2px_2px_0_#000] animate-bounce pointer-events-none z-30"
        >
          {fc.text} 🪙
        </span>
      ))}

      {/* The Mystery Block [?] */}
      <button
        onClick={handleHit}
        className={`w-12 h-12 bg-[#ff9900] border-4 border-black shadow-[4px_4px_0_#000] flex items-center justify-center font-press text-lg text-white font-bold cursor-pointer transition-transform active:translate-y-1 ${
          bumping ? '-translate-y-3 bg-[#ffc933]' : 'hover:-translate-y-1'
        }`}
        title="Klik untuk memukul blok dan mengambil koin!"
        aria-label="Mystery Block"
      >
        <span className="drop-shadow-[2px_2px_0_#000]">?</span>
      </button>

      <span className="font-press text-[8px] text-[#ffc933] mt-1.5 drop-shadow-[1px_1px_0_#000]">
        [HIT ME!]
      </span>
    </div>
  );
};
