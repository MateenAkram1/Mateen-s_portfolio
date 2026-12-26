# Mateen Akram's portfolio

The source for my portfolio site: **[mateen-s-portfolio.vercel.app](https://mateen-s-portfolio.vercel.app)**

It has five pages: home, about (with my skills and tools), experience, projects, and a resume viewer with a download button.

## Built with

- React 19 and TypeScript, bundled with Vite
- TanStack Router, with one file per page in `src/routes`
- React Bootstrap for layout and tsParticles for the background
- react-pdf for the resume page
- Hosted on Vercel, which deploys the `main` branch

## Run it locally

```bash
pnpm install
pnpm dev
```

`pnpm build` type-checks the code and writes the production build to `dist`. `pnpm preview` serves that build, and `pnpm lint` runs ESLint.

## Where things live

| Path | What it holds |
| --- | --- |
| `src/routes/` | The pages. `project.tsx` holds the list of projects. |
| `src/components/` | The navbar, footer, cards, and the skills and tools grids |
| `src/assets/` | Images, project covers and the resume PDF |
| `vercel.json` | Sends every path to `index.html`, so a page link still works when opened directly |

## Updating the content

- **Projects:** add an entry to `featured` or `earlier` in `src/routes/project.tsx` and put its image in `src/assets/projects/`.
- **Experience:** edit the list in `src/components/ExperienceCard.tsx`.
- **Skills:** edit the list in `src/components/Techstack.tsx`.
- **Resume:** replace `src/assets/pdfs/Mateen_Resume.pdf`. The resume page shows its first two pages.
