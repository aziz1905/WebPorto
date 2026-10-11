'use client';

import React, { useState, useMemo } from 'react';
import { projectsData, ProjectItem } from '../data/projects';
import { PixelStar } from './PixelStar';
import { useGame } from '../context/GameContext';

export const ProjectShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { unlockAchievement, playClickSound } = useGame();

  const categories = ['All', 'Game', 'Web', 'IoT / Robotics', '3D & Art'];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') return projectsData;
    return projectsData.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategorySelect = (cat: string) => {
    setSelectedCategory(cat);
    playClickSound();
    if (cat !== 'All') {
      unlockAchievement('EXPLORE_PROJECTS');
    }
  };

  return (
    <section id="projects" className="py-24 px-6 bg-[#0a2786] text-white border-t-4 border-black relative">
      
      {/* Decorative Corner Pixel Flags & Stars */}
      <div className="max-w-7xl mx-auto flex items-center justify-between mb-2">
        <span className="font-press text-xs text-[#ffc933] hidden sm:inline flex items-center gap-1.5">
          <span>🚩</span> CHECKPOINT 02
        </span>
        <span className="font-press text-xs text-[#5bf08a] hidden sm:inline flex items-center gap-1.5">
          <PixelStar size={12} color="#5bf08a" />
          <span>BONUS STAGE ACTIVE</span>
          <PixelStar size={12} color="#5bf08a" />
        </span>
      </div>

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#232842] border-2 border-black font-press text-[10px] text-[#5bf08a] shadow-[3px_3px_0_#000] mb-3">
            <span>🎮</span> STAGE SELECT: MISSION GALLERY
          </div>
          <h2 className="font-pixel text-3xl sm:text-5xl font-extrabold text-white text-pixel-shadow-sm tracking-wide mb-4">
            PROJECTS & EXPERIENCE
          </h2>
          <p className="font-pixel text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
            Pilih cartridge proyek di bawah ini untuk melihat demo interaktif, source code, dan dokumentasi mekanik gameplay.
          </p>

          {/* Filter Bar */}
          <div className="flex flex-wrap justify-center gap-2.5 mt-8 p-2 bg-[#121c42] border-3 border-black shadow-[4px_4px_0_#000]">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              const count =
                cat === 'All'
                  ? projectsData.length
                  : projectsData.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className={`retro-btn px-4 py-2 font-pixel text-xs sm:text-sm font-bold tracking-wide transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#ffc933] text-black shadow-[2px_2px_0_#000]'
                      : 'bg-[#232842] text-white/90 hover:bg-[#32395d]'
                  }`}
                >
                  <span>{cat.toUpperCase()}</span>
                  <span className={`text-[10px] px-1 font-press ${isActive ? 'bg-black text-[#ffc933]' : 'bg-black/60 text-white/70'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, idx) => (
            <div
              key={project.id}
              className={`retro-card flex flex-col justify-between overflow-hidden pixel-corner-box ${
                project.featured
                  ? 'bg-[#153ebf] border-[#ffc933]'
                  : 'bg-[#103099]'
              }`}
            >
              <div>
                {/* Header Card Bar */}
                <div className="bg-[#232842] border-b-3 border-black px-4 py-2 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-press text-[9px] px-2 py-0.5 bg-[#ffc933] text-black font-bold border border-black">
                      {project.category}
                    </span>
                    <span className="font-press text-[9px] text-white/60">
                      LVL.0{idx + 1}
                    </span>
                  </div>
                  {project.highlightBadge && (
                    <span className="font-press text-[9px] text-[#5bf08a] font-bold animate-pulse flex items-center gap-1">
                      <PixelStar size={10} color="#5bf08a" />
                      {project.highlightBadge}
                    </span>
                  )}
                </div>

                {/* Thumbnail Gambar */}
                <div className="relative aspect-video w-full bg-black overflow-hidden border-b-3 border-black">
                  <img
                    src={project.thumbnail}
                    alt={project.title}
                    className="w-full h-full object-cover pixelated hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  {/* Decorative Scanline / Resolution Pill */}
                  <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/80 font-press text-[8px] text-[#5bf08a] border border-black flex items-center gap-1">
                    <PixelStar size={8} color="#5bf08a" />
                    <span>PIXEL READY • 60 FPS</span>
                  </div>
                </div>

                {/* Isi Konten */}
                <div className="p-5">
                  <h3 className="font-pixel text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                    {project.title}
                  </h3>

                  <p className="font-pixel text-sm sm:text-base text-white/85 leading-relaxed mb-4">
                    {project.summary}
                  </p>

                  {/* Tag Teknologi */}
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-pixel text-xs px-2 py-0.5 bg-[#0a1844] text-[#fef8e7] border border-black"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 border-t-2 border-black/40 flex flex-wrap items-center gap-3">
                {project.links.map((link) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`retro-btn px-3 py-1.5 font-pixel text-xs font-bold tracking-wide ${
                      link.type === 'play'
                        ? 'bg-[#ffc933] text-black hover:bg-[#ffd666]'
                        : link.type === 'live'
                        ? 'bg-[#5bf08a] text-black hover:bg-[#85f5a8]'
                        : 'bg-[#232842] text-white hover:bg-[#343b61]'
                    }`}
                  >
                    {link.type === 'play' && '🎮 '}
                    {link.type === 'live' && '🚀 '}
                    {link.type === 'github' && '🐙 '}
                    {link.type === 'art' && '🎨 '}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
