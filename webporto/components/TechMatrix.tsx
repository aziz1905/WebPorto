import React from 'react';

const techGroups = [
  {
    title: 'GAME_DEV & ENGINE',
    classRole: 'CLASS: GAME ARCHITECT',
    icon: '🎮',
    borderBadge: 'border-amber-400 bg-amber-400 text-black',
    description: 'Game mechanics, 2D physics puzzles, state machines, and level design.',
    skills: ['Unity Engine', 'Godot 4', 'C#', 'GDScript', 'HLSL / Shaders', 'Game Design Doc (GDD)'],
  },
  {
    title: '3D & PIXEL ASSETS',
    classRole: 'CLASS: VISUAL ARTISAN',
    icon: '🧊',
    borderBadge: 'border-pink-400 bg-pink-400 text-black',
    description: 'Low-poly 3D modeling, UV unwrap, sprite animation, dan pixel art.',
    skills: ['Blender 3D', 'Aseprite', 'Krita', 'Substance Painter', 'Sprite Sheets', 'PBR Materials'],
  },
  {
    title: 'FULL-STACK WEB',
    classRole: 'CLASS: CODE MAGE',
    icon: '💻',
    borderBadge: 'border-cyan-400 bg-cyan-400 text-black',
    description: 'Aplikasi web type-safe, performa tinggi, dan database relasional modern.',
    skills: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Prisma ORM'],
  },
  {
    title: 'IoT & EMBEDDED',
    classRole: 'CLASS: MECHATRONIC',
    icon: '⚡',
    borderBadge: 'border-emerald-400 bg-emerald-400 text-black',
    description: 'Arsitektur mikrokontroler real-time, protokol nirkabel, dan telemetri sensor.',
    skills: ['ESP32', 'Arduino', 'FreeRTOS', 'MQTT Protocol', 'Python', 'Pandas & NumPy', 'Grafana'],
  },
];

export const TechMatrix: React.FC = () => {
  return (
    <section id="skills" className="py-20 px-6 max-w-7xl mx-auto border-t-4 border-black">
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border-2 border-black font-pixel text-[10px] text-cyan-400 mb-3 shadow-[2px_2px_0px_0px_#000]">
          ▶ RPG INVENTORY : STAT MATRIX
        </div>
        <h2 className="font-pixel text-xl sm:text-3xl text-white tracking-wider mb-3">
          SKILL TREE & PROFICIENCY
        </h2>
        <p className="font-pixel-sub text-xl text-slate-400 max-w-xl">
          Kemampuan teknis yang teruji dalam ekosistem Game, Web Modern, serta Embedded Hardware.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {techGroups.map((group) => (
          <div
            key={group.title}
            className="bg-[#101524] border-3 border-black p-6 shadow-[5px_5px_0px_0px_#000] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b-2 border-slate-800">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{group.icon}</span>
                  <h3 className="font-pixel text-xs sm:text-sm text-white">
                    {group.title}
                  </h3>
                </div>
                <span className={`font-pixel text-[9px] px-2 py-0.5 border border-black font-bold ${group.borderBadge}`}>
                  {group.classRole}
                </span>
              </div>

              <p className="font-pixel-sub text-lg text-slate-300 leading-snug mb-5">
                {group.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-4 border-t-2 border-slate-800">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="font-pixel text-[9px] px-2.5 py-1 bg-slate-950 text-slate-300 border-2 border-black hover:border-emerald-400 hover:text-emerald-400 transition-colors"
                >
                  +{skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
