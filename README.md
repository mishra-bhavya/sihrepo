# Sikkim Quest — Learn & Quiz

A playful, animated React + TypeScript + Vite site where visitors learn quick facts about Sikkim’s monasteries and places, then attempt short quizzes to level up. Progress and gating ensure users read the knowledge card before the quiz. Built with Tailwind CSS, Framer Motion, and a touch of confetti.

## Features
- Learn-first flow: Read a short knowledge card before the quiz
- Level progression per location using localStorage
- Smooth page transitions and micro-interactions (Framer Motion)
- Glassmorphism UI with responsive layout (Tailwind)
- Confetti celebration on correct answers

## Tech
- React 18 + TypeScript
- Vite 5
- Tailwind CSS 3
- Framer Motion 11
- React Router 6
- canvas-confetti

## Project structure
- `src/pages` — `Home`, `Location`, `Quiz`
- `src/data/locations.ts` — Mock data and helper
- `src/components/LevelBadge.tsx` — Small UI badge
- `src/utils/progress.ts` — Progress persistence and gating
- `src/styles/index.css` — Tailwind + theme utilities

## Local run (Windows PowerShell)
1) Install Node.js LTS (v18 or newer) if you don’t have it.
2) From the project root, install dependencies:

```powershell
npm install
```

3) Start the dev server:

```powershell
npm run dev
```

4) Open the local URL printed in the terminal (usually http://localhost:5173)

### Local "deploy" (static preview)
Build and preview the production bundle locally:

```powershell
npm run build
npm run preview
```

## Editing content
Update `src/data/locations.ts` to add or modify locations, knowledge text, and quiz questions. Each location defines one or more levels, each with 1–n questions.

- To reset progress, clear the site’s localStorage keys starting with `progress:` and `knowledge:`.

## Notes
- Tailwind directives in CSS (@tailwind/@apply) are processed at build/dev time.
- Vite path alias `@` points to `src/`.
