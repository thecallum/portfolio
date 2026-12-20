# Portfolio website

Static portfolio built with Astro and plain CSS.

## Commands

| Command           | Action                                  |
| ----------------- | --------------------------------------- |
| `npm install`     | Install dependencies                    |
| `npm run dev`     | Dev server at `localhost:4321`          |
| `npm run build`   | Build the static site to `dist/`        |
| `npm run preview` | Preview the production build            |

## Where things live

- `src/pages/index.astro`: the landing page (layout and styles)
- `src/themes.ts`: the colour themes; delete a block to remove a theme
- `src/layouts/Base.astro`: page shell, meta tags and structured data
- `src/site.ts`: name, links and all page content
- `src/content/projects/*.md`: one file per side project; add a file to add a project
- `src/styles/global.css`: site-wide basics (reset, links, focus, entrance animation)
- `public/`: favicons and robots.txt
