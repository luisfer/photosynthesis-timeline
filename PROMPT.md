# Build: Thai photosynthesis timeline (static mini-site)

Build a minimal, beautiful, Thai-language timeline website of photosynthesis discoveries, then put it on GitHub and Vercel.

## Content (do not change it)
- `timeline.th.json` in this folder is the content, written by Athita. Read it and use it **verbatim**. Do not translate, rewrite, shorten, fix or reorder anything.
- Keys: `title`, `subtitle`, `columnLabels` (periodResearcher, question, method, results, limits), `entries[]` (group, year, yearNote, researcher.th, researcher.latin, question, method, results, limits, imageIdea), `pathOfKnowledge`, `teacherNote`.
- There are 8 entries. Keep the file's order. Hill (1932*) comes after Ruben & Kamen (1941) on purpose, because the table follows Athita's groups, not strict dates.
- Keep subscripts and superscripts (CO₂, ¹⁸O, Fe³⁺, ¹⁴C) and the quote marks “ ” exactly as written. Keep the `*` on 1932* and 1951*.

## Stack
- Plain `index.html`, `style.css`, `script.js` and `timeline.th.json`. No framework, no build step, no npm dependencies.
- `<html lang="th">`. Load **Noto Sans Thai** (weights 200, 300, 400, 600) from Google Fonts.
- `script.js` fetches the JSON and renders the page. Use `textContent`, never innerHTML, for content.

## Design (minimal, not simplistic)
- Background off-white (#FAF9F6), text near-black (#1F2421), **one** green accent (#2F7D4F) for the line, dots and small labels. Muted grey (#8A8F8B) for secondary text.
- Generous whitespace, max content width about 1100px, centred.
- Header: `title` large and light (weight 200–300), `subtitle` smaller and muted underneath.
- **Vertical timeline:** a thin 1px line down the centre, with a small green dot where each year sits. On desktop (≥ 800px) cards alternate left and right of the line. On mobile it becomes one column, with the line on the left.
- Each card: a small pill with `group`, the **year** very large and light (about 56–72px, weight 200), then `researcher.th`.
- Under that, the card's small inline SVG drawing (see below).
- Then the four parts, each with a small uppercase-style label from `columnLabels`: question, method, results, limits.
- **limits** ("ผลยังบอกอะไรไม่ได้") is in muted grey, with a small downward arrow to the next card. It is the bridge to the next discovery.
- Cards fade in gently and move up slightly on scroll (`IntersectionObserver`). Turn this off under `prefers-reduced-motion: reduce`.
- Ending: `pathOfKnowledge` as a horizontal strip of steps split on " → ", joined by arrows. It scrolls sideways on mobile.
- Footer: `teacherNote` as a small footnote, then the credit line:
  **เนื้อหาโดย อทิตา เสนาใหญ่ (Athita Senayai), โรงเรียนมหิดลวิทยานุสรณ์ · Mahidol Wittayanusorn School**
- Thai line-height about 1.7. Nothing overlaps, and nothing is cut off at 1280px or 390px width.

## Drawings
- One small **hand-written inline SVG line drawing** per entry, based on its `imageIdea`. It shows what the researcher did or found.
- One consistent style: stroke 1.5, round caps and joins, no fills except a very light green tint, `currentColor` with the green accent, viewBox about 0 0 240 160. Each SVG is about 20–40 lines.
- Do **not** use image-generation tools or download external images (this saves limits).
- Put each SVG inline in `index.html` inside a `<template data-id="1..8">`, or in a JS map. Mark them `aria-hidden="true"`.

## Work efficiently (weekly limits)
1. Write all files in one pass.
2. Open the page **once** in the browser and check desktop (1280px) and mobile (390px).
3. Fix only real problems: overlap, tofu boxes in Thai, broken layout, console errors.
4. Stop. No extra features, no tests, no frameworks, no README unless asked.

## Deploy
- `git init`, commit.
- Create a **public** repo `photosynthesis-timeline` and push: `gh repo create photosynthesis-timeline --public --source . --push`.
- Deploy: `npx vercel --prod` (or import the repo in the Vercel dashboard).
- If `gh` or Vercel is not logged in, **ask Luis before** doing anything that needs a login. Don't create accounts.
- Report the live URL.

## Acceptance criteria
- [ ] One static page; no framework or build step; `lang="th"`; Noto Sans Thai loaded.
- [ ] All 8 entries in file order, with Athita's Thai text verbatim (subscripts, “ ”, * kept).
- [ ] Alternating left/right timeline on desktop, one column on mobile; thin centre line and year dots.
- [ ] Large light year; small labels on the four parts; limits muted with a bridge arrow.
- [ ] 8 consistent inline SVG drawings; no external images.
- [ ] Fade-in on scroll, disabled for reduced motion.
- [ ] Path-of-knowledge step strip at the end; teacher note and credit line in the footer.
- [ ] Checked at 1280px and 390px: no overlap, no tofu.
- [ ] Public GitHub repo `photosynthesis-timeline` pushed; Vercel live URL reported.
