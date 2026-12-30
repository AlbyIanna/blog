// Puts the built site into one HTML file, dist/onepage.html, with hash links between its pages.
// It is for showing a preview where only a single file can be opened. The real site is dist/.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const dist = new URL('../dist/', import.meta.url).pathname;
const read = (path) => readFileSync(join(dist, path), 'utf8');
const pages = { home: 'index.html', about: 'about/index.html' };
for (const id of readdirSync(join(dist, 'posts'))) pages[`post-${id}`] = `posts/${id}/index.html`;

const link = (html) =>
  html
    .replace(/href="\/posts\/([^"/]+)\/"/g, 'href="#post-$1"')
    .replace(/href="\/about\/"/g, 'href="#about"')
    .replace(/href="\/"/g, 'href="#home"')
    .replace(/<a href="\/rss\.xml">(.*?)<\/a>/g, '<a href="https://blog.albyianna.dev/rss.xml" target="_blank" rel="noopener">$1</a>')
    // the form sends only on the real site
    .replace('<button type="submit">Send</button>', '<button type="submit" disabled title="Only on the real site">Send</button> <small>The form sends only on the real site.</small>');
const mains = Object.entries(pages).map(([id, file]) => {
  const main = read(file).match(/<main>([\s\S]*)<\/main>/)[1];
  return `<main data-page="${id}"${id === 'home' ? '' : ' hidden'}>${main}</main>`;
});
const styles = [...new Set(Object.values(pages).flatMap((file) => read(file).split('<body>')[0].match(/<style[\s\S]*?<\/style>/g) ?? []))]
  .join('\n')
  .replace(/url\((\/_astro\/[^)]+\.woff2)\)/g, (_, path) => `url(data:font/woff2;base64,${readFileSync(join(dist, path)).toString('base64')})`);
const [, nav] = read('index.html').match(/(<nav[\s\S]*?<\/nav>)/);
const [, foot] = read('index.html').match(/(<footer[\s\S]*?<\/footer>)/);

writeFileSync(
  join(dist, 'onepage.html'),
  link(`<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width">
<title>Blog preview</title>
<meta name="claude:search" content="Preview of a personal blog about CSS, virtual reality and small tools: a first page with a picture of the author falling through space with a VR headset on, an about page and a first post on building an npm package to test CSS functions, with a button that grows and live bars that show a Chrome bug.">
${styles}</head><body>${nav}${mains.join('\n')}${foot}
<script>{
  const show = () => {
    const pages = [...document.querySelectorAll('[data-page]')];
    const open = pages.find((p) => p.dataset.page === location.hash.slice(1)) ?? pages[0];
    for (const p of pages) p.hidden = p !== open;
    // the About page has no footer on the site
    document.querySelector('footer').hidden = open.dataset.page === 'about';
    scrollTo(0, 0);
  };
  addEventListener('hashchange', show);
  show();
}</script></body></html>`),
);
console.log(join(dist, 'onepage.html'));
