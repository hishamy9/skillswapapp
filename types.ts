export enum SkillCategory {
  DESIGN = 'Design',
  DEVELOPMENT = 'Development',
  MARKETING = 'Marketing',
  WRITING = 'Writing',
  BUSINESS = 'Business',
  LIFESTYLE = 'Lifestyle',
  LEGAL = 'Legal',
  AUDIO_VIDEO = 'Audio/Video'
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: 'Beginner' | 'Intermediate' | 'Expert';
}

export interface UserProfile {
  id: string;
  name: string;
  avatar: string; // URL
  title: string;
  bio: string;
  location: string;
  skillsOffered: Skill[];
  skillsWanted: string[]; // Simple strings for flexible matching
  rating: number;
  reviews: number;
}

export interface TradeMatch {
  partnerId: string;
  score: number; // 0-100
  reasoning: string;
  pitch: string; // AI generated icebreaker
  matchedSkills: {
    offering: string; // What they want that you have
    receiving: string; // What you want that they have
  };
}

export interface MarketStat {
  name: string;
  demand: number;
  supply: number;
}