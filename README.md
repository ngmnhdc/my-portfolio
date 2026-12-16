# Portfolio

Personal portfolio of Nguyễn Thái Minh Đức — live at https://ngmnhdc.github.io/my-portfolio/

## Tech stack

Next.js 15 (App Router, static export) · TypeScript · Tailwind CSS v4 · next-intl · Geist · EmailJS · validator

## Getting started

```bash
npm install
cp .env.example .env.local   # fill in your EmailJS credentials (NEXT_PUBLIC_EMAILJS_*)
npm run dev
```

| Script               | Description                                                          |
| -------------------- | -------------------------------------------------------------------- |
| `npm run dev`        | Dev server at http://localhost:3000                                  |
| `npm run build`      | Static export to `out/`                                              |
| `npm run lint`       | ESLint                                                               |
| `npm run i18n:check` | Fails if `messages/en.json` and `messages/vi.json` keys differ       |
| `npm run deploy`     | Build with the `/my-portfolio` base path and publish to GitHub Pages |

## Content and languages

The site is available in English and Vietnamese. There is one set of URLs; the language is a client preference
(`localStorage.locale`, else the browser language, else English) and can be switched from the dock.

- **Copy** lives in `messages/en.json` and `messages/vi.json`: UI strings at the top level, and the portfolio
  content (bio, experience, projects, posts) under `content`.
- **Language-neutral data** (slugs, dates, images, tech stacks, links) lives in `lib/content.ts`.
- `useContent()` (`lib/i18n/content.ts`) merges the two for the active language.

Adding a string: add the key to `en.json`, add the translation to `vi.json`, then run `npm run i18n:check`.
Adding a project or post: add its data to `lib/content.ts` and its copy under `content.projects.<slug>` /
`content.posts.<slug>` in both message files.

Keyboard: press `H` / `E` / `T` / `A` / `R` to jump to Home / Experience / Thinking / About / Resume.
