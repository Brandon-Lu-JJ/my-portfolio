import type { LucideIcon } from 'lucide-react';

/** Two colours used to render a generated gradient cover when no image is supplied. */
export type Palette = [string, string];

export type SocialPlatform = 'github' | 'linkedin' | 'x' | 'instagram';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  url: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Profile {
  name: string;
  initials: string;
  role: string;
  location: string;
  email: string;
  avatar: string;
  heroColor: string;
  status: string;
  shortBio: string;
  bio: string[];
  stats: Stat[];
  currently: { label: string; value: string }[];
  socials: SocialLink[];
}

export interface Project {
  id: string;
  title: string;
  coverLabel: string;
  summary: string;
  description: string;
  role: string;
  year: number;
  category: string;
  tech: string[];
  github?: string;
  demo?: string;
  image?: string;
  palette: Palette;
  featured: boolean;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  type: string;
  location: string;
  period: string;
  description: string;
  palette: Palette;
}

export interface Education {
  id: string;
  qualification: string;
  institution: string;
  period: string;
  details: string[];
  palette: Palette;
}

export interface SkillCategory {
  id: string;
  name: string;
  color: string;
  icon: LucideIcon;
  skills: string[];
}

export interface Achievement {
  id: string;
  title: string;
  issuer: string;
  year: string;
  description: string;
  palette: Palette;
}

export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  duration: string;
  palette: Palette;
}

export interface Photo {
  id: string;
  caption: string;
  image?: string;
  shape: 'square' | 'tall' | 'wide';
  palette: Palette;
}

export interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
}
