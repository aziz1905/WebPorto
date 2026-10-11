export type ProjectCategory = 'all' | 'game' | 'web' | 'art' | 'iot';

export interface ProjectLink {
  label: string;
  url: string;
  type: 'live' | 'github' | 'game-build' | 'artstation';
}

export interface Project {
  id: string;
  title: string;
  summary: string;
  category: Exclude<ProjectCategory, 'all'>;
  thumbnail: string;
  tags: string[];
  links: ProjectLink[];
  featured?: boolean;
}
