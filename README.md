# blog

**Status:** exploring <!-- exploring | working | abandoned | promoted -->
**Started:** 2026-12-30

## What is this?

Alberto's blog, in English, about the experiments: a static site made with
[Astro](https://astro.build/). It has a first page with the posts, a page for
each post, an about page and an RSS feed. It is online at
https://blog.albyianna.dev (Netlify).

## Question / hypothesis

What is the smallest site worth publishing a first post on?

## How to run

Node 22.23.4 or later.

```bash
npm install
npm run dev                  # drafts included
npm run build                # what would go online: drafts left out
DRAFTS=1 npm run onepage     # dist/onepage.html, the whole site in one file, to show a preview
```

A post is an `.mdx` file in `src/content/posts/`. With `draft: true` it stays
out of the build. `<Lines n={3} />` stands where text is still to be written.

## Local state

- The domain, `albyianna.dev`, is on Porkbun; the blog lives at `blog.albyianna.dev`. `site` in `astro.config.mjs` holds it,
  for the feed and the canonical links.

## Bricks

- Took: _none: the catalog has nothing for static sites_
- Gave back: _none yet_

## Findings

- The styles that use `@function` are `is:inline`, so no build step touches them.
- 2026-12-30, Chrome 159 on Linux: `--plus-one(--plus-one(1))` has no value. With
  a second parameter, or with a copy of the function under another name for the
  outer call, the result is 3.
