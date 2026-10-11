'use client';

import React from 'react';

export const ContactFooter: React.FC = () => {
  return (
    <footer id="contact" className="border-t-4 border-black bg-[#0a0d16] py-16 px-6">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Retro Game Continue Header */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border-2 border-black font-pixel text-[10px] text-emerald-400 mb-4 shadow-[2px_2px_0px_0px_#000]">
          🪙 CONTINUE? 9... 8... 7...
        </div>

        <h2 className="font-pixel text-xl sm:text-3xl text-white tracking-wider mb-4">
          READY TO START A NEW CO-OP MISSION?
        </h2>

        <p className="font-pixel-sub text-xl text-slate-300 max-w-xl mb-8 leading-relaxed">
          Terbuka untuk kolaborasi proyek Game, pembuatan aset 3D & Pixel Art, pengembangan Full-Stack Web App, atau hardware prototyping IoT.
        </p>

        {/* Big Retro Action Button */}
        <a
          href="mailto:mazizsukandar@gmail.com"
          className="pixel-btn px-6 sm:px-8 py-4 font-pixel text-xs sm:text-sm bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 border-3 border-black font-bold mb-10 flex items-center gap-3 hover:from-emerald-300 hover:to-cyan-300"
        >
          <span>✉️</span> [SEND_EMAIL: mazizsukandar@gmail.com]
        </a>

        {/* Social Links */}
        <div className="flex flex-wrap justify-center gap-4 font-pixel text-[10px] text-slate-300 mb-10">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 border border-black bg-slate-900 hover:text-emerald-400 hover:border-emerald-400"
          >
            GITHUB
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 border border-black bg-slate-900 hover:text-emerald-400 hover:border-emerald-400"
          >
            LINKEDIN
          </a>
          <a
            href="https://itch.io"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 border border-black bg-slate-900 hover:text-rose-400 hover:border-rose-400"
          >
            ITCH.IO
          </a>
          <a
            href="https://artstation.com"
            target="_blank"
            rel="noopener noreferrer"
            className="px-2.5 py-1 border border-black bg-slate-900 hover:text-cyan-400 hover:border-cyan-400"
          >
            ARTSTATION
          </a>
        </div>

        {/* Bottom Footer Info */}
        <div className="w-full pt-6 border-t-2 border-slate-900 flex flex-col sm:flex-row items-center justify-between font-pixel text-[9px] text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} M. AZIZ SUKANDAR. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-400 inline-block animate-pulse" />
            <span>POWERED BY NEXT.JS & ▲ VERCEL</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
