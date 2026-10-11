'use client';

import React from 'react';

const skillCategories = [
  {
    title: 'Game Development',
    icon: '🎮',
    badgeColor: 'bg-[#ffc933] text-black',
    accentBorder: 'border-l-6 border-l-[#ffc933]',
    skills: [
      { name: 'Unity Engine', level: 'Core Engine' },
      { name: 'Godot 4', level: '2D & Physics' },
      { name: 'C# Programming', level: 'OOP & Architecture' },
      { name: '2D Platformer Physics', level: 'Custom Kinematics' },
      { name: 'HLSL / Shaders', level: 'Visual FX' },
      { name: 'Game Design Document (GDD)', level: 'Concept & Level Design' },
    ],
  },
  {
    title: 'Full-Stack Web Development',
    icon: '⚛️',
    badgeColor: 'bg-[#5bf08a] text-black',
    accentBorder: 'border-l-6 border-l-[#5bf08a]',
    skills: [
      { name: 'React 19 & Next.js', level: 'App Router' },
      { name: 'TypeScript', level: 'Strict Type-Safe' },
      { name: 'Tailwind CSS', level: 'Modern Styling' },
      { name: 'Node.js & Express', level: 'RESTful Backend' },
      { name: 'PostgreSQL & Prisma', level: 'Relational Database' },
      { name: 'Vercel Deployment', level: 'CI/CD & Cloud Hosting' },
    ],
  },
  {
    title: 'Robotics & Embedded IoT',
    icon: '⚡',
    badgeColor: 'bg-[#4ee2ec] text-black',
    accentBorder: 'border-l-6 border-l-[#4ee2ec]',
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
    icon: '🧊',
    badgeColor: 'bg-[#ff7aa2] text-black',
    accentBorder: 'border-l-6 border-l-[#ff7aa2]',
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

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-[#232842] text-white border-t-4 border-black">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#101423] border-2 border-black font-press text-[10px] text-[#ffc933] shadow-[3px_3px_0_#000] mb-3">
            ▶ CHAPTER 03: PROFICIENCY
          </div>
          <h2 className="font-pixel text-3xl sm:text-5xl font-extrabold text-white text-pixel-shadow-sm tracking-wide mb-4">
            TECHNICAL SKILLS & COMPETENCY
          </h2>
          <p className="font-pixel text-base sm:text-lg text-white/80 max-w-xl">
            Keahlian dikelompokkan berdasarkan pilar spesialisasi: Game, Web, IoT/Robotics, dan Visual Art.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((group) => (
            <div
              key={group.title}
              className={`bg-[#171b2e] border-4 border-black p-6 sm:p-8 shadow-[6px_6px_0_#000] flex flex-col justify-between ${group.accentBorder}`}
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-6 border-b-2 border-black/80">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{group.icon}</span>
                    <h3 className="font-pixel text-xl sm:text-2xl font-bold text-white">
                      {group.title}
                    </h3>
                  </div>
                  <span className={`font-press text-[9px] px-2 py-1 border border-black font-bold ${group.badgeColor}`}>
                    ACTIVE
                  </span>
                </div>

                {/* Skill Badges List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="p-3 bg-[#0d101c] border-2 border-black shadow-[2px_2px_0_#000] flex flex-col hover:border-[#ffc933] transition-colors"
                    >
                      <span className="font-pixel text-base font-bold text-white">
                        {skill.name}
                      </span>
                      <span className="text-xs text-white/60 font-mono mt-0.5">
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
