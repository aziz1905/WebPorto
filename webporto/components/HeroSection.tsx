'use client';

import React, { useState, useEffect } from 'react';
import { PixelStar } from './PixelStar';
import { MysteryBlock } from './MysteryBlock';
import { DinoTVRunner } from './DinoTVRunner';
import { useGame } from '../context/GameContext';

export const HeroSection: React.FC = () => {
  const { unlockAchievement, isNightMode, toggleDayNight } = useGame();

  const taglines = [
    'Game Developer (Unity & Godot)',
    'Full-Stack Web Developer (React, Next.js, PostgreSQL)',
    'Embedded & Robotics Engineer (Arduino, ESP32, LabVIEW)',
    '3D Modeling & Pixel Artist (Blender, Aseprite)',
  ];

  const [currentTaglineIndex, setCurrentTaglineIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const fullText = taglines[currentTaglineIndex];
    const typingSpeed = isDeleting ? 35 : 75;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setDisplayedText(fullText.substring(0, displayedText.length + 1));
        if (displayedText.length === fullText.length) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setDisplayedText(fullText.substring(0, displayedText.length - 1));
        if (displayedText.length === 0) {
          setIsDeleting(false);
          setCurrentTaglineIndex((prev) => (prev + 1) % taglines.length);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, currentTaglineIndex]);

  return (
    <section
      id="hero"
      className={`relative w-full overflow-hidden transition-colors duration-700 ${
        isNightMode
          ? 'bg-gradient-to-b from-[#090d22] via-[#0e1738] to-[#14204d]'
          : 'bg-gradient-to-b from-[#2573ff] via-[#3a88ff] to-[#1453db]'
      }`}
    >
      {/* 1. FITUR SIANG & MALAM TOGGLE SWITCH */}
      <div className="absolute top-4 right-5 sm:right-10 z-30">
        <button
          onClick={toggleDayNight}
          className="retro-btn px-3 py-1.5 bg-[#232842] text-white font-press text-[10px] flex items-center gap-2 border-3 border-black shadow-[3px_3px_0_#000] hover:bg-[#343b60]"
          title="Klik untuk mengubah tampilan Siang / Malam"
        >
          {isNightMode ? (
            <>
              <span className="text-amber-300">🌙</span>
              <span>MODE MALAM [ON]</span>
            </>
          ) : (
            <>
              <span className="text-amber-400">☀️</span>
              <span>MODE SIANG [ON]</span>
            </>
          )}
        </button>
      </div>

      {/* 2. MATAHARI / BULAN KOTAK BIASA (Tegak murni tanpa trapesium) */}
      <div className="absolute top-16 sm:top-14 right-8 sm:right-16 z-0 select-none pointer-events-none">
        {isNightMode ? (
          // Bulan Pixel Kotak Biasa
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-[#fef8e7] border-4 border-black shadow-[4px_4px_0_#000]">
            <div className="absolute top-2 left-2 w-4 h-4 bg-[#e6ddc1] border border-black/20" />
            <div className="absolute bottom-3 right-3 w-5 h-5 bg-[#e6ddc1] border border-black/20" />
            <div className="absolute top-4 right-3 w-2 h-2 bg-[#d8ceaf]" />
          </div>
        ) : (
          // Matahari Pixel Kotak Biasa
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-[#ffc933] border-4 border-black shadow-[4px_4px_0_#000]">
            <div className="absolute inset-1.5 bg-[#ffe270] border-2 border-black/30" />
            <div className="absolute top-2.5 left-2.5 w-3 h-3 bg-white" />
          </div>
        )}
      </div>

      {/* 3. BINTANG-BINTANG PIXEL 8-BIT */}
      <div className="absolute inset-0 pointer-events-none select-none z-0">
        <div className="absolute top-10 left-[16%] animate-star-1">
          <PixelStar size={16} color={isNightMode ? '#ffffff' : '#ffea75'} />
        </div>
        <div className="absolute top-24 left-[34%] animate-star-2">
          <PixelStar size={12} color={isNightMode ? '#4ee2ec' : '#ffffff'} />
        </div>
        <div className="absolute top-14 right-[36%] animate-star-3">
          <PixelStar size={18} color="#5bf08a" />
        </div>
        <div className="absolute top-36 right-[24%] animate-star-1">
          <PixelStar size={14} color={isNightMode ? '#ffc933' : '#ffea75'} />
        </div>
        <div className="absolute top-8 left-[62%] animate-star-2">
          <PixelStar size={16} color="#4ee2ec" />
        </div>
      </div>

      {/* 4. PARALLAX PIXEL CLOUDS */}
      <div className="absolute inset-0 pointer-events-none opacity-40 overflow-hidden flex select-none z-0">
        <div className="w-[200%] h-full flex animate-clouds">
          <div className="w-full h-full relative">
            <div className="absolute top-12 left-[8%] w-40 h-14 bg-white border-2 border-black/40 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-6 before:left-6 before:w-24 before:h-14 before:bg-white before:border-t-2 before:border-black/40" />
            <div className="absolute top-24 left-[48%] w-52 h-16 bg-white border-2 border-black/40 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-7 before:left-10 before:w-28 before:h-16 before:bg-white before:border-t-2 before:border-black/40" />
            <div className="absolute top-16 left-[80%] w-44 h-14 bg-white border-2 border-black/40 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-6 before:left-8 before:w-24 before:h-14 before:bg-white before:border-t-2 before:border-black/40" />
          </div>
          <div className="w-full h-full relative">
            <div className="absolute top-12 left-[8%] w-40 h-14 bg-white border-2 border-black/40 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-6 before:left-6 before:w-24 before:h-14 before:bg-white before:border-t-2 before:border-black/40" />
            <div className="absolute top-24 left-[48%] w-52 h-16 bg-white border-2 border-black/40 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-7 before:left-10 before:w-28 before:h-16 before:bg-white before:border-t-2 before:border-black/40" />
            <div className="absolute top-16 left-[80%] w-44 h-14 bg-white border-2 border-black/40 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-6 before:left-8 before:w-24 before:h-14 before:bg-white before:border-t-2 before:border-black/40" />
          </div>
        </div>
      </div>

      {/* 5. MAIN HERO CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-16 pb-4 md:pt-20 md:pb-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          
          {/* Sisi Kiri: Foto Profil & Mystery Block */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start">
            <div className="relative group">
              
              {/* Balon Kata */}
              <div className="absolute -top-12 -left-4 sm:-left-8 z-30 animate-sprite-bounce">
                <div className="relative bg-white text-black px-3 py-1.5 border-3 border-black font-press text-[9px] font-bold shadow-[3px_3px_0_#000]">
                  <span>HELLO! LET'S BUILD! 🎮</span>
                  <div className="absolute -bottom-2 left-6 w-3 h-2 bg-white border-r-3 border-b-3 border-black" />
                </div>
              </div>

              {/* Floating Sprite Karakter */}
              <div className="absolute -top-6 -right-6 z-20 animate-sprite-bounce">
                <div className="px-2.5 py-1 bg-[#ffc933] border-3 border-black font-press text-[10px] text-black shadow-[3px_3px_0_#000] flex items-center gap-1.5 font-bold">
                  <span>📺</span>
                  <span>RETRO HERO</span>
                </div>
              </div>

              {/* Foto Profil Frame Pixel */}
              <div className="w-48 h-48 sm:w-56 sm:h-56 bg-[#162758] border-4 border-black p-2 shadow-[8px_8px_0_#000] relative pixel-corner-box">
                <div className="w-full h-full bg-[#0a1844] border-2 border-black overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80"
                    alt="Muhamad Aziz Sukandar"
                    className="w-full h-full object-cover pixelated hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-black/85 text-center py-1 text-[11px] font-pixel text-[#5bf08a] font-bold border-t border-black">
                    LVL. 99 INFORMATICS
                  </div>
                </div>
              </div>

              {/* Mystery Block [?] Interaktif */}
              <div className="mt-5 flex items-center justify-center gap-4">
                <MysteryBlock />

                <div className="flex flex-col gap-1">
                  <span className="px-2.5 py-1 bg-[#0a1b4d] border-2 border-black text-[9px] font-press text-[#ffc933] shadow-[2px_2px_0_#000] flex items-center gap-1">
                    <span>🪙</span> TAP COIN BLOCK
                  </span>
                  <span className="px-2.5 py-1 bg-[#0a1b4d] border-2 border-black text-[9px] font-press text-[#5bf08a] shadow-[2px_2px_0_#000] flex items-center gap-1">
                    <PixelStar size={10} color="#5bf08a" />
                    <span>EARN +100 PTS</span>
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Sisi Kanan: Nama Besar & Tagline Typewriter */}
          <div className="md:col-span-8 flex flex-col items-center md:items-start text-center md:text-left">
            
            {/* Status Chip */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#232842] border-3 border-black shadow-[3px_3px_0_#000] text-xs font-pixel font-bold text-[#5bf08a] mb-4">
              <span className="w-2.5 h-2.5 rounded-none bg-[#5bf08a] animate-ping" />
              <span>STATUS: OPEN FOR CO-OP QUESTS & JOBS</span>
            </div>

            {/* Nama Besar dengan Shadow Solid */}
            <h1 className="font-pixel text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white text-pixel-shadow tracking-wide leading-tight mb-4">
              MUHAMAD AZIZ <br className="hidden sm:inline" />
              <span className="text-[#ffc933]">SUKANDAR</span>
            </h1>

            {/* Tagline Typewriter */}
            <div className="min-h-[50px] mb-6 flex items-center justify-center md:justify-start">
              <p className="font-pixel text-xl sm:text-2xl text-[#fef8e7] text-pixel-shadow-sm font-semibold">
                &gt; {displayedText}
                <span className="inline-block w-2.5 h-6 bg-[#ffc933] ml-1 animate-pulse" />
              </p>
            </div>

            {/* Deskripsi Singkat */}
            <p className="font-pixel text-base sm:text-lg text-white/95 max-w-2xl leading-relaxed mb-8 drop-shadow-md">
              Computer Science student passionate about technology integration — menggabungkan dinamika Game Mechanics (Unity/Godot), skalabilitas Web Full-Stack (React, PostgreSQL), dan rekayasa Embedded IoT (Arduino, LabVIEW).
            </p>

            {/* Tombol Aksi Cerah */}
            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <a
                href="#projects"
                className="retro-btn px-6 py-3.5 bg-[#ffc933] hover:bg-[#ffd666] text-black font-pixel font-bold text-sm tracking-wide shadow-[4px_4px_0_#000]"
              >
                🎮 LIHAT PROYEK KARYA ↓
              </a>
              <a
                href="/cv.pdf"
                download
                onClick={() => unlockAchievement('DOWNLOAD_CV')}
                className="retro-btn px-6 py-3.5 bg-[#5bf08a] hover:bg-[#85f5a8] text-black font-pixel font-bold text-sm tracking-wide shadow-[4px_4px_0_#000]"
              >
                📄 DOWNLOAD RESUME (CV)
              </a>
            </div>

          </div>

        </div>
      </div>

      {/* 6. GAME DINO BERJALAN SEAMLESS LANGSUNG DI DASHBOARD (Tanpa Kotak Hitam / Popup) */}
      <div className="relative w-full">
        <DinoTVRunner />
      </div>

      {/* 7. LAJUR RUMPUT PIXEL BERGERIGI (Menyambung langsung ke Section About di bawahnya!) */}
      <div className="relative z-30 pixel-grass-strip" />
    </section>
  );
};
