'use client';

import React from 'react';
import { PixelStar } from './PixelStar';
import { useGame } from '../context/GameContext';
import {
  PixelGamepad,
  PixelCode,
  PixelChip,
  PixelPalette,
} from './PixelIcons';

const skillCategories = [
  {
    title: 'Game Development',
    iconType: 'game' as const,
    badgeColor: 'bg-[#ffc933] text-black',
    accentBorder: 'border-l-8 border-l-[#ffc933]',
    skills: [
      { name: 'Unity Engine', level: 'Core Engine' },
      { name: 'Godot 4', level: '2D & Physics' },
      { name: 'C# Programming', level: 'OOP & Architecture' },
      { name: '2D Platformer Physics', level: 'Custom Kinematics' },
      { name: 'HLSL / Shaders', level: 'Visual FX' },
      { name: 'Game Design Doc (GDD)', level: 'Concept & Level Design' },
    ],
  },
  {
    title: 'Frontend Web Development',
    iconType: 'web' as const,
    badgeColor: 'bg-[#5bf08a] text-black',
    accentBorder: 'border-l-8 border-l-[#5bf08a]',
    skills: [
      { name: 'React & Next.js', level: 'App Router & UI' },
      { name: 'TypeScript', level: 'Strict Type-Safe' },
      { name: 'Tailwind CSS', level: 'Responsive Styling' },
      { name: 'Git / GitHub', level: 'Team Collaboration' },
    ],
  },
  {
    title: 'Robotics & Embedded IoT',
    iconType: 'iot' as const,
    badgeColor: 'bg-[#4ee2ec] text-black',
    accentBorder: 'border-l-8 border-l-[#4ee2ec]',
    skills: [
      { name: 'Arduino IDE & C++', level: 'Microcontroller Logic' },
      { name: 'ESP32 Wi-Fi / BLE', level: 'Wireless Networking' },
      { name: 'LabVIEW', level: 'Data Acquisition (DAQ)' },
      { name: 'MQTT Protocol', level: 'Telemetry Streaming' },
      { name: 'FreeRTOS', level: 'Multi-Tasking Kernel' },
      { name: 'Sensor Integration', level: 'Analog / Digital Sensors' },
    ],
  },
  {
    title: '3D Modeling & Pixel Art',
    iconType: 'art' as const,
    badgeColor: 'bg-[#ff7aa2] text-black',
    accentBorder: 'border-l-8 border-l-[#ff7aa2]',
    skills: [
      { name: 'Blender 3D', level: 'Low-Poly Modeling' },
      { name: 'Aseprite', level: 'Frame-by-Frame Sprite' },
      { name: 'Krita', level: 'Concept Art & Sketching' },
      { name: 'Sprite Sheet Packaging', level: 'Animation Rigging' },
      { name: 'UV Mapping & Baking', level: 'Game Ready Assets' },
      { name: 'Tilemap Design', level: '2D Level Art' },
    ],
  },
];

const renderCategoryIcon = (type: 'game' | 'web' | 'iot' | 'art') => {
  switch (type) {
    case 'game':
      return <PixelGamepad size={22} />;
    case 'web':
      return <PixelCode size={22} color="#5bf08a" />;
    case 'iot':
      return <PixelChip size={20} color="#4ee2ec" />;
    case 'art':
      return <PixelPalette size={20} />;
  }
};

export const SkillsSection: React.FC = () => {
  const { isNightMode, lang } = useGame();

  return (
    <section
      id="skills"
      className={`relative pixel-bg-grid text-white transition-colors duration-500 ${
        isNightMode ? 'bg-[#111528]' : 'bg-[#232842]'
      }`}
    >
      {/* Pixel Checker Divider */}
      <div className="pixel-checker-strip" />

      <div className="py-24 px-6 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#101423] border-3 border-black font-press text-[9px] text-[#ffc933] shadow-[3px_3px_0_#000] mb-3">
            <PixelStar size={12} color="#ffc933" />
            <span>CHAPTER 03: PROFICIENCY</span>
          </div>
          <h2 className="font-pixel text-3xl sm:text-5xl font-extrabold text-white text-pixel-shadow-sm tracking-wide mb-4">
            TECHNICAL SKILLS &amp; COMPETENCY
          </h2>
          <p className="font-pixel text-base sm:text-lg text-white/80 max-w-xl">
            {lang === 'id'
              ? 'Keahlian dikelompokkan berdasarkan pilar spesialisasi: Game, Web, IoT/Robotics, dan Visual Art.'
              : 'Technical skills grouped by core discipline: Game Dev, Front-End Web, IoT/Robotics, and 3D/Pixel Art.'}
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((group) => (
            <div
              key={group.title}
              className={`bg-[#171b2e] pixel-panel p-6 sm:p-8 flex flex-col justify-between ${group.accentBorder}`}
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-6 border-b-3 border-black">
                  <div className="flex items-center gap-3">
                    {renderCategoryIcon(group.iconType)}
                    <h3 className="font-pixel text-xl sm:text-2xl font-bold text-white">
                      {group.title}
                    </h3>
                  </div>
                  <span className={`font-press text-[8px] px-2 py-1 border-2 border-black font-bold ${group.badgeColor}`}>
                    ACTIVE
                  </span>
                </div>

                {/* Skill Badges List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-2">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 bg-[#0d101c] border-2 border-black shadow-[3px_3px_0_#000] flex flex-col hover:border-[#ffc933] hover:-translate-y-0.5 transition-all"
                    >
                      <span className="font-pixel text-base font-bold text-white">
                        {skill.name}
                      </span>
                      <span className="font-press text-[8px] text-white/60 mt-1">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
