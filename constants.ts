import { Project, Skill, SocialLink } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Neon Horizon",
    category: "Immersive WebGL",
    description: "Three.jsを使用した没入型レーシング体験。オーディオリアクティブなビジュアライゼーションと、プロシージャルに生成されるトラック機能を実装。",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1600&auto=format&fit=crop",
    link: "#",
    year: "2024"
  },
  {
    id: 2,
    title: "Ethereal",
    category: "E-Commerce",
    description: "ヘッドレスShopifyストアフロント。Next.js 14とSanity CMSを使用し、ミニマリズムな美学と最大限のパフォーマンスを両立。",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1600&auto=format&fit=crop",
    link: "#",
    year: "2023"
  },
  {
    id: 3,
    title: "Apex Finance",
    category: "Fintech App",
    description: "暗号資産分析のためのリアルタイムダッシュボード。Websocket統合によるD3.jsデータビジュアライゼーション。",
    image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?q=80&w=1600&auto=format&fit=crop",
    link: "#",
    year: "2023"
  },
  {
    id: 4,
    title: "Orbit System",
    category: "Design System",
    description: "エンタープライズアプリケーション向けの包括的なコンポーネントライブラリ。完全なアクセシビリティとテーマカスタマイズに対応。",
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?q=80&w=1600&auto=format&fit=crop", // Updated image
    link: "#",
    year: "2022"
  },
  {
    id: 5,
    title: "Cyber Dust",
    category: "Experimental",
    description: "GPUコンピュテーションを使用したパーティクルシミュレーションの実験場。",
    image: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?q=80&w=1600&auto=format&fit=crop",
    link: "#",
    year: "2022"
  },
  {
    id: 6,
    title: "Void Scape",
    category: "Digital Art",
    description: "「虚無」の概念を探求したジェネレーティブアートコレクション。",
    image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1600&auto=format&fit=crop", // Updated image
    link: "#",
    year: "2021"
  },
  {
    id: 7,
    title: "Mono Focus",
    category: "Productivity",
    description: "執筆作業のための、集中力を極限まで高めるミニマルな環境。",
    image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1600&auto=format&fit=crop", // Updated image
    link: "#",
    year: "2021"
  },
  {
    id: 8,
    title: "Lumina UI",
    category: "Open Source",
    description: "光をテーマにしたユーザーインターフェース用Reactコンポーネントライブラリ。",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1600&auto=format&fit=crop",
    link: "#",
    year: "2020"
  }
];

export const SKILLS: Skill[] = [
  { name: "Three.js", level: 95, category: "Development" },
  { name: "React", level: 90, category: "Development" },
  { name: "WebGL", level: 85, category: "Development" },
  { name: "Next.js", level: 90, category: "Development" },
  { name: "GSAP", level: 80, category: "Development" },
  { name: "Blender", level: 60, category: "Design" },
  { name: "Shaders", level: 70, category: "Development" },
  { name: "TypeScript", level: 95, category: "Development" },
  { name: "Node.js", level: 80, category: "Development" },
];

export const SOCIALS: SocialLink[] = [
  { platform: "GitHub", url: "https://github.com", icon: "Github" },
  { platform: "LinkedIn", url: "https://linkedin.com", icon: "Linkedin" },
  { platform: "Twitter", url: "https://twitter.com", icon: "Twitter" },
];