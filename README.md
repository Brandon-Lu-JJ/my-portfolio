# Personal Portfolio

A dark, music-streaming-inspired personal portfolio built with React, TypeScript and Vite.

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # type-check + production build into dist/
npm run preview   # serve the production build locally
```

## Making it yours

All content lives in **`src/data/portfolio.ts`** — profile, bio, projects, experience,
education, skills, achievements, top songs and photos. Components read from this file, so
you rarely need to touch anything else.

- **Images:** put files in `public/images/` and reference them as `/images/name.jpg`.
  Replace `public/images/avatar.svg` with your photo (or change `profile.avatar`).
  Projects and photos without an `image` get a generated gradient cover from their `palette`.
- **Navigation:** sidebar / mobile nav items are defined in `src/data/navigation.ts`.
- **Theme:** colours, spacing and radii are CSS variables at the top of
  `src/styles/global.css`.
- **Contact form:** opens the visitor's email client pre-filled (works on any static host).
  To collect messages directly, point `handleSubmit` in `src/components/sections/Contact.tsx`
  at a form service such as Formspree or Netlify Forms.

## Project structure

```
src/
  data/            content + navigation config
  components/
    layout/        Sidebar, MobileNav, TopBar, Section, Footer
    sections/      Hero, QuickLinks, About, Projects, Experience, Education,
                   Skills, Achievements, TopSongs, PhotoDump, Contact
    projects/      ProjectCard, ProjectDialog
    ui/            Artwork, Button, Chip, PlayButton, TagList, TrackList
    icons/         SocialIcon (inline brand SVGs)
  hooks/           useActiveSection (scroll-spy), useInView
  styles/          global tokens and resets
```

## Deployment

The build output in `dist/` is a static site and can be hosted anywhere:

- **Vercel / Netlify:** import the repo — framework preset "Vite", build command
  `npm run build`, output directory `dist`.
- **GitHub Pages:** set `base: '/<repo-name>/'` in `vite.config.ts`, build, and publish `dist/`.

## Notes

The visual style is inspired by music streaming apps; no third-party logos, brand marks or
copyrighted assets are used.
