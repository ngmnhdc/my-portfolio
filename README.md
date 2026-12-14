# Portfolio

Personal portfolio of Nguyễn Thái Minh Đức — live at https://ngmnhdc.github.io/my-portfolio/

## Tech stack

Next.js 15 (App Router, static export) · TypeScript · Tailwind CSS v4 · Geist · EmailJS · validator

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in your EmailJS credentials (NEXT_PUBLIC_EMAILJS_*)
npm run dev
```

| Script           | Description                                            |
| ---------------- | ------------------------------------------------------ |
| `npm run dev`    | Dev server at http://localhost:3000                    |
| `npm run build`  | Static export to `out/` (served under `/my-portfolio`) |
| `npm run lint`   | ESLint                                                 |
| `npm run deploy` | Build and publish `out/` to GitHub Pages               |

## Content

All copy lives in `lib/content.ts` (profile, projects, posts, skills). Pages read from it; edit there.

Keyboard: press `G` then `H` / `W` / `T` / `A` / `R` to jump to Home / Work / Thinking / About / Resume.
