# Interactive Wall Calendar

A responsive wall-calendar web app built with **Next.js**, **React**, and **TypeScript**. It matches the take-home brief: physical calendar aesthetic, date range selection, integrated notes, and mobile-friendly layout.

## Features

- Wall-calendar look with spiral binder, hero image, and blue month header
- Click to select a **start date** and **end date** with clear in-range styling
- **Month notes** and **range notes** saved to `localStorage`
- Weekend highlighting and today indicator
- Responsive layout: side-by-side on desktop, stacked on mobile

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## How to Use

1. Use the arrows to change months.
2. Click one date to set the range start.
3. Click a second date to set the range end.
4. Switch between **Month notes** and **Range notes** in the toggle above the panels.
5. Notes persist automatically in your browser.

## Tech Stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Client-side storage only (no backend)

## Project Structure

```
src/
  app/              # Next.js pages and global styles
  components/       # Calendar UI components
  lib/              # Date helpers and localStorage utilities
```

## Scripts

- `npm run dev` — start development server
- `npm run build` — production build
- `npm run start` — run production server
- `npm run lint` — ESLint

## Submission Checklist

- [ ] Push to a public GitHub/GitLab repo
- [ ] Record a short demo video (range selection, notes, responsiveness)
- [ ] Optional: deploy to Vercel, Netlify, or GitHub Pages
