import type { WebsiteProject } from './roadToDoomsday';

/**
 * DocChat — a published AI chatbot that answers questions from uploaded files.
 * Images in /public/images/docchat were captured from the live site with sample content.
 */
export const docChat: WebsiteProject = {
  id: 'docchat',
  kind: 'Website',
  title: 'DocChat',
  tagline: 'Chat with your documents',
  description:
    'An AI chatbot that answers questions about your own files. Upload documents and images, and it finds the most relevant passages and replies with citations back to the source.',
  note: 'Requires a free account. Usage is limited each day to keep the demo available.',
  credit: 'Built by Brandon Lu',
  sections: [
    {
      title: 'UPLOAD YOUR FILES',
      meta: 'Documents and images',
      description: 'Add PDFs, Word files, notes or pictures, then choose which ones to search.',
    },
    {
      title: 'ASK A QUESTION',
      meta: 'Live streaming',
      description: 'Watch answers appear as they are written, and follow up with more questions.',
    },
    {
      title: 'CHECK THE SOURCES',
      meta: 'Cited answers',
      description: 'Open a citation to see the exact passage an answer came from.',
    },
  ],
  url: 'https://aichatty-pearl.vercel.app/',
  media: {
    cover: '/images/docchat/cover.jpg',
    preview: '/images/docchat/preview-desktop.jpg',
  },
};
