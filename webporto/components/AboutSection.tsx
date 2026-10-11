'use client';

import React from 'react';
import { PixelStar } from './PixelStar';

const tools = [
  { name: 'Unity', category: 'Game', icon: '🎮', color: 'bg-[#ffc933]' },
  { name: 'Godot', category: 'Game', icon: '🤖', color: 'bg-[#ffc933]' },
  { name: 'Blender 3D', category: 'Art', icon: '🧊', color: 'bg-[#ff7aa2]' },
  { name: 'Aseprite', category: 'Art', icon: '🎨', color: 'bg-[#ff7aa2]' },
  { name: 'React & Next.js', category: 'Web', icon: '⚛️', color: 'bg-[#5bf08a]' },
  { name: 'TypeScript', category: 'Web', icon: '🔷', color: 'bg-[#5bf08a]' },
  { name: 'Node.js', category: 'Web', icon: '🟩', color: 'bg-[#5bf08a]' },
  { name: 'PostgreSQL', category: 'Web', icon: '🐘', color: 'bg-[#5bf08a]' },
  { name: 'Arduino', category: 'IoT', icon: '🔌', color: 'bg-[#4ee2ec]' },
  { name: 'ESP32', category: 'IoT', icon: '⚡', color: 'bg-[#4ee2ec]' },
  { name: 'LabVIEW', category: 'IoT', icon: '🔬', color: 'bg-[#4ee2ec]' },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-20 px-6 bg-[#0d33a6] text-white relative">
      
      {/* Decorative Pixel Stars */}
      <div className="absolute top-8 right-12 flex items-center gap-2 select-none">
        <PixelStar size={16} color="#ffc933" />
        <PixelStar size={12} color="#5bf08a" />
        <PixelStar size={16} color="#ffc933" />
      </div>

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center md:items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#232842] border-2 border-black font-press text-[10px] text-[#ffc933] shadow-[3px_3px_0_#000] mb-3">
            <span>📜</span> CHAPTER 01: BIOGRAPHY
          </div>
          <h2 className="font-pixel text-3xl sm:text-4xl font-extrabold text-white text-pixel-shadow-sm tracking-wide">
            TENTANG SAYA & PERJALANAN TEKNOLOGI
          </h2>
        </div>

        {/* Bio Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Cerita & Bio dengan Pixel Corner Box */}
          <div className="lg:col-span-7 bg-[#153ebf] border-4 border-black p-6 sm:p-8 shadow-[6px_6px_0_#000] pixel-corner-box relative">
            <h3 className="font-pixel text-xl sm:text-2xl font-bold text-[#ffc933] mb-4 flex items-center gap-2">
              <span>👋</span> Halo! Saya Muhamad Aziz Sukandar.
            </h3>
            
            <p className="font-pixel text-base sm:text-lg leading-relaxed text-white/95 mb-4">
              Sebagai mahasiswa Teknik Informatika, saya memiliki antusiasme mendalam pada integrasi lintas domain:
              merancang mekanika gameplay yang responsif di <strong>Game Development</strong>, membangun arsitektur aplikasi yang scalable di <strong>Web Engineering</strong>, serta menghubungkan sensor fisik ke dunia digital melalui <strong>Robotics & Embedded IoT</strong>.
            </p>

            <p className="font-pixel text-base sm:text-lg leading-relaxed text-white/90 mb-6">
              Bagi saya, pemrograman bukan sekadar menulis kode sintaks, melainkan cara menghidupkan ide interaktif — baik itu pergerakan kelinci tempur di dalam game platformer <em>Rage Rabbit</em>, marketplace rental modern berkinerja tinggi, maupun telemetri nirkabel mikrokontroler.
            </p>

            {/* Playful RPG Character Attributes Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-6">
              <div className="p-2 bg-[#0c1c4f] border-2 border-black text-center">
                <span className="font-press text-[9px] text-[#ffc933] block">STR [GAME]</span>
                <span className="font-pixel text-lg font-bold text-white">95/100</span>
              </div>
              <div className="p-2 bg-[#0c1c4f] border-2 border-black text-center">
                <span className="font-press text-[9px] text-[#5bf08a] block">INT [WEB]</span>
                <span className="font-pixel text-lg font-bold text-white">99/100</span>
              </div>
              <div className="p-2 bg-[#0c1c4f] border-2 border-black text-center">
                <span className="font-press text-[9px] text-[#ff7aa2] block">DEX [ART]</span>
                <span className="font-pixel text-lg font-bold text-white">90/100</span>
              </div>
              <div className="p-2 bg-[#0c1c4f] border-2 border-black text-center">
                <span className="font-press text-[9px] text-[#4ee2ec] block">WIS [IoT]</span>
                <span className="font-pixel text-lg font-bold text-white">92/100</span>
              </div>
            </div>

            {/* Quote / Highlight Box */}
            <div className="p-4 bg-[#0a237a] border-2 border-black border-l-6 border-l-[#5bf08a]">
              <p className="font-pixel text-sm sm:text-base text-[#fef8e7] italic">
                "Menggabungkan kreativitas estetika visual retro dengan ketelitian arsitektur software modern."
              </p>
            </div>
          </div>

          {/* Tools & Weapons Toolkit (Pixel Inventory Bag) */}
          <div className="lg:col-span-5 bg-[#232842] border-4 border-black p-6 sm:p-8 shadow-[6px_6px_0_#000] relative">
            <div className="flex items-center justify-between pb-3 mb-6 border-b-2 border-black">
              <div className="flex items-center gap-2">
                <span className="text-lg">🎒</span>
                <span className="font-press text-xs text-[#5bf08a] font-bold">
                  INVENTORY ARSENAL
                </span>
              </div>
              <span className="font-press text-[10px] px-2 py-0.5 bg-[#ffc933] text-black font-bold border border-black">
                11 SLOTS
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-[#121626] border-2 border-black shadow-[2px_2px_0_#000] hover:translate-y-[-2px] transition-transform"
                >
                  <span className="text-base">{tool.icon}</span>
                  <span className="font-pixel font-bold text-sm text-white">
                    {tool.name}
                  </span>
                  <span className={`text-[9px] px-1.5 py-0.2 rounded-none font-press font-bold text-black ${tool.color}`}>
                    {tool.category}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t-2 border-white/10 flex items-center justify-between text-xs text-white/70">
              <span className="flex items-center gap-1 font-pixel">
                <span className="text-[#5bf08a]">✔</span> Ready for Indie & Team Quests
              </span>
              <span className="font-press text-[9px] text-[#ffc933] font-bold animate-pulse">
                [EQUIPPED]
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
