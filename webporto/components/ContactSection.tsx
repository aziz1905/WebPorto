'use client';

import React from 'react';
import { PixelStar } from './PixelStar';
import { useGame } from '../context/GameContext';

export const ContactSection: React.FC = () => {
  const { unlockAchievement } = useGame();

  return (
    <section id="contact" className="py-24 px-6 bg-[#0c2f9e] text-white border-t-4 border-black relative overflow-hidden">
      
      {/* Decorative Pixel Sparkles di Background */}
      <div className="absolute top-10 left-[15%] flex items-center gap-2 select-none animate-star-1 opacity-50">
        <PixelStar size={14} color="#ffc933" />
        <span className="font-press text-[10px] text-[#ffc933]">BONUS</span>
      </div>
      <div className="absolute top-20 right-[15%] flex items-center gap-2 select-none animate-star-3 opacity-50">
        <PixelStar size={14} color="#5bf08a" />
        <span className="font-press text-[10px] text-[#5bf08a]">CLEAR</span>
      </div>

      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        
        {/* Stage Victory Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#232842] border-2 border-black font-press text-[10px] text-[#ffc933] shadow-[3px_3px_0_#000] mb-4">
          <span className="text-base animate-coin inline-block">🏆</span>
          <span>STAGE CLEAR! YOU REACHED THE BOSS PORTAL</span>
        </div>

        <h2 className="font-pixel text-3xl sm:text-5xl font-extrabold text-white text-pixel-shadow-sm tracking-wide mb-4">
          MARI MEMBUAT KARYA BERSAMA!
        </h2>

        <p className="font-pixel text-base sm:text-lg text-white/90 max-w-xl mb-8 leading-relaxed">
          Terbuka untuk kesempatan kerja magang, posisi full-time, proyek game development, full-stack web, maupun rekayasa embedded hardware.
        </p>

        {/* Primary Action Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <a
            href="mailto:mazizsukandar@gmail.com"
            className="retro-btn px-6 py-4 bg-[#ffc933] hover:bg-[#ffd870] text-black font-pixel font-bold text-sm tracking-wide shadow-[4px_4px_0_#000]"
          >
            ✉️ KIRIM EMAIL LANGSUNG (mazizsukandar@gmail.com)
          </a>

          <a
            href="/cv.pdf"
            download
            onClick={() => unlockAchievement('DOWNLOAD_CV')}
            className="retro-btn px-6 py-4 bg-[#5bf08a] hover:bg-[#85f5a8] text-black font-pixel font-bold text-sm tracking-wide shadow-[4px_4px_0_#000]"
          >
            📄 DOWNLOAD CV / RESUME
          </a>
        </div>

        {/* Social Badges Grid */}
        <div className="flex flex-wrap justify-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn px-4 py-2 bg-[#232842] hover:bg-[#343b61] text-white font-pixel font-bold text-xs shadow-[3px_3px_0_#000]"
          >
            🐙 GITHUB
          </a>

          <a
            href="https://itch.io"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn px-4 py-2 bg-[#ff5e7e] hover:bg-[#ff7b96] text-black font-pixel font-bold text-xs shadow-[3px_3px_0_#000]"
          >
            🎮 ITCH.IO
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn px-4 py-2 bg-[#0077b5] hover:bg-[#0092dd] text-white font-pixel font-bold text-xs shadow-[3px_3px_0_#000]"
          >
            💼 LINKEDIN
          </a>

          <a
            href="https://artstation.com"
            target="_blank"
            rel="noopener noreferrer"
            className="retro-btn px-4 py-2 bg-[#13aff0] hover:bg-[#3ec1fa] text-black font-pixel font-bold text-xs shadow-[3px_3px_0_#000]"
          >
            🎨 ARTSTATION
          </a>
        </div>

      </div>

      {/* Footer Area with Pixel Sprite & Credits */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t-3 border-black flex flex-col sm:flex-row items-center justify-between text-xs font-pixel text-white/70 gap-4">
        <div className="flex items-center gap-2">
          {/* Sprite Kelinci Animasi Idle */}
          <span className="text-2xl animate-sprite-bounce">🐰</span>
          <span>© {new Date().getFullYear()} Muhamad Aziz Sukandar. Crafted with Passion & Pixels.</span>
        </div>

        <div className="flex items-center gap-3 font-mono text-[11px] text-[#5bf08a]">
          <span className="px-2 py-0.5 bg-black/50 border border-black text-[#ffc933] font-press text-[9px] flex items-center gap-1">
            <PixelStar size={8} color="#ffc933" />
            <span>INSERT COIN TO CONTINUE</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 bg-[#5bf08a] animate-pulse" />
            <span>▲ Vercel Ready</span>
          </span>
        </div>
      </div>
    </section>
  );
};
