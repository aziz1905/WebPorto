'use client';

import React from 'react';
import { PixelStar } from './PixelStar';
import { useGame } from '../context/GameContext';
import {
  PixelDocument,
  PixelGamepad,
  PixelCode,
  PixelChip,
  PixelPalette,
  PixelBackpack,
  PixelCheck,
} from './PixelIcons';

const tools = [
  { name: 'Unity', category: 'GAME', color: 'bg-[#ffc933]' },
  { name: 'Godot', category: 'GAME', color: 'bg-[#ffc933]' },
  { name: 'Blender 3D', category: 'ART', color: 'bg-[#ff7aa2]' },
  { name: 'Aseprite', category: 'ART', color: 'bg-[#ff7aa2]' },
  { name: 'React & Next.js', category: 'WEB', color: 'bg-[#5bf08a]' },
  { name: 'TypeScript', category: 'WEB', color: 'bg-[#5bf08a]' },
  { name: 'Node.js', category: 'WEB', color: 'bg-[#5bf08a]' },
  { name: 'PostgreSQL', category: 'WEB', color: 'bg-[#5bf08a]' },
  { name: 'Python', category: 'WEB', color: 'bg-[#5bf08a]' },
  { name: 'Git / GitHub', category: 'WEB', color: 'bg-[#5bf08a]' },
  { name: 'Arduino', category: 'IoT', color: 'bg-[#4ee2ec]' },
  { name: 'ESP32', category: 'IoT', color: 'bg-[#4ee2ec]' },
  { name: 'LabVIEW', category: 'IoT', color: 'bg-[#4ee2ec]' },
];

const renderToolIcon = (category: string) => {
  switch (category) {
    case 'GAME':
      return <PixelGamepad size={14} />;
    case 'ART':
      return <PixelPalette size={13} />;
    case 'WEB':
      return <PixelCode size={14} />;
    default:
      return <PixelChip size={13} />;
  }
};

export const AboutSection: React.FC = () => {
  const { isNightMode, lang } = useGame();

  return (
    <section
      id="about"
      className={`py-20 px-6 pixel-bg-grid text-white relative transition-colors duration-500 ${
        isNightMode ? 'bg-[#0b132e]' : 'bg-[#0d33a6]'
      }`}
    >
      {/* Decorative Pixel Stars */}
      <div className="absolute top-8 right-12 flex items-center gap-2 select-none">
        <PixelStar size={16} color="#ffc933" />
        <PixelStar size={12} color="#5bf08a" />
        <PixelStar size={16} color="#ffc933" />
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center md:items-start mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#232842] border-3 border-black font-press text-[9px] text-[#ffc933] shadow-[3px_3px_0_#000] mb-3">
            <PixelDocument size={12} />
            <span>CHAPTER 01: BIOGRAPHY</span>
          </div>
          <h2 className="font-pixel text-3xl sm:text-4xl font-extrabold text-white text-pixel-shadow-sm tracking-wide">
            {lang === 'id'
              ? 'TENTANG SAYA & PERJALANAN TEKNOLOGI'
              : 'ABOUT ME & TECH JOURNEY'}
          </h2>
        </div>

        {/* Bio Card Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Cerita & Bio */}
          <div
            className={`lg:col-span-7 pixel-panel p-6 sm:p-8 pixel-corner-box transition-colors duration-500 ${
              isNightMode ? 'bg-[#121e47]' : 'bg-[#153ebf]'
            }`}
          >
            <h3 className="font-pixel text-xl sm:text-2xl font-bold text-[#ffc933] mb-4 flex items-center gap-2">
              <PixelStar size={16} color="#ffc933" />
              <span>
                {lang === 'id'
                  ? 'Halo! Saya Muhamad Aziz Sukandar.'
                  : "Hi! I'm Muhamad Aziz Sukandar."}
              </span>
            </h3>

            <p className="font-pixel text-base sm:text-lg leading-relaxed text-white/95 mb-4">
              {lang === 'id' ? (
                <>
                  Mahasiswa <strong>S1 Computer Science di Universitas Cakrawala</strong> (Jakarta, 2024–Sekarang) dengan latar belakang vokasi <strong>Teknik Elektronika Industri dari SMK Negeri 39 Jakarta</strong> serta pengalaman magang sebagai <em>Engineering Intern</em> di Waringin Hospitality Hotel Group.
                </>
              ) : (
                <>
                  <strong>Bachelor of Computer Science student at Universitas Cakrawala</strong> (Jakarta, 2024–Present) with a vocational background in <strong>Industrial Electronics from SMK Negeri 39 Jakarta</strong> and hands-on experience as an <em>Engineering Intern</em> at Waringin Hospitality Hotel Group.
                </>
              )}
            </p>

            <p className="font-pixel text-base sm:text-lg leading-relaxed text-white/90 mb-6">
              {lang === 'id' ? (
                <>
                  Berpengalaman mengikuti kompetisi game jam (<strong>Top 40 Gimersia 2025 &amp; 2026</strong>, <strong>GimJam ITB 2026</strong>) dan kompetisi robotika tingkat nasional (2023). Aktif mengembangkan game bersama tim seperti <em>Rage Ribbit</em>, <em>Pawn Platoon</em>, dan <em>Tandur</em>, aplikasi web front-end, serta sistem mikrokontroler berbasis Arduino, ESP32, dan LabVIEW.
                </>
              ) : (
                <>
                  Experienced in game jams (<strong>Top 40 Gimersia 2025 &amp; 2026</strong>, <strong>GimJam ITB 2026</strong>) and national robotics competitions (2023). Actively developing team games including <em>Rage Ribbit</em>, <em>Pawn Platoon</em>, and <em>Tandur</em>, front-end web apps, and microcontroller systems using Arduino, ESP32, and LabVIEW.
                </>
              )}
            </p>

            {/* Real Achievements & Highlights (Bukan Angka 95/100 Buatan) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">
              <div className="p-2.5 bg-[#0c1c4f] border-3 border-black shadow-[3px_3px_0_#000] text-center">
                <span className="font-press text-[8px] text-[#5bf08a] block mb-1">GPA [CS]</span>
                <span className="font-pixel text-lg font-bold text-white">3.84/4.00</span>
              </div>
              <div className="p-2.5 bg-[#0c1c4f] border-3 border-black shadow-[3px_3px_0_#000] text-center">
                <span className="font-press text-[8px] text-[#ffc933] block mb-1">GIMERSIA</span>
                <span className="font-pixel text-lg font-bold text-white">TOP 40</span>
              </div>
              <div className="p-2.5 bg-[#0c1c4f] border-3 border-black shadow-[3px_3px_0_#000] text-center">
                <span className="font-press text-[8px] text-[#4ee2ec] block mb-1">ROBOTICS</span>
                <span className="font-pixel text-lg font-bold text-white">NATIONAL</span>
              </div>
              <div className="p-2.5 bg-[#0c1c4f] border-3 border-black shadow-[3px_3px_0_#000] text-center">
                <span className="font-press text-[8px] text-[#ff7aa2] block mb-1">PUBLISHED</span>
                <span className="font-pixel text-lg font-bold text-white">ITCH.IO</span>
              </div>
            </div>

            {/* Quote / Highlight Box */}
            <div className="p-4 bg-[#0a237a] border-3 border-black border-l-8 border-l-[#5bf08a] shadow-[3px_3px_0_#000]">
              <p className="font-pixel text-sm sm:text-base text-[#fef8e7] italic">
                &ldquo;Passionate about Art Game Dev, industrial automation, software engineering, and information systems.&rdquo;
              </p>
            </div>
          </div>

          {/* Tools & Weapons Toolkit (Pixel Inventory Bag) */}
          <div className="lg:col-span-5 bg-[#232842] pixel-panel p-6 sm:p-8">
            <div className="flex items-center justify-between pb-3 mb-6 border-b-3 border-black">
              <div className="flex items-center gap-2">
                <PixelBackpack size={18} />
                <span className="font-press text-[10px] text-[#5bf08a] font-bold">
                  INVENTORY ARSENAL
                </span>
              </div>
              <span className="font-press text-[9px] px-2 py-0.5 bg-[#ffc933] text-black font-bold border-2 border-black">
                {tools.length} SLOTS
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {tools.map((tool) => (
                <div
                  key={tool.name}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-[#121626] border-2 border-black shadow-[3px_3px_0_#000] hover:-translate-y-0.5 transition-transform"
                >
                  {renderToolIcon(tool.category)}
                  <span className="font-pixel font-bold text-sm text-white">
                    {tool.name}
                  </span>
                  <span className={`text-[8px] px-1.5 py-0.5 font-press font-bold text-black border border-black ${tool.color}`}>
                    {tool.category}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-4 border-t-2 border-black flex items-center justify-between text-xs text-white/80">
              <span className="flex items-center gap-1.5 font-pixel">
                <PixelCheck size={12} />
                <span>Jakarta, Indonesia • Open to Work</span>
              </span>
              <span className="font-press text-[8px] text-[#ffc933] font-bold animate-pulse">
                [EQUIPPED]
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
