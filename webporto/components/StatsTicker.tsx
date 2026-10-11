import React from 'react';

const stats = [
  { icon: '🪙', value: '15+', label: 'QUESTS CLEARED', sub: 'Games, Web & IoT' },
  { icon: '🕹️', value: '800+', label: 'HOURS DEV EXP', sub: 'Unity, Godot & 3D' },
  { icon: '💾', value: '1,200+', label: 'GIT COMMITS', sub: 'Clean & Typed Code' },
  { icon: '⚡', value: '6+', label: 'IoT ARTIFACTS', sub: 'ESP32 Hardware' },
];

export const StatsTicker: React.FC = () => {
  return (
    <section className="border-y-4 border-black bg-[#0d121f] py-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div
            key={idx}
            className="p-4 bg-slate-900 border-2 border-black shadow-[3px_3px_0px_0px_#000] flex flex-col items-center text-center"
          >
            <div className="text-xl mb-1">{stat.icon}</div>
            <span className="font-pixel text-2xl text-emerald-400 tracking-wider">
              {stat.value}
            </span>
            <span className="font-pixel text-[10px] text-amber-300 mt-1">
              {stat.label}
            </span>
            <span className="font-pixel-sub text-base text-slate-400 mt-0.5">
              {stat.sub}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
