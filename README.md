# tyo-world

Personal website and portfolio of Dian Prasetyo, Senior Software Engineer (Fullstack, Web & Mobile). The career is told as a journey in chapters: a boarding-pass hero, a scroll-driven route of career chapters, a project index, and project pages with image galleries.

## Stack

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion · ESLint · Prettier

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Script              | Description                            |
| ------------------- | -------------------------------------- |
| `npm run dev`       | Start the dev server                   |
| `npm run build`     | Production build                       |
| `npm run start`     | Serve the production build             |
| `npm run lint`      | ESLint                                 |
| `npm run typecheck` | Generate route types and run `tsc`     |
| `npm run format`    | Format with Prettier                   |
| `npm run check`     | Lint, type-check, and check formatting |

## Editing content

All content lives in typed files under [`data/`](data):

- `site.ts`: name, intro, contact details, split-flap words
- `journey.ts`: career stops shown in the Journey section
- `projects.ts`: portfolio projects
- `skills.ts`: toolkit groups

### Adding a project

1. Create `public/projects/<slug>/` and add images (PNG, JPG, WebP, or SVG).
2. Append an entry to `projects` in `data/projects.ts`. List the images in `images`; the first one is the cover. Use `fit: "contain"` for portrait mobile screenshots.
3. The detail page at `/projects/<slug>` is generated automatically.

See [AGENTS.md](AGENTS.md) for conventions and the design concept.

## Credits

- Suitcase open/close sounds (`public/sounds/`) are cut from ["Locking case.wav" by PasekaM](https://freesound.org/people/PasekaM/sounds/408510/) on Freesound, released under CC0.
- Whiteboard marker sound (`public/sounds/whiteboard-marker.wav`) is cut from ["marker on whiteboard" by edctrainer](https://freesound.org/people/edctrainer/sounds/251677/) on Freesound, released under CC0.
- Whiteboard eraser sound (`public/sounds/whiteboard-eraser.wav`) is cut from ["STE-009 Erasing a Board.wav" by wizbcn](https://freesound.org/people/wizbcn/sounds/153215/) on Freesound, licensed under [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/).
