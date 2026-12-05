# Harshal Pande portfolio

Personal portfolio built with Next.js 16 (App Router) and TypeScript.

Sections: About me, Skills, Professional journey, Projects (VZBAL CRM Panel, plus links to FirSeBooking and FSB Resale) and Certificate.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Edit the content

All the text on the site lives in one file: `src/data/portfolio.ts`. The components only handle layout, so you can change wording, add skills or add a new job without touching them.

- `{years}` in a sentence is replaced with your years of experience, counted from `experienceStart`. It updates by itself, so "4 years" becomes "5 years" in December 2027.
- In a journey highlight, wrap text in `**double asterisks**` to mark it in yellow, like the 40% and 90% results.
- To add another job, add an entry to the `experience` array; the timeline grows with it.
- The FirSeBooking and FSB Resale links live in the `otherProjects` array; add an entry there to list another project.
- To add another certificate, add an entry to the `certificates` array.

## What moves, and where to change it

The page is black with white type and one orange-to-pink gradient. To change the gradient, edit `--grad-a` and `--grad-b` at the top of `src/app/globals.css` (and the two colours in `src/app/icon.svg` for the browser-tab icon). The motion is all CSS or small client components, and it switches off for visitors who turn on reduced motion.

- **Name in the hero** (`src/components/HeroName.tsx`): the letters open from narrow to wide once when the page loads.
- **Scrolling stack band** (`src/components/Marquee.tsx`): the names come from the `marquee` array in `portfolio.ts`.
- **Skills** (`src/components/SkillWall.tsx`): pick a group to widen its skills and squeeze the rest.
- **Query race** (`src/components/QueryRace.tsx`): replays the 500 ms to 50 ms result, 4× slower than real time (`SLOW_MOTION`).
- **VZBAL system map** (`src/components/Project.module.css`): a highlight steps through the sales pipeline; hovering a layer brings it forward.
- **Cursor** (`src/components/Cursor.tsx`): a gradient dot that trails the mouse and opens into a ring over links. Remove `<Cursor />` from `src/app/page.tsx` to turn it off.

## Scripts

| Command         | What it does                       |
| --------------- | ---------------------------------- |
| `npm run dev`   | Starts the dev server              |
| `npm run build` | Builds the production site         |
| `npm start`     | Serves the production build        |
| `npm run lint`  | Checks the code with ESLint        |

## Project structure

```
src/
  app/          layout, page, global styles, font and favicon
  components/   one component per section, each with its CSS Module
  data/         portfolio.ts (content) and types.ts
  lib/          small helpers (years of experience, highlights)
```

## Deploy

The page is fully static. On Vercel, import the repository and deploy; no settings are needed. On any other Node host, run `npm run build` and then `npm start`.

## Font

Mona Sans by the Mona Sans Project Authors (GitHub), licensed under the SIL Open Font License 1.1. It is self-hosted from `src/app/fonts/`, so the site makes no requests to Google Fonts.
