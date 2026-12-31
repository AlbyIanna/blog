import rss from '@astrojs/rss';
import { posts } from '../posts';

const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function picture(data, site) {
  const file = data.animation ?? data.image;
  if (!file) return undefined;
  const img = `<img src="${new URL(file.src, site)}" width="${file.width}" height="${file.height}" alt="${escape(data.imageAlt ?? '')}" />`;
  return data.description ? `<p>${img}</p><p>${escape(data.description)}</p>` : `<p>${img}</p>`;
}

export const GET = async ({ site }) =>
  rss({
    title: 'Alberto Iannaccone',
    description: 'Notes on my experiments with CSS, virtual reality and small tools.',
    site,
    items: (await posts()).map(({ id, data }) => ({
      title: data.title,
      description: data.description,
      // the post's picture, above the summary, for the readers that show the item's content
      content: picture(data, site),
      pubDate: data.date,
      categories: data.topics,
      link: `/posts/${id}/`,
    })),
  });
