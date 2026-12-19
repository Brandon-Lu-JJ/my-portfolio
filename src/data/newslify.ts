import type { WebsiteProject } from './roadToDoomsday';

/**
 * Newslify — a published daily news paper.
 * Copy describes the live site at https://newslify-bl.apps.grok.bot.
 * Images in /public/images/newslify were captured from that site.
 */
export const newslify: WebsiteProject = {
  id: 'newslify',
  kind: 'Website',
  title: 'Newslify',
  tagline: 'A daily paper in plain English',
  description:
    'A midnight Malaysia-time edition of short English briefings from Malaysian and international outlets. Each story names the source, links the original report, and includes a photo from it.',
  note: 'Briefings are rewritten in plain English. The original report stays one click away.',
  credit: 'Designed and built by Brandon Lu',
  sections: [
    {
      title: 'TODAY\'S PAPER',
      meta: 'Local and International',
      description: 'Stocks, politics, climate and entertainment, kept short for the day.',
    },
    {
      title: 'ASK THE CAT',
      meta: 'Highlight a word',
      description: 'The cat explains a word, phrase or sentence in plain English.',
    },
    {
      title: 'WORD VAULT',
      meta: 'Saved in this browser',
      description: 'Keep a word and its definition, then review them as flashcards.',
    },
  ],
  url: 'https://newslify-bl.apps.grok.bot',
  media: {
    cover: '/images/newslify/cover.jpg',
    preview: '/images/newslify/preview-desktop.jpg',
  },
};
