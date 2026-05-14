# Steam Buddy Landing Page

## Stack

- **Framework**: Next.js 14+ (App Router, Static Site Generation)
- **Styling**: Tailwind CSS (mobile-first, utility-first)
- **Images**: `next/image` — lazy load, WebP, responsive sizes
- **Fonts**: `next/font` — zero layout shift
- **Deploy**: Vercel

## Project Structure

```
app/
  layout.tsx       # Root layout, global metadata
  page.tsx         # Home (landing page)
  globals.css      # Tailwind base imports
components/
  ui/              # Reusable UI components (Button, Badge, etc.)
  sections/        # Page sections (Hero, Features, Pricing, CTA, Footer)
public/
  images/          # Static images
```

## SEO Rules

- Every page must have `metadata` export (title, description, openGraph, twitter)
- Use semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, `<nav>`
- One `<h1>` per page only
- All images must have descriptive `alt` text
- Use `next/image` — never raw `<img>` tags

## Responsive Rules

- Always mobile-first: base styles for mobile, then `sm:`, `md:`, `lg:`, `xl:`
- Breakpoints: `sm` = 640px, `md` = 768px, `lg` = 1024px, `xl` = 1280px
- Test layout at 375px (iPhone SE), 768px (tablet), 1280px (desktop)

## Performance Rules

- No unused dependencies
- `next/image` with explicit `width` and `height` (or `fill` + `sizes`)
- Prefer SSG (`generateStaticParams`, no `dynamic = 'force-dynamic'`) for landing pages
- Tailwind purge is automatic — don't use dynamic class strings

## Code Style

- TypeScript strict mode
- Components: PascalCase, one component per file
- No comments unless explaining a non-obvious constraint
- No unused variables or imports
