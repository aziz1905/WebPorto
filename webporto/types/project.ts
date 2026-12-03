export type ProjectCategory = 'all' | 'Game' | 'Web' | 'IoT / Robotics' | '3D & Art';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'play' | 'github' | 'live' | 'art' | 'game-build' | 'artstation';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Game' | 'Web' | 'IoT / Robotics' | '3D & Art';
  summary: string;
  thumbnail: string;
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
  highlightBadge?: string;
}

// Alias untuk kompatibilitas ke belakang
export type Project = ProjectItem;
