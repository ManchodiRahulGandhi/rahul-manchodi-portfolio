# Rahul Manchodi — Developer Portfolio (Next.js)

A modern, responsive developer portfolio built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS**, with all content managed from a single constants file for effortless updates.

## Easy Editing (Single Data File)

Open [`src/constants/portfolio.ts`](src/constants/portfolio.ts) to update any section without touching UI components:

- `SITE_CONFIG` — Page title, SEO description, and footer copyright
- `NAV_LINKS` — Top navigation items
- `PROFILE` — Name, headline, summary, location, availability badge, email, phone, social URLs, and resume path
- `HIGHLIGHTS` — Key impact metric cards in the hero
- `FOCUS_PILLARS` — Engineering highlights in the About section
- `SKILL_CATEGORIES` — Technical skill groups and tags
- `EXPERIENCES` — Work history, promotions, and bullet points
- `PROJECT_CATEGORIES` & `PROJECTS` — Filterable projects (add `live`, `github`, or `playStore` links in `links`)
- `EDUCATION` — Academic credentials
- `CONTACT_SECTION` — Contact section copy and CTA labels

### Customizing Themes

Open [`src/constants/themes.ts`](src/constants/themes.ts) to edit, reorder, or add new themes in the `THEMES` array. Clicking the **Theme** icon in the navbar automatically lists all themes with live color swatches and persists the user's choice.

To update the downloadable resume PDF, replace `public/Rahul_Manchodi_Resume.pdf`.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Production Build

```bash
npm run build
npm run start
```
