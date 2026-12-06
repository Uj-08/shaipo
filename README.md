# Shairee Sinha — Portfolio

Premium editorial portfolio built with **Next.js**, **Tailwind CSS**, **Framer Motion**, and **Lucide**.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
npm start
```

## Edit content

All copy lives in `content/`:

| File | Purpose |
|------|---------|
| [`content/site.ts`](content/site.ts) | Name, hero, contact, skills, LinkedIn URL |
| [`content/projects.ts`](content/projects.ts) | Case studies (add/remove projects here) |
| [`content/timeline.ts`](content/timeline.ts) | Journey timeline + Beyond highlights |
| [`content/journal.ts`](content/journal.ts) | Thinking / editorial stubs |

### Add a project

1. Copy a `CaseStudy` object in `content/projects.ts`.
2. Set a unique `slug` — routes appear at `/work/[slug]`.
3. Update cover and `media` paths under `public/images/`.

### Replace assets

Category folders live under [`public/images/assets/`](public/images/assets/) (served as `/images/assets/...`). Examples:

| Folder | Case study / use |
|--------|------------------|
| `headshots/` | Hero carousel (`site.heroHeadshots` in `content/site.ts`) and `ogImage` — add or remove files here and update the `heroHeadshots` list to match (paths are not auto-discovered) |
| `kareertrek/` | KareerTrek project + journey tile |
| `turiya/` | House of Turiya (JPGs + MP4 in same folder) |
| `campaignsimpactcmoprahladkakkarpurplepowerandkar/`, `harvestmoon/`, `dilchahata/`, `copywriting/` | Advertising campaigns gallery |

Wire paths in [`content/projects.ts`](content/projects.ts). For video, set `media.video.src` and `poster` to files in those folders (no separate `/videos/` path required).

- **Pitch deck**: set `media.pdf.src` on a project.
- **Résumé**: replace [`public/resume.pdf`](public/resume.pdf).

### LinkedIn

Set `contact.linkedin` and `contact.linkedinLabel` in `content/site.ts`, then wire a link in `ContactSection` when ready.

## Deploy on Vercel

1. Push this repo to GitHub (or connect local folder).
2. [vercel.com/new](https://vercel.com/new) → Import repository.
3. Framework preset: **Next.js** (defaults are fine).
4. Deploy — no environment variables required for v1.

## Design tokens

Palette is defined in [`app/globals.css`](app/globals.css): Royal Purple, Mystic Mauve, Divine Gold, Cosmic Blue, Obsidian.
