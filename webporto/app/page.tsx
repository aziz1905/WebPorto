import { GameProvider } from '../context/GameContext';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ProjectShowcase } from '../components/ProjectShowcase';
import { SkillsSection } from '../components/SkillsSection';
import { ContactSection } from '../components/ContactSection';
import { QuestWidget } from '../components/QuestWidget';

export default function Home() {
  return (
    <GameProvider>
      <div className="min-h-screen bg-[#0e2d9c] text-white flex flex-col font-pixel relative">
        {/* 1. Navbar Tipis Sticky dengan Game HUD Bar */}
        <Navbar />

        <main className="flex-1">
          {/* 2. Hero Banner Lebar dengan Bintang Pixel & Blok Misteri [?] */}
          <HeroSection />

          {/* 3. About Section (Bio + Tool Badges) */}
          <AboutSection />

          {/* 4. Projects & Experience (Cartridge Scout Quest Trigger) */}
          <ProjectShowcase />

          {/* 5. Skills Section (Ikon/Badge berwarna per pilar) */}
          <SkillsSection />

          {/* 6. Contact & 7. Footer */}
          <ContactSection />
        </main>

        {/* Floating Quest & Achievements Log Widget */}
        <QuestWidget />
      </div>
    </GameProvider>
  );
}
