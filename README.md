# ltree

The links page of Darko Bozhinovski: https://ltree.darko.io

It is one static page, made with [Astro](https://astro.build). It has no client JavaScript, no analytics, and no requests to other sites.

## Change the links

1. Open `src/data/links.ts`.
2. Add, move, or remove a line. The order in the file is the order on the page.
3. Push to `master`. Cloudflare Pages builds the site and puts it live.

The first main link gets the large amber button.
A social link also needs an SVG icon with the same name in `src/assets/icons`.

## Run it

Use the Node version in `.nvmrc`.

```sh
npm ci
npm run dev
```

| Command | Result |
|---|---|
| `npm run build` | Writes the site to `dist` |
| `npm run preview` | Shows the built site |
| `npm run check` | Checks the types |

The redirects are in `public/_redirects`.

## The 2023 version

The [`tinacms-2023`](https://github.com/DBozhinovski/astro-ltree/tree/tinacms-2023) branch has the old version with TinaCMS.
[The blog post about it](https://darko.io/posts/linktree-and-linkinbio-clone-with-astro-and-tinacms) explains how it works.
There is also [an Astro theme](https://github.com/DBozhinovski/astro-theme-ltree).
