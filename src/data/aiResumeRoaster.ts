import type { WebsiteProject } from './roadToDoomsday';

/**
 * AI Resume Roaster — a published AI resume critic.
 * Images in /public/images/ai-resume-roaster were captured from the live site.
 */
export const aiResumeRoaster: WebsiteProject = {
  id: 'ai-resume-roaster',
  kind: 'Website',
  title: 'AI Resume Roaster',
  tagline: 'Brutally honest. Weirdly helpful.',
  description:
    'An AI critic that roasts your resume and gives real-time, useful feedback to help you improve it. Available for a limited time, while the AI tokens last.',
  note: 'Limited availability: this demo runs on a limited supply of AI tokens and will stop being available once they run out.',
  credit: 'Built by Brandon Lu',
  sections: [
    {
      title: 'ADD YOUR RESUME',
      meta: 'PDF or text',
      description: 'Upload a PDF of up to 4 MB, or paste your resume text directly.',
    },
    {
      title: 'THE ROAST',
      meta: 'AI critique',
      description: 'Get a sharp critique of your resume along with a resume score.',
    },
    {
      title: 'WAYS TO IMPROVE',
      meta: 'Three suggestions',
      description: 'See three practical fixes you can apply to your resume.',
    },
  ],
  url: 'https://ai-resume-roaster-eosin.vercel.app/',
  media: {
    cover: '/images/ai-resume-roaster/cover.jpg',
    preview: '/images/ai-resume-roaster/preview-desktop.jpg',
  },
};
