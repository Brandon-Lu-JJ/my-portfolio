import { FolderOpen, House, Mail, Sparkles, UserRound } from 'lucide-react';
import type { NavItem } from '../types';

export const primaryNav: NavItem[] = [
  { id: 'home', label: 'Home', icon: House },
  { id: 'about', label: 'About Me', icon: UserRound },
  { id: 'projects', label: 'Projects', icon: FolderOpen },
  { id: 'skills', label: 'Skills', icon: Sparkles },
  { id: 'contact', label: 'Contact', icon: Mail },
];

/** Every section in page order, used for scroll-spy. */
export const sectionIds = [
  'home',
  'about',
  'projects',
  'experience',
  'education',
  'skills',
  'achievements',
  'top-songs',
  'photo-dump',
  'contact',
];
