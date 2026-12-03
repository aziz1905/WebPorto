'use client';

import React from 'react';
import { PixelStar } from './PixelStar';
import {
  PixelTrophy,
  PixelMail,
  PixelDocument,
  PixelCode,
  PixelGamepad,
  PixelBunny,
  PixelFlag,
} from './PixelIcons';
import { useGame } from '../context/GameContext';

export const ContactSection: React.FC = () => {
  const { unlockAchievement, isNightMode, lang } = useGame();

  return (
    <section
      id="contact"
      className={`relative pixel-bg-grid text-white overflow-hidden transition-colors duration-500 ${
        isNightMode ? 'bg-[#08102b]' : 'bg-[#0c2f9e]'
      }`}
    >
      {/* Pixel Checker Divider */}
      <div className="pixel-checker-strip" />

      {/* Decorative Pixel Sparkles di Background */}
      <div className="absolute top-14 left-[12%] flex items-center gap-2 select-none animate-star-1 opacity-55">
        <PixelStar size={14} color="#ffc933" />
        <span className="font-press text-[9px] text-[#ffc933]">BONUS</span>
      </div>
      <div className="absolute top-24 right-[12%] flex items-center gap-2 select-none animate-star-3 opacity-55">
        <PixelStar size={14} color="#5bf08a" />
        <span className="font-press text-[9px] text-[#5bf08a]">CLEAR</span>
      </div>

      <div className="py-24 px-6">
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          {/* Stage Victory Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#232842] border-3 border-black font-press text-[9px] text-[#ffc933] shadow-[3px_3px_0_#000] mb-5">
            <PixelTrophy size={14} className="animate-coin" />
            <span>STAGE CLEAR! LET&apos;S CONNECT</span>
          </div>

          <h2 className="font-pixel text-3xl sm:text-5xl font-extrabold text-white text-pixel-shadow-sm tracking-wide mb-4">
            {lang === 'id' ? 'MARI MEMBUAT KARYA BERSAMA!' : "LET'S BUILD SOMETHING GREAT!"}
          </h2>

          <p className="font-pixel text-base sm:text-lg text-white/90 max-w-xl mb-8 leading-relaxed">
            {lang === 'id'
              ? 'Berdomisili di Jakarta, Indonesia. Terbuka untuk kesempatan magang, proyek kolaborasi Game Development, Front-End Web Engineering, maupun Embedded Systems / Automation.'
              : 'Based in Jakarta, Indonesia. Open to internships, collaborative Game Development projects, Front-End Web Engineering, and Embedded Systems / Automation roles.'}
          </p>

          {/* Primary Action Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="mailto:azizcube1905@gmail.com"
              className="retro-btn px-6 py-4 bg-[#ffc933] hover:bg-[#ffd870] text-black font-press text-[10px] sm:text-xs font-bold tracking-wide gap-2.5"
            >
              <PixelMail size={16} />
              <span>EMAIL: azizcube1905@gmail.com</span>
            </a>

            <a
              href="/cv.pdf"
              download
              onClick={() => unlockAchievement('DOWNLOAD_CV')}
              className="retro-btn px-6 py-4 bg-[#5bf08a] hover:bg-[#85f5a8] text-black font-press text-[10px] sm:text-xs font-bold tracking-wide gap-2.5"
            >
              <PixelDocument size={14} />
              <span>DOWNLOAD CV / RESUME</span>
            </a>
          </div>

          {/* Social Badges Grid (Real Links from CV) */}
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href="https://github.com/aziz1905"
              target="_blank"
              rel="noopener noreferrer"
              className="retro-btn px-4 py-2 bg-[#232842] hover:bg-[#343b61] text-white font-press text-[9px] font-bold gap-2"
            >
              <PixelCode size={13} color="#ffc933" />
              <span>GITHUB (@aziz1905)</span>
            </a>

            <a
              href="https://ignatziusdev.itch.io"
              target="_blank"
              rel="noopener noreferrer"
              className="retro-btn px-4 py-2 bg-[#ff5e7e] hover:bg-[#ff7b96] text-black font-press text-[9px] font-bold gap-2"
            >
              <PixelGamepad size={14} />
              <span>ITCH.IO (ignatziusdev)</span>
            </a>

            <a
              href="https://www.linkedin.com/in/muhamad-aziz-sukandar/"
              target="_blank"
              rel="noopener noreferrer"
              className="retro-btn px-4 py-2 bg-[#0077b5] hover:bg-[#0092dd] text-white font-press text-[9px] font-bold gap-2"
            >
              <PixelFlag size={13} color="#fef8e7" />
              <span>LINKEDIN</span>
            </a>
          </div>
        </div>

        {/* Footer Area with Pixel Bunny Sprite & Credits */}
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t-4 border-black flex flex-col sm:flex-row items-center justify-between text-xs font-pixel text-white/80 gap-4">
          <div className="flex items-center gap-3">
            <PixelBunny size={24} className="animate-sprite-bounce" />
            <span>© {new Date().getFullYear()} Muhamad Aziz Sukandar • Jakarta, Indonesia</span>
          </div>

          <div className="flex items-center gap-3 font-press text-[9px] text-[#5bf08a]">
            <span className="px-2.5 py-1 bg-[#071645] border-2 border-black text-[#ffc933] inline-flex items-center gap-1.5 shadow-[2px_2px_0_#000]">
              <PixelStar size={8} color="#ffc933" />
              <span>INSERT COIN TO CONTINUE</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2 h-2 bg-[#5bf08a] animate-pulse" />
              <span>VERCEL READY</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};
