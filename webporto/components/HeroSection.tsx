'use client';

import React, { useState, useEffect } from 'react';
import { PixelStar } from './PixelStar';
import { DinoTVRunner } from './DinoTVRunner';
import { useGame } from '../context/GameContext';
import {
  PixelGamepad,
  PixelDocument,
  PixelTVIcon,
} from './PixelIcons';

export const HeroSection: React.FC = () => {
  const { unlockAchievement, isNightMode, toggleDayNight, lang } = useGame();

  const taglines = [
    'Game Developer (Unity & Godot)',
    'Front-End Web Developer (React, Next.js, TypeScript)',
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
      className="relative w-full overflow-hidden transition-colors duration-500"
      style={{
        background: isNightMode
          ? 'linear-gradient(180deg, #070b1e 0%, #0e1738 55%, #162452 100%)'
          : 'linear-gradient(180deg, #1a5ee6 0%, #3484ff 55%, #1956db 100%)',
      }}
    >
      {/* Overlay Pixel Grid terpisah agar TIDAK menimpa background gradient Siang/Malam */}
      <div className="absolute inset-0 pixel-bg-grid pointer-events-none z-0" />

      {/* 1. MATAHARI / BULAN KOTAK PIXEL MURNI (Bisa diklik untuk ganti Siang/Malam!) */}
      <button
        type="button"
        onClick={toggleDayNight}
        title={lang === 'id' ? 'Klik untuk ganti Siang / Malam' : 'Click to toggle Day / Night'}
        className="absolute top-6 right-8 sm:right-14 z-30 cursor-pointer group focus:outline-none"
        aria-label="Toggle Day and Night Sky"
      >
        {isNightMode ? (
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-[#fef8e7] border-4 border-black shadow-[4px_4px_0_#000] group-hover:-translate-y-1 transition-transform">
            <div className="absolute top-2 left-2 w-4 h-4 bg-[#e6ddc1] border border-black/20" />
            <div className="absolute bottom-3 right-3 w-5 h-5 bg-[#e6ddc1] border border-black/20" />
            <div className="absolute top-4 right-3 w-2 h-2 bg-[#d8ceaf]" />
          </div>
        ) : (
          <div className="relative w-16 h-16 sm:w-20 sm:h-20 bg-[#ffc933] border-4 border-black shadow-[4px_4px_0_#000] group-hover:-translate-y-1 transition-transform">
            <div className="absolute inset-1.5 bg-[#ffe270] border-2 border-black/30" />
            <div className="absolute top-2.5 left-2.5 w-3 h-3 bg-white" />
          </div>
        )}
      </button>

      {/* 2. BINTANG-BINTANG PIXEL 8-BIT (Lebih banyak & cerah saat Malam) */}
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
        {isNightMode && (
          <>
            <div className="absolute top-28 left-[8%] animate-star-3">
              <PixelStar size={12} color="#ffffff" />
            </div>
            <div className="absolute top-18 left-[48%] animate-star-1">
              <PixelStar size={10} color="#ffc933" />
            </div>
            <div className="absolute top-44 right-[10%] animate-star-2">
              <PixelStar size={14} color="#ffffff" />
            </div>
          </>
        )}
      </div>

      {/* 3. PARALLAX PIXEL CLOUDS (Redup halus saat Malam) */}
      <div
        className={`absolute inset-0 pointer-events-none overflow-hidden flex select-none z-0 transition-opacity duration-500 ${
          isNightMode ? 'opacity-15' : 'opacity-45'
        }`}
      >
        <div className="w-[200%] h-full flex animate-clouds">
          <div className="w-full h-full relative">
            <div className="absolute top-12 left-[8%] w-40 h-14 bg-white border-2 border-black/50 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-6 before:left-6 before:w-24 before:h-14 before:bg-white before:border-t-2 before:border-x-2 before:border-black/50" />
            <div className="absolute top-24 left-[48%] w-52 h-16 bg-white border-2 border-black/50 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-7 before:left-10 before:w-28 before:h-16 before:bg-white before:border-t-2 before:border-x-2 before:border-black/50" />
            <div className="absolute top-16 left-[80%] w-44 h-14 bg-white border-2 border-black/50 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-6 before:left-8 before:w-24 before:h-14 before:bg-white before:border-t-2 before:border-x-2 before:border-black/50" />
          </div>
          <div className="w-full h-full relative">
            <div className="absolute top-12 left-[8%] w-40 h-14 bg-white border-2 border-black/50 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-6 before:left-6 before:w-24 before:h-14 before:bg-white before:border-t-2 before:border-x-2 before:border-black/50" />
            <div className="absolute top-24 left-[48%] w-52 h-16 bg-white border-2 border-black/50 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-7 before:left-10 before:w-28 before:h-16 before:bg-white before:border-t-2 before:border-x-2 before:border-black/50" />
            <div className="absolute top-16 left-[80%] w-44 h-14 bg-white border-2 border-black/50 shadow-[4px_4px_0_rgba(0,0,0,0.2)] before:content-[''] before:absolute before:-top-6 before:left-8 before:w-24 before:h-14 before:bg-white before:border-t-2 before:border-x-2 before:border-black/50" />
          </div>
        </div>
      </div>

      {/* 4. MAIN HERO CONTENT */}
      <div className="relative z-10 max-w-7xl xl:max-w-[1440px] mx-auto px-6 pt-16 pb-8 md:pt-20 md:pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          {/* Sisi Kiri: Foto Profil Pixel */}
          <div className="md:col-span-4 flex flex-col items-center md:items-start">
            <div className="relative group">
              <div className="absolute -top-11 -left-2 sm:-left-6 z-30 animate-sprite-bounce">
                <div className="relative bg-[#fef8e7] text-black px-3 py-1.5 border-3 border-black font-press text-[8px] sm:text-[9px] font-bold shadow-[3px_3px_0_#000] inline-flex items-center gap-1.5 whitespace-nowrap">
                  <span>{lang === 'id' ? 'HALO! AYO BERKARYA!' : "HELLO! LET'S BUILD!"}</span>
                  <PixelGamepad size={13} />
                  <div className="absolute -bottom-2 left-6 w-3 h-2 bg-[#fef8e7] border-r-3 border-b-3 border-black" />
                </div>
              </div>

              <div className="absolute -top-4 -right-5 z-20 animate-sprite-bounce">
                <div className="px-2.5 py-1 bg-[#ffc933] border-3 border-black font-press text-[9px] text-black shadow-[3px_3px_0_#000] flex items-center gap-1.5 font-bold whitespace-nowrap">
                  <PixelTVIcon size={14} />
                  <span>RETRO HERO</span>
                </div>
              </div>

              <div className="w-48 h-48 sm:w-56 sm:h-56 bg-[#162758] pixel-panel p-2 relative pixel-corner-box">
                <div className="w-full h-full bg-[#0a1844] border-2 border-black overflow-hidden relative">
                  <img
                    src="/profile.jpg"
                    alt="Muhamad Aziz Sukandar"
                    className="w-full h-full object-cover object-top pixelated hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute bottom-0 inset-x-0 bg-black/90 text-center py-1 text-[8px] font-press text-[#5bf08a] border-t-2 border-black">
                    UNIV. CAKRAWALA • GPA 3.84
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Nama Besar & Tagline Typewriter */}
          <div className="md:col-span-8 flex flex-col items-center md:items-start text-center md:text-left">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#232842] border-3 border-black shadow-[3px_3px_0_#000] text-[9px] sm:text-[10px] font-press text-[#5bf08a] mb-4">
              <span className="w-2 h-2 bg-[#5bf08a] animate-ping" />
              <span>
                {lang === 'id'
                  ? 'TERBUKA UNTUK KOLABORASI & MAGANG'
                  : 'OPEN FOR CO-OP QUESTS & INTERNSHIPS'}
              </span>
            </div>

            <h1 className="font-pixel text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white text-pixel-shadow tracking-wide leading-tight mb-4">
              MUHAMAD AZIZ <br className="hidden sm:inline" />
              <span className="text-[#ffc933]">SUKANDAR</span>
            </h1>

            <div className="min-h-[44px] mb-5 flex items-center justify-center md:justify-start">
              <p className="font-pixel text-xl sm:text-2xl text-[#fef8e7] text-pixel-shadow-sm font-semibold">
                &gt; {displayedText}
                <span className="inline-block w-2.5 h-5 bg-[#ffc933] ml-1 animate-pulse" />
              </p>
            </div>

            <p className="font-pixel text-base sm:text-lg text-white/95 max-w-2xl leading-relaxed mb-7">
              {lang === 'id'
                ? 'Mahasiswa Computer Science di Universitas Cakrawala (GPA 3.84/4.00) dengan latar belakang Teknik Elektronika Industri — berfokus pada Game Development (Top 40 Gimersia), Front-End Web (React, Next.js, TypeScript), serta Embedded Systems & Robotics (Arduino, ESP32, LabVIEW).'
                : 'Computer Science student at Universitas Cakrawala (GPA 3.84/4.00) with a vocational background in Industrial Electronics — specializing in Game Development (Top 40 Gimersia), Front-End Web (React, Next.js, TypeScript), and Embedded Systems & Robotics (Arduino, ESP32, LabVIEW).'}
            </p>

            <div className="flex flex-wrap items-center justify-center md:justify-start gap-4">
              <a
                href="#projects"
                className="retro-btn px-5 py-3 bg-[#ffc933] hover:bg-[#ffd666] text-black font-press text-[10px] sm:text-xs font-bold tracking-wide gap-2"
              >
                <PixelGamepad size={16} />
                <span>{lang === 'id' ? 'LIHAT PROYEK ↓' : 'VIEW PROJECTS ↓'}</span>
              </a>
              <a
                href="/cv.pdf"
                download
                onClick={() => unlockAchievement('DOWNLOAD_CV')}
                className="retro-btn px-5 py-3 bg-[#5bf08a] hover:bg-[#85f5a8] text-black font-press text-[10px] sm:text-xs font-bold tracking-wide gap-2"
              >
                <PixelDocument size={14} />
                <span>DOWNLOAD CV</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 5. MINI-GAME TV RUNNER + PETUNJUK RAPI TEPAT DI ATAS TRACK */}
      <div className="relative w-full">
        <DinoTVRunner />
      </div>

      {/* 6. LAJUR RUMPUT PIXEL BERGERIGI */}
      <div className="relative z-30 pixel-grass-strip" />
    </section>
  );
};
