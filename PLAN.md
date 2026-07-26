# PLAN

## Project

**IDCH Tech Blog**

Tagline: **Belajar teknologi masa kini**

Static technology blog with minimal visual style, black-white palette, monospace typography, long-form content, and simple category structure.

## Goals

- Build minimalist tech blog.
- Show all posts directly on homepage.
- Support long-form MDX articles.
- Keep initial categories simple: AI Tools and Dev Ops.
- Use Astro static output for fast deployment.
- Add search with Pagefind.
- Keep UI black and white with monospace font.

## Tech Stack

- Astro
- Tailwind CSS
- MDX
- Pagefind
- Static deployment

Recommended additions:

- `@astrojs/mdx`
- `@astrojs/sitemap`
- `@astrojs/rss`
- Tailwind Typography plugin
- Shiki syntax highlighting

## Visual Direction

- Minimalist layout
- Black and white only
- Monospace font
- Large whitespace
- Thin borders
- No gradients
- No heavy cards
- Text-first reading experience

Suggested colors:

```txt
Background: #ffffff
Text:       #000000
Muted:      #666666
Border:     #e5e5e5
```

Suggested fonts:

- Geist Mono
- IBM Plex Mono
- JetBrains Mono
- Fira Code

## Site Structure

```txt
/
  Homepage, lists all posts

/posts/[slug]
  Article detail page

/categories/ai-tools
  AI Tools category page

/categories/dev-ops
  Dev Ops category page

/search
  Pagefind search page

/about
  About page
```

## Homepage

Homepage should directly show all posts.

Layout:

```txt
IDCH Tech Blog
Belajar teknologi masa kini

AI Tools. Dev Ops. Practical notes.

[AI Tools]
2025-01-12
Menggunakan AI Coding Assistant dalam Workflow Developer
Short description...

[Dev Ops]
2025-01-08
Deploy Static Site Modern dengan Astro dan Cloudflare Pages
Short description...
```

## Content Model

Posts use MDX with frontmatter:

```md
---
title: "Menggunakan AI Coding Assistant dalam Workflow Developer"
description: "Panduan praktis memakai AI coding assistant tanpa kehilangan kontrol teknis."
date: "2025-01-12"
category: "AI Tools"
tags: ["ai", "developer-tools", "workflow"]
---

Long-form article content...
```

Allowed categories:

- AI Tools
- Dev Ops

## Article Format

Long-form structure:

```md
# Title

Intro problem.

## Context

Why topic matters.

## Core Concept

Main explanation.

## Practice

Implementation steps.

## Example

Code/config/case example.

## Production Notes

Operational concerns.

## Conclusion

Short summary.
```

## MVP Scope

- Astro project setup
- Tailwind setup
- MDX integration
- Content collection for posts
- Homepage list all posts
- Post detail pages
- Category pages
- Search page with Pagefind
- RSS feed
- Sitemap
- SEO metadata
- Responsive layout
- Code block styling
- Static build output

## Deployment

Static page deployment.

Recommended target: **Cloudflare Pages**

Build command:

```bash
npm run build
```

Output directory:

```txt
dist
```

Other compatible targets:

- Netlify
- Vercel
- GitHub Pages

## Initial Article Ideas

### AI Tools

- Menggunakan AI Coding Assistant dalam Workflow Developer
- Cara Memilih AI Tools untuk Tim Engineering
- LLM untuk Membantu Menulis Dokumentasi Teknis
- Prompt Engineering Praktis untuk Developer
- AI Tools untuk Code Review: Manfaat dan Batasannya

### Dev Ops

- Deploy Static Site Modern dengan Astro dan Cloudflare Pages
- CI/CD Sederhana untuk Project Kecil
- Docker Compose untuk Development Environment
- Monitoring Dasar untuk Aplikasi Web
- Static Deployment: Vercel, Netlify, atau Cloudflare Pages?
