import { UserProfile, SkillCategory } from './types';

export const MOCK_USER: UserProfile = {
  id: 'u1',
  name: 'Alex Rivera',
  avatar: 'https://picsum.photos/200/200',
  title: 'Freelance React Developer',
  bio: 'Building web apps for 5 years. I love clean code but I am terrible at logo design.',
  location: 'Remote / NYC',
  rating: 4.9,
  reviews: 12,
  skillsOffered: [
    { id: 's1', name: 'React Development', category: SkillCategory.DEVELOPMENT, level: 'Expert' },
    { id: 's2', name: 'TypeScript', category: SkillCategory.DEVELOPMENT, level: 'Expert' },
    { id: 's3', name: 'Node.js', category: SkillCategory.DEVELOPMENT, level: 'Intermediate' }
  ],
  skillsWanted: ['Logo Design', 'SEO Optimization', 'Copywriting for Landing Page']
};

export const COMMUNITY_USERS: UserProfile[] = [
  {
    id: 'u2',
    name: 'Sarah Chen',
    avatar: 'https://picsum.photos/201/201',
    title: 'Brand Designer',
    bio: 'Helping startups look professional. I need someone to fix my portfolio website bugs.',
    location: 'San Francisco, CA',
    rating: 5.0,
    reviews: 24,
    skillsOffered: [
      { id: 's4', name: 'Logo Design', category: SkillCategory.DESIGN, level: 'Expert' },
      { id: 's5', name: 'Brand Identity', category: SkillCategory.DESIGN, level: 'Expert' },
      { id: 's6', name: 'Figma', category: SkillCategory.DESIGN, level: 'Expert' }
    ],
    skillsWanted: ['React Development', 'Website Performance Tuning']
  },
  {
    id: 'u3',
    name: 'Mike Johnson',
    avatar: 'https://picsum.photos/202/202',
    title: 'Content Strategist',
    bio: 'I write words that sell. Looking for a video editor for my YouTube channel.',
    location: 'Austin, TX',
    rating: 4.7,
    reviews: 8,
    skillsOffered: [
      { id: 's7', name: 'Copywriting', category: SkillCategory.WRITING, level: 'Expert' },
      { id: 's8', name: 'SEO', category: SkillCategory.MARKETING, level: 'Intermediate' }
    ],
    skillsWanted: ['Video Editing', 'Motion Graphics']
  },
  {
    id: 'u4',
    name: 'Emily Davis',
    avatar: 'https://picsum.photos/203/203',
    title: 'Digital Marketer',
    bio: 'Growth hacker. I can rank your site. Need a mobile app prototype.',
    location: 'London, UK',
    rating: 4.8,
    reviews: 31,
    skillsOffered: [
      { id: 's9', name: 'SEO Optimization', category: SkillCategory.MARKETING, level: 'Expert' },
      { id: 's10', name: 'Google Ads', category: SkillCategory.MARKETING, level: 'Expert' }
    ],
    skillsWanted: ['React Native', 'UI Design']
  },
  {
    id: 'u5',
    name: 'David Kim',
    avatar: 'https://picsum.photos/204/204',
    title: 'Legal Consultant',
    bio: 'Specializing in IP and contracts for creatives. Need a personal trainer plan.',
    location: 'Remote',
    rating: 5.0,
    reviews: 5,
    skillsOffered: [
      { id: 's11', name: 'Contract Review', category: SkillCategory.LEGAL, level: 'Expert' }
    ],
    skillsWanted: ['Personal Training', 'Nutrition Planning']
  },
  {
    id: 'u6',
    name: 'Jessica Lee',
    avatar: 'https://picsum.photos/205/205',
    title: 'Video Editor',
    bio: 'Cinematic editing style. Looking for someone to do my taxes/accounting.',
    location: 'Los Angeles, CA',
    rating: 4.6,
    reviews: 15,
    skillsOffered: [
      { id: 's12', name: 'Video Editing', category: SkillCategory.AUDIO_VIDEO, level: 'Expert' },
      { id: 's13', name: 'Color Grading', category: SkillCategory.AUDIO_VIDEO, level: 'Intermediate' }
    ],
    skillsWanted: ['Accounting', 'Tax Preparation']
  }
];

export const MOCK_MARKET_STATS = [
  { name: 'Dev', demand: 85, supply: 60 },
  { name: 'Design', demand: 75, supply: 80 },
  { name: 'Marketing', demand: 60, supply: 90 },
  { name: 'Writing', demand: 45, supply: 50 },
  { name: 'Legal', demand: 30, supply: 10 },
  { name: 'Video', demand: 55, supply: 40 },
];
