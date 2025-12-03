export interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  year: string;
}

export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Design' | 'Development' | 'Tools';
}

export interface SocialLink {
  platform: string;
  url: string;
  icon: string;
}
