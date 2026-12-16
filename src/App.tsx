import { Briefcase, Camera, FolderOpen, GraduationCap, Music, Sparkles, Trophy } from 'lucide-react';
import { Footer } from './components/layout/Footer';
import { MobileNav } from './components/layout/MobileNav';
import { Sidebar } from './components/layout/Sidebar';
import type { LibraryItem } from './components/layout/Sidebar';
import { TopBar } from './components/layout/TopBar';
import { About } from './components/sections/About';
import { Achievements } from './components/sections/Achievements';
import { Contact } from './components/sections/Contact';
import { EducationSection } from './components/sections/EducationSection';
import { ExperienceSection } from './components/sections/ExperienceSection';
import { Hero } from './components/sections/Hero';
import { PhotoDump } from './components/sections/PhotoDump';
import { Projects } from './components/sections/Projects';
import type { QuickLink } from './components/sections/QuickLinks';
import { QuickLinks } from './components/sections/QuickLinks';
import { Skills } from './components/sections/Skills';
import { TopSongs } from './components/sections/TopSongs';
import { sectionIds } from './data/navigation';
import { achievements } from './data/achievements';
import {
  education,
  experience,
  photos,
  profile,
  projects,
  skillCategories,
  topSongs,
} from './data/portfolio';
import { useActiveSection } from './hooks/useActiveSection';
import { useInView } from './hooks/useInView';
import styles from './App.module.css';

const plural = (count: number, singular: string, pluralForm = `${singular}s`) =>
  `${count} ${count === 1 ? singular : pluralForm}`;

const libraryItems: LibraryItem[] = [
  {
    id: 'experience',
    title: 'Work Experience',
    meta: `Playlist · ${plural(experience.length, 'role')}`,
    palette: ['#4568dc', '#b06ab3'],
    icon: <Briefcase />,
  },
  {
    id: 'education',
    title: 'Education',
    meta: `Playlist · ${plural(education.length, 'entry', 'entries')}`,
    palette: ['#1e3c72', '#2a5298'],
    icon: <GraduationCap />,
  },
  {
    id: 'achievements',
    title: 'Achievements',
    meta: `Playlist · ${plural(achievements.length, 'award')}`,
    palette: ['#f7971e', '#ffd200'],
    icon: <Trophy />,
  },
  {
    id: 'top-songs',
    title: 'My Top Songs',
    meta: `Playlist · ${plural(topSongs.length, 'song')}`,
    palette: ['#fc466b', '#3f5efb'],
    icon: <Music />,
  },
  {
    id: 'photo-dump',
    title: 'Photo Dump',
    meta: `Album · ${plural(photos.length, 'photo')}`,
    palette: ['#355c7d', '#6c5b7b'],
    icon: <Camera />,
  },
];

const quickLinks: QuickLink[] = [
  { id: 'about', title: 'My Life', palette: ['#2f6f55', '#0f2a20'], image: profile.avatar },
  { id: 'projects', title: 'My Projects', palette: ['#7b2ff7', '#f107a3'], icon: <FolderOpen /> },
  { id: 'experience', title: 'Experience', palette: ['#4568dc', '#b06ab3'], icon: <Briefcase /> },
  { id: 'skills', title: 'Skills', palette: ['#d84a1b', '#f5a623'], icon: <Sparkles /> },
  { id: 'top-songs', title: 'My Top Songs', palette: ['#fc466b', '#3f5efb'], icon: <Music /> },
  { id: 'photo-dump', title: 'Photo Dump', palette: ['#355c7d', '#6c5b7b'], icon: <Camera /> },
];

export default function App() {
  const activeSection = useActiveSection(sectionIds);
  const heroInView = useInView('hero-title');

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>

      <div className={styles.app}>
        <Sidebar
          name={profile.name}
          initials={profile.initials}
          activeSection={activeSection}
          libraryItems={libraryItems}
        />

        <div className={styles.mainPanel}>
          <TopBar
            name={profile.name}
            avatar={profile.avatar}
            color={profile.heroColor}
            condensed={!heroInView}
          />
          <main id="main" className={styles.content} tabIndex={-1}>
            <Hero profile={profile} />
            <QuickLinks links={quickLinks} />
            <About profile={profile} />
            <Projects
              projects={projects}
              githubUrl={profile.socials.find((social) => social.platform === 'github')?.url}
            />
            <ExperienceSection experience={experience} />
            <EducationSection education={education} />
            <Skills categories={skillCategories} />
            <Achievements achievements={achievements} />
            <TopSongs songs={topSongs} />
            <PhotoDump photos={photos} />
            <Contact profile={profile} />
          </main>
          <div className={styles.content}>
            <Footer name={profile.name} email={profile.email} socials={profile.socials} />
          </div>
        </div>
      </div>

      <MobileNav activeSection={activeSection} />
    </>
  );
}
