/**
 * "Road to Doomsday" — a published website.
 * Every string below is copied from https://violet-oval-24024222.figma.site (its page title,
 * meta description and on-page text). Images in /public/images/road-to-doomsday were captured
 * from that site.
 */
export interface WebsiteProject {
  id: string;
  kind: string;
  title: string;
  tagline: string;
  description: string;
  note: string;
  /** Role line shown in the credits row. */
  credit: string;
  sections: { title: string; meta: string; description: string }[];
  url: string;
  media: { cover: string; preview: string };
}

export const roadToDoomsday: WebsiteProject = {
  id: 'road-to-doomsday',
  // Neutral type label: the site itself does not name a category.
  kind: 'Website',
  title: 'Road to Doomsday',
  tagline: 'A Visual Catch-Up Guide',
  description:
    'A visual catch-up guide for Marvel fans who stopped at Endgame, explaining the road to Avengers: Doomsday with concise story paths, topic explainers, and watch recommendations.',
  note: 'Unofficial fan guide, not affiliated with Marvel or Disney.',
  credit: 'Designed and built by Brandon Lu in Figma',
  sections: [
    {
      title: 'THE PATH',
      meta: '10 visual scenes',
      description: 'From the Endgame dust to Doctor Doom, one scene at a time.',
    },
    {
      title: 'STUCK ON A TOPIC?',
      meta: '9 quick explainers',
      description: 'Variants, incursions, the TVA. Get the picture in a minute.',
    },
    {
      title: 'WHAT TO WATCH',
      meta: '17 title recaps',
      description: 'What to rewatch, skim, or skip, with a 10-second recap for every title.',
    },
  ],
  url: 'https://violet-oval-24024222.figma.site',
  media: {
    cover: '/images/road-to-doomsday/cover.jpg',
    preview: '/images/road-to-doomsday/preview-desktop.jpg',
  },
};
