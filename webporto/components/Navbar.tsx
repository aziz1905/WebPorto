'use client';

import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { PixelStar } from './PixelStar';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { coins, score, soundEnabled, toggleSound, isNightMode, toggleDayNight, unlockAchievement } = useGame();

  const navLinks = [
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-[#0a237a]/95 backdrop-blur-md border-b-3 border-black text-white">
      {/* Top Retro Game HUD Ticker */}
      <div className="bg-[#051347] border-b border-black/40 px-5 py-1 text-[10px] font-press flex items-center justify-between text-[#fef8e7]">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="flex items-center gap-1.5 text-[#5bf08a]">
            <PixelStar size={10} color="#5bf08a" />
            <span>WORLD 1-1</span>
          </div>
          <span className="text-[#ffc933] flex items-center gap-1 font-bold">
            <span className="animate-coin inline-block">🪙</span> x{coins}
          </span>
          <span className="hidden sm:inline text-white/80">
            SCORE: {score.toString().padStart(6, '0')}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Day / Night Toggle di Navbar HUD */}
          <button
            onClick={toggleDayNight}
            className="px-2 py-0.5 border border-black bg-[#162758] hover:bg-[#20367a] text-[9px] text-white flex items-center gap-1 cursor-pointer"
            title="Ganti Mode Siang / Malam"
          >
            <span>{isNightMode ? '🌙 MALAM' : '☀️ SIANG'}</span>
          </button>

          {/* Sound Toggle Button */}
          <button
            onClick={toggleSound}
            className="hidden sm:inline-flex items-center gap-1 px-1.5 py-0.5 border border-black bg-[#162758] hover:bg-[#20367a] text-[9px] text-[#ffc933]"
            title="Nyalakan/Matikan Efek Suara 8-Bit"
          >
            {soundEnabled ? '🔊 SFX' : '🔇 MUTE'}
          </button>

          <div className="flex items-center gap-1 text-[#ff4f64]">
            <span className="text-[9px]">HP:</span>
            <span>❤️</span>
            <span>❤️</span>
            <span>❤️</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        {/* Sisi Kiri: Foto Profil Kecil + Nama */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-none bg-[#ffc933] border-3 border-black shadow-[3px_3px_0_#000] flex items-center justify-center font-press text-sm text-black group-hover:scale-105 transition-transform relative">
            <span>📺</span>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#5bf08a] border border-black" />
          </div>
          <div className="flex flex-col">
            <span className="font-pixel font-bold text-base sm:text-lg text-[#ffffff] tracking-wide leading-tight group-hover:text-[#ffc933] transition-colors">
              M. Aziz Sukandar
            </span>
            <span className="text-[11px] text-[#5bf08a] font-mono leading-none flex items-center gap-1">
              <PixelStar size={9} color="#5bf08a" />
              <span>LVL.99 GAME & WEB DEV</span>
            </span>
          </div>
        </a>

        {/* Sisi Kanan: Menu Navigasi Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-pixel text-sm font-semibold text-white/90 hover:text-[#ffc933] hover:translate-y-[-1px] transition-all flex items-center gap-1"
            >
              <span className="text-[#ffc933] text-[10px] opacity-0 hover:opacity-100">►</span>
              {link.label}
            </a>
          ))}
          <a
            href="/cv.pdf"
            download
            onClick={() => unlockAchievement('DOWNLOAD_CV')}
            className="retro-btn px-4 py-1.5 bg-[#5bf08a] text-black font-pixel font-bold text-xs uppercase shadow-[3px_3px_0_#000] hover:bg-[#7ef5a3]"
          >
            CV / RESUME 📜
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 bg-[#ffc933] text-black border-2 border-black shadow-[2px_2px_0_#000] font-pixel text-xs font-bold"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? '[✕]' : '[MENU]'}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#0d2c94] border-b-3 border-black px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="py-1.5 font-pixel text-base font-semibold text-white hover:text-[#ffc933] border-b border-white/10 flex items-center gap-2"
            >
              <span>►</span> {link.label}
            </a>
          ))}
          <div className="flex items-center justify-between pt-2">
            <button
              onClick={toggleDayNight}
              className="px-3 py-1 font-press text-[10px] border border-black bg-[#162758] text-white"
            >
              {isNightMode ? '🌙 MALAM' : '☀️ SIANG'}
            </button>
            <button
              onClick={toggleSound}
              className="px-3 py-1 font-press text-[10px] border border-black bg-[#162758] text-[#ffc933]"
            >
              {soundEnabled ? '🔊 SFX' : '🔇 MUTE'}
            </button>
            <a
              href="/cv.pdf"
              download
              onClick={() => unlockAchievement('DOWNLOAD_CV')}
              className="retro-btn py-2 px-4 bg-[#5bf08a] text-black font-pixel font-bold text-xs"
            >
              CV 📜
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
