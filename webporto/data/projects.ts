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
  thumbnail: string; // Tempat mengganti thumbnail karya
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
  highlightBadge?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: 'rage-rabbit',
    title: 'Rage Rabbit: 2D Combat Platformer',
    category: 'Game',
    summary: 'Game platformer aksi penuh energi dengan mekanisme pertempuran cepat, animasi sprite kustom, dan sistem fisika responsif yang dikembangkan menggunakan Unity.',
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=900&q=80', // [GANTI: Screenshot/Key-Art Rage Rabbit Anda]
    tags: ['Unity', 'C#', 'Combat Physics', 'Aseprite Sprite Sheets', 'Level Design'],
    highlightBadge: '★ FEATURED GAME',
    featured: true,
    links: [
      { label: 'Play on Itch.io', url: 'https://itch.io', type: 'play' },
      { label: 'GitHub Repo', url: 'https://github.com', type: 'github' },
    ],
  },
  {
    id: 'equip-rent',
    title: 'EquipRent: Multimedia Equipment Rental',
    category: 'Web',
    summary: 'Aplikasi web manajemen penyewaan alat multimedia terintegrasi dengan invoice otomatis, pelacakan inventaris real-time, dan backend PostgreSQL.',
    thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80', // [GANTI: Screenshot Website EquipRent]
    tags: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL'],
    links: [
      { label: 'Live Demo', url: 'https://vercel.app', type: 'live' },
      { label: 'GitHub', url: 'https://github.com', type: 'github' },
    ],
  },
  {
    id: 'pulse-telemetry',
    title: 'Smart Agro & Environmental Telemetry',
    category: 'IoT / Robotics',
    summary: 'Sistem monitoring sensor mikrokontroler mandiri berbasis ESP32 dan Arduino dengan transmisi protokol nirkabel berdaya rendah serta antarmuka visualisasi data.',
    thumbnail: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80', // [GANTI: Foto Prototipe Hardware IoT Anda]
    tags: ['ESP32', 'Arduino', 'LabVIEW', 'C++', 'MQTT Sensors'],
    highlightBadge: 'HARDWARE & SENSORS',
    featured: true,
    links: [
      { label: 'Hardware Schematic', url: 'https://github.com', type: 'github' },
    ],
  },
  {
    id: 'cyberpunk-assets',
    title: 'Retro-Futuristic Low-Poly 3D & Pixel Assets',
    summary: 'Koleksi model 3D low-poly lingkungan modular dan sprite sheet pixel art frame-by-frame untuk kebutuhan indie game prototyping.',
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=900&q=80', // [GANTI: Render 3D / Asset Artstation]
    tags: ['Blender 3D', 'Aseprite', 'Low-Poly', 'Sprite Animation'],
    links: [
      { label: 'ArtStation Gallery', url: 'https://artstation.com', type: 'art' },
    ],
  },
  {
    id: 'data-dashboard',
    title: 'Industrial Sensor Pipeline & Web Analytics',
    summary: 'Dashboard visualisasi time-series real-time untuk memantau data telemetri sensor industri secara efisien dan interaktif.',
    category: 'Web',
    thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80', // [GANTI: Dashboard Screenshot]
    tags: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets'],
    links: [
      { label: 'Live Preview', url: 'https://vercel.app', type: 'live' },
      { label: 'GitHub', url: 'https://github.com', type: 'github' },
    ],
  },
];
