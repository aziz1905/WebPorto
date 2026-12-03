'use client';

import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { PixelStar } from './PixelStar';
import {
  PixelCoin,
  PixelHeart,
  PixelSunIcon,
  PixelMoonIcon,
  PixelSpeaker,
  PixelMusicNote,
  PixelLock,
  PixelTVIcon,
  PixelDocument,
} from './PixelIcons';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    coins,
    score,
    soundEnabled,
    toggleSound,
    bgmUnlocked,
    bgmPlaying,
    toggleBgm,
    isNightMode,
    toggleDayNight,
    lang,
    toggleLang,
    unlockAchievement,
  } = useGame();

  const navLinks = [
    { label: lang === 'id' ? 'TENTANG' : 'ABOUT', href: '#about' },
    { label: lang === 'id' ? 'PROYEK' : 'PROJECTS', href: '#projects' },
    { label: 'SKILLS', href: '#skills' },
    { label: lang === 'id' ? 'KONTAK' : 'CONTACT', href: '#contact' },
  ];

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b-4 border-black text-white transition-colors duration-300 ${
        isNightMode ? 'bg-[#08102b]' : 'bg-[#0a237a]'
      }`}
    >
      {/* Top Retro Game HUD Ticker */}
      <div className="bg-[#050c26] border-b-2 border-black px-5 py-1.5 text-[9px] sm:text-[10px] font-press flex items-center justify-between text-[#fef8e7]">
        <div className="flex items-center gap-3 sm:gap-5">
          <div className="flex items-center gap-1.5 text-[#5bf08a]">
            <PixelStar size={11} color="#5bf08a" />
            <span>WORLD 1-1</span>
          </div>
          <span className="text-[#ffc933] flex items-center gap-1.5 font-bold">
            <PixelCoin size={12} className="animate-coin" />
            <span>x{coins}</span>
          </span>
          <span className="hidden sm:inline text-white/85">
            SCORE {score.toString().padStart(6, '0')}
          </span>
        </div>

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Language Switcher ID / EN */}
          <button
            onClick={toggleLang}
            className="px-2 py-0.5 border-2 border-black bg-[#162758] hover:bg-[#20367a] text-[8px] sm:text-[9px] text-[#5bf08a] inline-flex items-center gap-1 cursor-pointer shadow-[2px_2px_0_#000]"
            title="Switch Language (Bahasa Indonesia / English)"
          >
            <span className={lang === 'id' ? 'text-[#ffc933]' : 'text-white/50'}>ID</span>
            <span className="text-white/40">/</span>
            <span className={lang === 'en' ? 'text-[#ffc933]' : 'text-white/50'}>EN</span>
          </button>

          {/* Day / Night Toggle */}
          <button
            onClick={toggleDayNight}
            className="px-2 py-0.5 border-2 border-black bg-[#162758] hover:bg-[#20367a] text-[8px] sm:text-[9px] text-white inline-flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0_#000]"
            title={lang === 'id' ? 'Ganti Mode Siang / Malam' : 'Toggle Day / Night Mode'}
          >
            {isNightMode ? <PixelMoonIcon size={11} /> : <PixelSunIcon size={11} />}
            <span>
              {isNightMode
                ? lang === 'id'
                  ? 'MALAM'
                  : 'NIGHT'
                : lang === 'id'
                ? 'SIANG'
                : 'DAY'}
            </span>
          </button>

          {/* BGM Music Toggle (Terkunci sampai 500 PTS atau semua Quest selesai) */}
          <button
            onClick={toggleBgm}
            className={`px-2 py-0.5 border-2 border-black text-[8px] sm:text-[9px] inline-flex items-center gap-1.5 cursor-pointer shadow-[2px_2px_0_#000] ${
              !bgmUnlocked
                ? 'bg-[#1a1f36] text-white/55 hover:text-white/80'
                : bgmPlaying
                ? 'bg-[#1b4d29] text-[#5bf08a]'
                : 'bg-[#ffc933] text-black font-bold hover:bg-[#ffd666]'
            }`}
            title={
              !bgmUnlocked
                ? lang === 'id'
                  ? 'Terkunci! Kumpulkan 500 PTS atau selesaikan semua Quest untuk membuka BGM'
                  : 'Locked! Reach 500 PTS or complete all Quests to unlock BGM'
                : lang === 'id'
                ? 'Putar / Matikan Musik Latar (BGM)'
                : 'Play / Pause Background Music (BGM)'
            }
          >
            {!bgmUnlocked ? (
              <PixelLock size={11} />
            ) : (
              <PixelMusicNote size={11} active={bgmPlaying} />
            )}
            <span>{!bgmUnlocked ? 'BGM' : bgmPlaying ? 'BGM ON' : 'PLAY BGM'}</span>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className="hidden sm:inline-flex items-center gap-1.5 px-2 py-0.5 border-2 border-black bg-[#162758] hover:bg-[#20367a] text-[9px] text-[#ffc933] cursor-pointer shadow-[2px_2px_0_#000]"
            title="Toggle 8-Bit Sound Effects"
          >
            <PixelSpeaker size={12} muted={!soundEnabled} />
            <span>{soundEnabled ? 'SFX' : 'MUTE'}</span>
          </button>

          {/* 3 Pixel Hearts */}
          <div className="hidden sm:flex items-center gap-1">
            <PixelHeart size={12} />
            <PixelHeart size={12} />
            <PixelHeart size={12} />
          </div>
        </div>
      </div>

      <div className="max-w-7xl xl:max-w-[1440px] mx-auto px-5 h-16 flex items-center justify-between">
        {/* Sisi Kiri: Icon TV Pixel + Nama */}
        <a href="#hero" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#ffc933] border-3 border-black shadow-[3px_3px_0_#000] flex items-center justify-center group-hover:scale-105 transition-transform relative">
            <PixelTVIcon size={22} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#5bf08a] border border-black" />
          </div>
          <div className="flex flex-col">
            <span className="font-pixel font-bold text-base sm:text-lg text-white tracking-wide leading-tight group-hover:text-[#ffc933] transition-colors">
              M. Aziz Sukandar
            </span>
            <span className="font-press text-[8px] text-[#5bf08a] leading-none flex items-center gap-1 mt-0.5">
              <PixelStar size={8} color="#5bf08a" />
              <span>CS • GAME &amp; WEB DEV</span>
            </span>
          </div>
        </a>

        {/* Sisi Kanan: Menu Navigasi Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-press text-[10px] text-white/90 hover:text-[#ffc933] hover:-translate-y-0.5 transition-all"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/cv.pdf"
            download
            onClick={() => unlockAchievement('DOWNLOAD_CV')}
            className="retro-btn px-3.5 py-1.5 bg-[#5bf08a] text-black font-press text-[9px] font-bold uppercase gap-1.5 hover:bg-[#7ef5a3]"
          >
            <PixelDocument size={12} />
            <span>CV / RESUME</span>
          </a>
        </nav>

        {/* Mobile Hamburger Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden retro-btn px-2.5 py-1.5 bg-[#ffc933] text-black font-press text-[9px] font-bold"
          aria-label="Toggle navigation menu"
        >
          {isOpen ? '[X]' : '[MENU]'}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-[#0d2c94] border-b-4 border-black px-6 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="py-1.5 font-press text-[10px] text-white hover:text-[#ffc933] border-b-2 border-black/40 flex items-center gap-2"
            >
              <span className="text-[#ffc933]">&gt;</span> {link.label}
            </a>
          ))}
          <div className="flex items-center justify-between pt-2 gap-2">
            <button
              onClick={toggleSound}
              className="px-3 py-1.5 font-press text-[9px] border-2 border-black bg-[#162758] text-[#ffc933] inline-flex items-center gap-1.5"
            >
              <PixelSpeaker size={12} muted={!soundEnabled} />
              <span>{soundEnabled ? 'SFX' : 'MUTE'}</span>
            </button>
            <a
              href="/cv.pdf"
              download
              onClick={() => unlockAchievement('DOWNLOAD_CV')}
              className="retro-btn py-1.5 px-3.5 bg-[#5bf08a] text-black font-press text-[9px] font-bold gap-1.5"
            >
              <PixelDocument size={12} />
              <span>CV</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
