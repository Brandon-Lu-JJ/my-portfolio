/**
 * All site content lives here. Replace the placeholder values with your own
 * details — components read from this file and need no changes.
 *
 * Images: drop files into /public/images and reference them as
 * "/images/your-file.jpg". Anything without an `image` falls back to a
 * generated gradient cover built from its `palette`.
 */
import { Code2, Layers, Palette as PaletteIcon, Server, Wrench } from 'lucide-react';
import type {
  Achievement,
  Education,
  Experience,
  Photo,
  Profile,
  Project,
  SkillCategory,
  Song,
} from '../types';

export const profile: Profile = {
  name: 'Brandon Lu',
  initials: 'BL',
  role: 'Aspiring Cybersecurity Specialist',
  location: 'Kuala Lumpur, Malaysia',
  email: 'brandonlujunjie@gmail.com',
  avatar: '/images/brandon.jpg',
  heroColor: '#1f5a43',
  status: 'Open to internships',
  shortBio:
    "I'm a curious and passionate student who likes to learn new things and build things.",
  bio: [
    "I'm a A-Level student currently studying at Sunway College. I'm interested in cybersecurity and I'm currently learning about the basics of cybersecurity.",
    "Outside of code you'll find me 24/7 in the gym, getting beaten up while learning Mixed Martial Arts and playing more volleyball than is probably healthy. I'm currently looking for opportunities where I can learn from great engineers and ship things people use.",
  ],
  stats: [
    { value: '0', label: 'Internship' },
    { value: '1', label: 'Hackathons' },
    { value: '2', label: 'Part-Time Jobs' },
  ],
  currently: [
    { label: 'Building', value: 'My personal portfolio website' },
    { label: 'Learning', value: 'Cybersecurity and Networking' },
    { label: 'On repeat', value: 'Sudden Shower by Eclipse' },
  ],
  socials: [
    { platform: 'github', label: 'GitHub', url: 'https://github.com/Brandon-Lu-JJ' },
    { platform: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/brandon-lu-465832256?utm_source=share_via&utm_content=profile&utm_medium=member_ios' },
    { platform: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/brandon_delulu?jplx=cGM5cTdkdTJuaDE0&utm_source=qr'},
  ],
};

/**
 * While this list is empty the Projects section shows an "under maintenance"
 * panel. Add an entry like the one below and the project cards appear:
 *
 * {
 *   id: 'my-project',
 *   title: 'My Project',
 *   coverLabel: 'My Project',
 *   summary: 'One-line description shown on the card.',
 *   description: 'Longer description shown when the card is opened.',
 *   role: 'Solo project',
 *   year: 2026,
 *   category: 'Web',
 *   tech: ['React', 'TypeScript'],
 *   github: 'https://github.com/Brandon-Lu-JJ/my-project',
 *   demo: 'https://example.com',
 *   palette: ['#7b2ff7', '#f107a3'],
 *   featured: true,
 * },
 */
export const projects: Project[] = [];

export const experience: Experience[] = [
  {
    id: 'exp-1',
    role: 'Salesman',
    company: 'Matchy & Co',
    type: 'Part-time',
    location: 'Kuala Lumpur, Malaysia',
    period: 'November 2026 – Present',
    description:
      'Engage in conversations with customers to understand their needs and preferences. Capable of introducing new customers to the local brand and benefits of using plant-based products.',
    palette: ['#4568dc', '#b06ab3'],
  },
  {
    id: 'exp-2',
    role: 'Service Crew',
    company: 'Aftermeal Dessert',
    type: 'Part-time',
    location: 'Kuala Lumpur, Malaysia',
    period: 'October 2026 – Present',
    description:
      'Ensure customers receive their bingsu within a short timeframe. Assisted in the preparation of drinks such as "Iron Lady Milk Tea". Experienced in handling POS system and payments through cash, e-wallets or cards.',
    palette: ['#11998e', '#38ef7d'],
  },
  {
    id: 'exp-3',
    role: 'Service Crew',
    company: 'Kantin At The Granary',
    type: 'Part-time',
    location: 'Kuching, Sarawak',
    period: 'February 2026 – June 2026',
    description:
      'Introduced foreign customers to exotic cuisines and beverages such as Rainforest Fried Rice, Superdry Laksa and Kantin Kaffeine. Occasionally assisted in organizing events hosting up to 80 pax.',
    palette: ['#ee9ca7', '#b24592'],
  },
];

export const education: Education[] = [
  {
    id: 'edu-1',
    qualification: 'A-Levels',
    institution: 'Sunway College',
    period: '2026 – 2027 (expected)',
    details: [
      'Subjects: Physics, Mathematics, Chemistry, Biology',
    ],
    palette: ['#1e3c72', '#2a5298'],
  },
  {
    id: 'edu-2',
    qualification: 'Sijil Pelajaran Malaysia(SPM)',
    institution: 'St.Joseph\'s Private Secondary School',
    period: '2021 – 2025',
    details: ['Scout Uniform Body President', 'Graduated with 10A+'],
    palette: ['#614385', '#516395'],
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    name: 'Programming Languages',
    color: '#d84a1b',
    icon: Code2,
    skills: ['Python', 'GDScript'],
  },
  {
    id: 'frontend',
    name: 'Languages',
    color: '#2d46b9',
    icon: Layers,
    skills: ['English', 'Mandarin', 'Malay'],
  },
  {
    id: 'backend',
    name: 'Gym PRs',
    color: '#7d2ae8',
    icon: Server,
    skills: ['80kg Bench Press', '125kg Deadlift', '90kg Squat'],
  },
  {
    id: 'tools',
    name: 'Fastest Run Time',
    color: '#1e7b5f',
    icon: Wrench,
    skills: ['0:26.53 5km', '1:01.00 10km', '2:22.00 21km'],
  },
  {
    id: 'design',
    name: 'Games',
    color: '#c2185b',
    icon: PaletteIcon,
    skills: ['Mobile Legends: Bang Bang', 'Clash Royale', 'Brawl Stars', 'Roblox'],
  },
];

export const achievements: Achievement[] = [
  {
    id: 'ach-1',
    title: '1st Place — 29th National SPM Bible Knowledge Quiz',
    issuer: 'Federation of Christian Schools Malaysia',
    year: '2025',
    description: 'Won 1st place in the National SPM Bible Knowledge Quiz.',
    palette: ['#f7971e', '#ffd200'],
  },
  {
    id: 'ach-2',
    title: '5th UMPSA X HUAWEI GAMECENTER',
    issuer: 'UMPSA Hackathon',
    year: '2026',
    description: 'Participated in the 5th UMPSA X HUAWEI GAMECENTER Hackathon.',
    palette: ['#00b4db', '#0083b0'],
  },
  {
    id: 'ach-3',
    title: 'How to Vibe Code like a UI/UX Designer',
    issuer: 'Sunway Tech Club',
    year: '2026',
    description: 'Learned about the basics of UI/UX design and how to vibe code like a UI/UX designer.',
    palette: ['#ff512f', '#dd2476'],
  },
  {
    id: 'ach-4',
    title: '12th IMU Science Discovery Challenge 2026',
    issuer: 'IMU University',
    year: '2026',
    description: 'Participated in National Level, Pre-University Level.',
    palette: ['#56ab2f', '#a8e063'],
  },
];

export const topSongs: Song[] = [
  { id: 's1', title: 'Bad', artist: 'Ateez', album: 'Golden Hour: Part.5', duration: '2:35', palette: ['#fc466b', '#3f5efb'] },
  { id: 's2', title: 'Sudden Shower', artist: 'Eclipse', album: 'Lovely Runner, Pt.1', duration: '3:53', palette: ['#00c9ff', '#92fe9d'] },
  { id: 's3', title: 'Lose My Mind', artist: 'Don Toliver, Doja Cat, F1 The Album', album: 'F1 The Album', duration: '3:29', palette: ['#f12711', '#f5af19'] },
  { id: 's4', title: 'Limbo', artist: 'Keshi', album: 'Gabriel', duration: '3:32', palette: ['#8e2de2', '#4a00e0'] },
  { id: 's5', title: '等你下课', artist: 'Jay Chou, Gary Yang', album: 'Single', duration: '4.30', palette: ['#1d976c', '#93f9b9'] },
];

export const photos: Photo[] = [
  {
    id: 'p1',
    caption: 'College Life',
    shape: 'tall',
    image: '/images/college-life.jpg',
    palette: ['#355c7d', '#6c5b7b'],
  },
  {
    id: 'p2',
    caption: 'Nights of Fright',
    shape: 'square',
    image: '/images/nights-of-fright.jpg',
    palette: ['#c06c84', '#f67280'],
  },
  {
    id: 'p3',
    caption: 'Food',
    shape: 'square',
    image: '/images/food.jpg',
    palette: ['#8e9eab', '#4b6cb7'],
  },
  {
    id: 'p4',
    caption: 'Gym',
    shape: 'square',
    image: '/images/gym.jpg',
    palette: ['#da22ff', '#9733ee'],
  },
  {
    id: 'p5',
    caption: 'Travel',
    shape: 'wide',
    image: '/images/travel.jpg',
    palette: ['#0f2027', '#2c5364'],
  },
  {
    id: 'p6',
    caption: 'Korea',
    shape: 'tall',
    image: '/images/korea.jpg',
    palette: ['#f2994a', '#f2c94c'],
  },
];
