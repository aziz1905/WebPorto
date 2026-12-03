'use client';

import React from 'react';
import { Project, ProjectLink } from '../types/project';

interface ProjectCardProps {
  project: Project;
}

const getCategoryDetails = (category: Project['category']) => {
  switch (category) {
    case 'Game':
      return {
        label: 'GAME_DEV',
        color: 'bg-amber-400 text-black',
      };
    case 'Web':
      return {
        label: 'WEB_APP',
        color: 'bg-cyan-400 text-black',
      };
    case '3D & Art':
      return {
        label: 'PIXEL/3D',
        color: 'bg-pink-400 text-black',
      };
    case 'IoT / Robotics':
      return {
        label: 'IoT_TECH',
        color: 'bg-emerald-400 text-black',
      };
  }
};

const renderLinkButton = (link: ProjectLink) => {
  return (
    <a
      key={link.url}
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      className="pixel-btn px-2.5 py-1.5 font-pixel text-[10px] border-2 border-black bg-slate-800 text-slate-100 hover:bg-slate-700 flex items-center gap-1.5"
    >
      {link.type === 'github' && <span>🐙 [REPO]</span>}
      {link.type === 'live' && <span>🚀 [DEMO]</span>}
      {(link.type === 'play' || link.type === 'game-build') && <span>🎮 [PLAY]</span>}
      {(link.type === 'art' || link.type === 'artstation') && <span>🎨 [ART]</span>}
    </a>
  );
};

export const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const cat = getCategoryDetails(project.category);

  return (
    <div className="group relative flex flex-col bg-[#111728] border-3 border-black shadow-[4px_4px_0px_0px_#000] hover:shadow-[6px_6px_0px_0px_#22c55e] hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all overflow-hidden">
      {/* Top Cartridge Header Bar */}
      <div className="bg-slate-900 border-b-2 border-black px-3 py-1.5 flex items-center justify-between">
        <span className={`font-pixel text-[9px] px-2 py-0.5 border border-black font-bold ${cat.color}`}>
          {cat.label}
        </span>
        <span className="font-pixel text-[9px] text-slate-400">
          ID: {project.id}
        </span>
      </div>

      {/* Thumbnail */}
      <div className="relative aspect-video w-full overflow-hidden bg-black border-b-2 border-black">
        <img
          src={project.thumbnail}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-pixel text-xs sm:text-sm text-white mb-2 leading-relaxed group-hover:text-emerald-400 transition-colors">
          {project.title}
        </h3>

        <p className="font-pixel-sub text-lg text-slate-300 leading-snug line-clamp-3 mb-4">
          {project.summary}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mb-5 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="font-pixel text-[9px] px-2 py-0.5 bg-black/70 text-slate-300 border border-slate-700"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* Action Link Buttons */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t-2 border-slate-800">
          {project.links.map((link) => renderLinkButton(link))}
        </div>
      </div>
    </div>
  );
};
