# Portfolio website

My personal site, [thecallum.com](https://thecallum.com). One static page, built with Astro and plain CSS.

## Commands

| Command           | Action                           |
| ----------------- | -------------------------------- |
| `npm install`     | Install dependencies             |
| `npm run dev`     | Dev server at `localhost:4321`   |
| `npm run build`   | Build the static site to `dist/` |
| `npm run preview` | Preview the production build     |

## Where things live

- `src/site.ts`: name, intro, links and search description
- `src/content/projects/`: one Markdown file per side project
- `src/themes.ts`: colour themes
- `src/pages/index.astro`: the page and its styles
- `src/layouts/Base.astro`: page shell and meta tags
- `src/components/`: constellations, theme picker, grain and external links
- `src/styles/global.css`: CSS reset and site-wide basics
- `public/`: icons and `robots.txt`
