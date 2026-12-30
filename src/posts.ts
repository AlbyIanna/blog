import { getCollection } from 'astro:content';

// Drafts show up in `npm run dev` and with DRAFTS=1, never in a normal build.
const drafts = import.meta.env.DEV || process.env.DRAFTS === '1';

export const posts = async () =>
  (await getCollection('posts', ({ data }) => drafts || !data.draft)).sort((a, b) => +b.data.date - +a.data.date);

export const day = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
