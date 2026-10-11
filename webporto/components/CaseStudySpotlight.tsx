import React from 'react';

export const CaseStudySpotlight: React.FC = () => {
  return (
    <section id="case-study" className="py-20 px-6 max-w-7xl mx-auto border-t-4 border-black">
      <div className="flex flex-col items-center text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 border-2 border-black font-pixel text-[10px] text-rose-400 mb-3 shadow-[2px_2px_0px_0px_#000]">
          ⚔️ MAIN QUEST DEEP-DIVE
        </div>
        <h2 className="font-pixel text-xl sm:text-3xl text-white tracking-wider mb-3">
          FEATURED BOSS MISSION
        </h2>
        <p className="font-pixel-sub text-xl text-slate-400 max-w-2xl">
          Eksplorasi teknis mendalam perancangan Game Mechanics, custom physics raycast solver, dan Game Design Document (GDD).
        </p>
      </div>

      <div className="bg-[#111728] border-4 border-black p-6 sm:p-10 shadow-[8px_8px_0px_0px_#000] relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-block font-pixel text-[10px] px-2.5 py-1 bg-amber-400 text-slate-950 border border-black mb-3">
              ★ SYSTEM ARCHITECTURE
            </div>
            
            <h3 className="font-pixel text-sm sm:text-lg text-white leading-relaxed mb-4">
              Aether Shift: Custom Vector Gravity Engine & Dynamic Collision Solver
            </h3>

            <p className="font-pixel-sub text-lg text-slate-300 leading-relaxed mb-4">
              Alih-alih mengandalkan physics default bawaan engine yang rentan terhadap glitch jitter pada puzzle presisi, saya merancang sistem <strong>Raycast Kinematic Controller</strong> modular dengan vektor gravitasi dinamis 360 derajat.
            </p>

            <div className="space-y-2 mb-6 font-pixel-sub text-lg text-slate-300">
              <div className="flex items-start gap-2">
                <span className="text-emerald-400">►</span>
                <span><strong>Modular State Machine:</strong> Pemisahan Input Handling, Kinematics, dan Animation Trigger.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-400">►</span>
                <span><strong>Predictive Raycasting:</strong> Meniadakan tunneling glitch saat karakter bergerak cepat.</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-emerald-400">►</span>
                <span><strong>Custom Level Editor Tooling:</strong> Custom Inspector Unity untuk penyusunan zona medan gravitasi.</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn px-4 py-2.5 font-pixel text-[10px] bg-slate-900 text-slate-100 border-2 border-black hover:bg-slate-800"
              >
                📜 [READ_GDD & CODE]
              </a>
              <a
                href="https://itch.io"
                target="_blank"
                rel="noopener noreferrer"
                className="pixel-btn px-4 py-2.5 font-pixel text-[10px] bg-emerald-400 text-slate-950 border-2 border-black font-bold hover:bg-emerald-300"
              >
                🎮 [PLAY_WEBGL_BUILD]
              </a>
            </div>
          </div>

          <div className="border-3 border-black bg-black p-2 shadow-[4px_4px_0px_0px_#000]">
            <div className="relative aspect-video overflow-hidden border-2 border-slate-800">
              <img
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80"
                alt="Aether Shift Physics Simulation"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-2 left-2 right-2 px-3 py-1.5 bg-black/90 border border-slate-700 flex items-center justify-between font-pixel text-[9px] text-emerald-400">
                <span>SIMULATION: ACTIVE</span>
                <span>60 FPS STABLE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
