import rss from '@astrojs/rss';
import { posts } from '../posts';

export const GET = async ({ site }) =>
  rss({
    title: 'Alberto Iannaccone',
    description: 'Notes on my experiments with CSS, virtual reality and small tools.',
    site,
    items: (await posts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      pubDate: data.date,
      link: `/posts/${id}/`,
    })),
  });
