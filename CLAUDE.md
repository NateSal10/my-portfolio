# My Portfolio Architecture Guide

## Project Overview
A personal portfolio (React 19, Vite, Tailwind CSS 3) for cybersecurity hiring teams. Read `PRODUCT.md` for audience and facts, and `DESIGN.md` before changing anything visual.

## Where things live
- **Content:** `src/data/portfolioData.jsx` (`PROJECTS`, `EXPERIENCE`, `SKILLS_DATA`, navigation) and `src/data/profile.js` (identity, education, certifications, contact). Do not hardcode project items in components; append them to the data arrays.
- **New project:** give it a unique `id` and `title`; add `figure` and the case study fields as you have them, and place its `id` in `PROJECT_ORDER` (ranked by the owner's view of importance; ask before reordering). Draw its tile picture in `src/components/figures/ProjectArt.jsx` from real data.
- **Case study links:** `#<project-id>`, handled in `src/hooks/useProjectRoute.js`. Do not add other hash links inside a case study; they would close it.
- **String bed:** `src/components/StringBed.jsx`.
- **Colour and type tokens:** CSS variables in `src/index.css`, mapped in `tailwind.config.js`.

## Design direction
Sleek, clean and simple: black, white and grey in Libre Franklin, with one amber used only inside project pictures. Follow `DESIGN.md`, including its list of what to keep out, and the writing rules in `PRODUCT.md`. `framer-motion` is still listed in `package.json` but is not used.

## Checks
`npm run lint` and `npm run build`. There is no test framework.
