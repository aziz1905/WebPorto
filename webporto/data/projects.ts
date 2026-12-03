export interface ProjectLink {
  label: string;
  url: string;
  type: 'play' | 'github' | 'live' | 'art';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Game' | 'Web' | 'IoT / Robotics' | '3D & Art';
  summary: string;
  summaryEn: string;
  thumbnail: string;
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
  highlightBadge?: string;
  hasAssetPreview?: boolean;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'rage-ribbit',
    title: 'Rage Ribbit (Gimersia 2025)',
    category: 'Game',
    summary:
      '2D rage-platformer yang memadukan mekanik lompatan presisi ala Jump King dengan jebakan tak terduga ala Cat Mario. Dikembangkan bersama tim Groundzero untuk Gimersia GameJam 2025 oleh Ekraf dan masuk Top 40 Gimersia 2025.',
    summaryEn:
      'A 2D rage-platformer blending Jump King-style precision jumps with Cat Mario-style troll traps. Built with team Groundzero for Gimersia GameJam 2025 by Ekraf and selected in Top 40 Gimersia 2025.',
    thumbnail: '/images/rage-ribbit.png',
    tags: ['Unity', 'C#', '2D Platformer', 'Top 40 Gimersia 2025', 'Aseprite'],
    highlightBadge: 'TOP 40 GIMERSIA 2025',
    featured: true,
    links: [
      { label: 'Play on Itch.io', url: 'https://ignatziusdev.itch.io', type: 'play' },
      { label: 'GitHub', url: 'https://github.com/aziz1905', type: 'github' },
    ],
  },
  {
    id: 'pawn-platoon',
    title: 'Pawn Platoon: Toy Soldier Command (2026)',
    category: 'Game',
    summary:
      'Game strategi & puzzle tabletop turn-based di mana pemain memimpin pasukan tentara mainan plastik. Dikembangkan bersama tim untuk Gimersia Inspire 2026 dan terpilih dalam Top 40 Gimersia 2026.',
    summaryEn:
      'A turn-based tabletop strategy & puzzle game where players command plastic toy soldiers. Developed with a team for Gimersia Inspire 2026 and selected among the Top 40 Gimersia 2026.',
    thumbnail: '/images/pawn-platoon.png',
    tags: ['Turn-Based Strategy', 'Puzzle', 'Gimersia Inspire 2026', 'Top 40 Gimersia 2026'],
    highlightBadge: 'TOP 40 GIMERSIA 2026',
    featured: true,
    links: [
      { label: 'Play on Itch.io', url: 'https://ignatziusdev.itch.io', type: 'play' },
      { label: 'GitHub', url: 'https://github.com/aziz1905', type: 'github' },
    ],
  },
  {
    id: 'tandur-gimjam',
    title: 'Tandur (GimJam ITB 2026)',
    category: 'Game',
    summary:
      'Game puzzle tentang seorang mantan tuan tanah serakah yang dikutuk harus menggarap sawah untuk bisa bebas. Dikembangkan bersama tim beranggotakan 6 orang untuk ajang GimJam ITB 2026.',
    summaryEn:
      'A puzzle game about a greedy former landowner cursed to farm rice fields in order to escape. Built in a 6-member collaborative team for GimJam ITB 2026.',
    thumbnail: '/images/tandur.png',
    tags: ['Puzzle', 'Team of 6', 'GimJam ITB 2026', 'Git'],
    highlightBadge: 'GIMJAM ITB 2026',
    featured: true,
    links: [
      { label: 'Play on Itch.io', url: 'https://ignatziusdev.itch.io', type: 'play' },
      { label: 'GitHub', url: 'https://github.com/aziz1905', type: 'github' },
    ],
  },
  {
    id: 'pixel-3d-assets',
    title: '3D Models (.FBX) & Pixel Art Sprites',
    category: '3D & Art',
    summary:
      'Koleksi 9 model 3D low-poly tentara mainan (Pawn Platoon) dalam format FBX buatan Blender serta animasi sprite kodok pixel art (Rage Ribbit) buatan Aseprite. Klik Preview untuk memutar model 3D secara langsung!',
    summaryEn:
      'A collection of 9 low-poly toy soldier 3D FBX models (Pawn Platoon) made in Blender and animated frog pixel art sprites (Rage Ribbit) crafted in Aseprite. Click Preview to inspect the 3D models live!',
    thumbnail: '/3d.pixle/Kodok2R.gif',
    tags: ['Blender 3D', '9 FBX Models', 'Aseprite', 'Pixel Art GIF'],
    highlightBadge: 'INTERACTIVE 3D',
    hasAssetPreview: true,
    links: [
      { label: 'Itch.io Showcase', url: 'https://ignatziusdev.itch.io', type: 'art' },
    ],
  },
];
