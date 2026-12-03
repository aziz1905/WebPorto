'use client';

import React, { useState, useMemo } from 'react';
import { projectsData } from '../data/projects';
import { PixelStar } from './PixelStar';
import {
  PixelFlag,
  PixelGamepad,
  PixelRocket,
  PixelCode,
  PixelPalette,
} from './PixelIcons';
import { AssetShowcaseModal } from './AssetShowcaseModal';
import { useGame } from '../context/GameContext';

export const ProjectShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [assetModalOpen, setAssetModalOpen] = useState(false);
  const { unlockAchievement, playClickSound, isNightMode, lang } = useGame();

  const categories = useMemo(() => {
    const uniqueCats = Array.from(new Set(projectsData.map((p) => p.category)));
    return ['All', ...uniqueCats];
  }, []);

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
    <section
      id="projects"
      className={`relative pixel-bg-grid text-white transition-colors duration-500 ${
        isNightMode ? 'bg-[#090f26]' : 'bg-[#0a2786]'
      }`}
    >
      {/* Pixel Checker Divider */}
      <div className="pixel-checker-strip" />

      <div className="py-24 px-6">
        {/* Decorative Corner Pixel Flags & Stars */}
        <div className="max-w-7xl mx-auto flex items-center justify-between mb-2">
          <span className="font-press text-[10px] text-[#ffc933] hidden sm:inline-flex items-center gap-1.5">
            <PixelFlag size={14} color="#ffc933" />
            <span>CHECKPOINT 02</span>
          </span>
          <span className="font-press text-[10px] text-[#5bf08a] hidden sm:inline-flex items-center gap-1.5">
            <PixelStar size={12} color="#5bf08a" />
            <span>BONUS STAGE ACTIVE</span>
            <PixelStar size={12} color="#5bf08a" />
          </span>
        </div>

        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="flex flex-col items-center text-center mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#232842] border-3 border-black font-press text-[9px] text-[#5bf08a] shadow-[3px_3px_0_#000] mb-3">
              <PixelGamepad size={14} />
              <span>STAGE SELECT: MISSION GALLERY</span>
            </div>
            <h2 className="font-pixel text-3xl sm:text-5xl font-extrabold text-white text-pixel-shadow-sm tracking-wide mb-4">
              PROJECTS &amp; EXPERIENCE
            </h2>
            <p className="font-pixel text-base sm:text-lg text-white/90 max-w-2xl leading-relaxed">
              {lang === 'id'
                ? 'Pilih cartridge proyek di bawah ini untuk melihat demo interaktif, model 3D, dan dokumentasi gameplay.'
                : 'Select a project cartridge below to explore playable builds, interactive 3D models, and pixel art sprites.'}
            </p>

            {/* Filter Bar */}
            <div className="flex flex-wrap justify-center gap-2.5 mt-8 p-2.5 bg-[#121c42] border-4 border-black shadow-[5px_5px_0_#000]">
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
                    className={`retro-btn px-3.5 py-2 font-press text-[9px] sm:text-[10px] font-bold tracking-wide transition-all flex items-center gap-2 ${
                      isActive
                        ? 'bg-[#ffc933] text-black'
                        : 'bg-[#232842] text-white/90 hover:bg-[#32395d]'
                    }`}
                  >
                    <span>{cat.toUpperCase()}</span>
                    <span
                      className={`text-[9px] px-1.5 py-0.5 font-press border border-black ${
                        isActive ? 'bg-black text-[#ffc933]' : 'bg-black/70 text-white/80'
                      }`}
                    >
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
                  project.featured ? 'bg-[#153ebf]' : 'bg-[#103099]'
                }`}
              >
                <div>
                  {/* Header Card Bar */}
                  <div className="bg-[#232842] border-b-4 border-black px-4 py-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-press text-[8px] px-2 py-0.5 bg-[#ffc933] text-black font-bold border-2 border-black">
                        {(project.category ?? 'PROJECT').toUpperCase()}
                      </span>
                      <span className="font-press text-[8px] text-white/60">
                        LVL.0{idx + 1}
                      </span>
                    </div>
                    {project.highlightBadge && (
                      <span className="font-press text-[8px] text-[#5bf08a] font-bold animate-pulse flex items-center gap-1">
                        <PixelStar size={10} color="#5bf08a" />
                        <span>{project.highlightBadge.replace('★ ', '')}</span>
                      </span>
                    )}
                  </div>

                  {/* Thumbnail Gambar */}
                  <div
                    onClick={() => {
                      if (project.hasAssetPreview) {
                        playClickSound();
                        setAssetModalOpen(true);
                      }
                    }}
                    className={`relative aspect-video w-full overflow-hidden border-b-4 border-black ${
                      project.thumbnail.endsWith('.gif')
                        ? 'bg-[#0b1437] pixel-bg-grid flex items-center justify-center p-4'
                        : 'bg-black'
                    } ${project.hasAssetPreview ? 'cursor-pointer' : ''}`}
                  >
                    <img
                      src={project.thumbnail}
                      alt={project.title}
                      className={`pixelated hover:scale-105 transition-transform duration-300 ${
                        project.thumbnail.endsWith('.gif')
                          ? 'h-full w-auto object-contain'
                          : 'w-full h-full object-cover'
                      }`}
                      loading="lazy"
                    />
                    <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/85 font-press text-[8px] text-[#5bf08a] border-2 border-black flex items-center gap-1">
                      <PixelStar size={8} color="#5bf08a" />
                      <span>{project.hasAssetPreview ? 'CLICK FOR 3D & PIXEL VIEWER' : 'PIXEL READY • 60 FPS'}</span>
                    </div>
                  </div>

                  {/* Isi Konten */}
                  <div className="p-5">
                    <h3 className="font-pixel text-xl sm:text-2xl font-bold text-white mb-2 leading-snug">
                      {project.title}
                    </h3>

                    <p className="font-pixel text-sm sm:text-base text-white/85 leading-relaxed mb-4">
                      {lang === 'id' ? project.summary : project.summaryEn}
                    </p>

                    {/* Tag Teknologi */}
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="font-press text-[8px] px-2 py-1 bg-[#0a1844] text-[#fef8e7] border-2 border-black"
                        >
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="p-5 pt-3 border-t-3 border-black/60 flex flex-wrap items-center gap-3">
                  {project.hasAssetPreview && (
                    <button
                      onClick={() => {
                        playClickSound();
                        setAssetModalOpen(true);
                      }}
                      className="retro-btn px-3 py-1.5 font-press text-[9px] font-bold tracking-wide gap-1.5 bg-[#5bf08a] text-black hover:bg-[#85f5a8]"
                    >
                      <PixelPalette size={12} />
                      <span>PREVIEW 3D &amp; PIXEL</span>
                    </button>
                  )}
                  {project.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`retro-btn px-3 py-1.5 font-press text-[9px] font-bold tracking-wide gap-1.5 ${
                        link.type === 'play'
                          ? 'bg-[#ffc933] text-black hover:bg-[#ffd666]'
                          : link.type === 'live'
                          ? 'bg-[#5bf08a] text-black hover:bg-[#85f5a8]'
                          : 'bg-[#232842] text-white hover:bg-[#343b61]'
                      }`}
                    >
                      {link.type === 'play' && <PixelGamepad size={13} />}
                      {link.type === 'live' && <PixelRocket size={12} />}
                      {link.type === 'github' && <PixelCode size={12} color="#ffc933" />}
                      {link.type === 'art' && <PixelPalette size={12} />}
                      <span>{link.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive 3D FBX & Pixel Art Preview Modal */}
      <AssetShowcaseModal
        isOpen={assetModalOpen}
        onClose={() => setAssetModalOpen(false)}
      />
    </section>
  );
};
