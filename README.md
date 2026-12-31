# blog

The source of my blog: https://blog.albyianna.dev

I write there about the things I build and what I learn on the way.

It is a static site made with [Astro](https://astro.build/): a first page
with the list of posts, a page for each post, an about page with a contact
form, and an [RSS feed](https://blog.albyianna.dev/rss.xml).

## Run it

Node 22.23.4 or later.

```bash
npm install
npm run dev      # local server, drafts included
npm run build    # the site as it goes online, in dist/
npm run preview  # serve dist/ locally
```

## Write a post

A post is an `.mdx` file in `src/content/posts/`:

```mdx
---
title: The title of the post
date: 2026-12-30
image: ./images/my-post.png
animation: ./images/my-post.gif
imageAlt: What the picture shows
draft: true
---

The text, in Markdown. Astro components can be imported and used here.
```

`image` is the preview picture, 1200 × 630, in `src/content/posts/images/`.
It shows in the list of posts, under the title of the post and where the link
is shared. `animation` is the same picture as a GIF, 1440 × 605: on the site it
takes the place of the still one. Both can be left out.

With `draft: true` the post shows up in `npm run dev` and stays out of the
build. Remove the line, or set it to `false`, to publish it.

## Publish

Netlify builds the `main` branch and puts it online, so a push to `main` is
a release. A pull request gets its own preview address.

The contact form on the about page uses Netlify Forms.
