# TheGen7 — Design-Driven Digital Agency

A modern, high-performance agency website built with Next.js 16, featuring WebGL shader animations, Framer Motion interactions, and a conversion-optimized layout inspired by premium Framer templates.

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?style=flat-square&logo=tailwindcss)
![Three.js](https://img.shields.io/badge/Three.js-WebGL-black?style=flat-square&logo=three.js)

## Features

- **WebGL Shader Animation** — Real-time Three.js fragment shader as the hero background
- **Animated Text Cycling** — Smooth word transitions with blur effects via Framer Motion
- **Scroll-Triggered Animations** — Intersection Observer-based reveal animations on every section
- **Animated Counters** — Spring-physics number counters for metrics
- **Responsive Design** — Fully responsive across mobile, tablet, and desktop
- **SEO Optimized** — Full metadata, Open Graph, Twitter cards, sitemap.xml, robots.txt
- **shadcn/ui** — Component library with Tailwind CSS v4 integration
- **Vercel Ready** — Optimized for deployment on Vercel

## Sections

| Section | Description |
|---------|-------------|
| **Hero** | Full-screen shader background + animated text + service list |
| **About** | Mission statement + animated stat counters (98% satisfaction, 125+ projects) |
| **Projects** | 6-card grid with hover animations and Unsplash imagery |
| **Benefits** | 5 numbered benefit rows on dark background |
| **Services** | 3-column layout: expertise, industries, awards + marquee scroll |
| **Process** | 4-step methodology cards with connector lines |
| **Pricing** | 3-tier pricing (Starter $6K/mo, Professional $15K/mo, Sprint $10K) |
| **Testimonials** | Reviews with 4.9/5 rating + trust badges |
| **FAQ** | Animated accordion with 6 questions |
| **Blog** | 6 article preview cards |
| **CTA** | Email capture form with gradient orb background |
| **Footer** | Navigation, social links, legal, locations |

## Tech Stack

- **Framework:** Next.js 16 (App Router, Turbopack)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Animations:** Framer Motion 12 + Three.js (WebGL shaders)
- **Icons:** Lucide React
- **Fonts:** Inter (Google Fonts)

## Getting Started

```bash
# Clone the repository
git clone https://github.com/SarmadAhmed10/thegen7.git
cd thegen7

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Build for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

The easiest way to deploy is with [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/SarmadAhmed10/thegen7)

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + SEO metadata
│   ├── page.tsx            # Home page (all sections)
│   ├── globals.css         # Theme colors + custom animations
│   ├── sitemap.ts          # Dynamic sitemap generation
│   └── robots.ts           # Robots.txt configuration
├── components/
│   ├── navigation.tsx      # Sticky navbar (transparent → solid on scroll)
│   ├── ui/
│   │   ├── shader-animation.tsx    # Three.js WebGL shader
│   │   ├── animated-text-cycle.tsx # Framer Motion word cycling
│   │   ├── scroll-reveal.tsx       # Scroll-triggered animations
│   │   ├── counter.tsx             # Animated number counter
│   │   └── button.tsx              # shadcn button component
│   └── sections/
│       ├── hero.tsx         # Hero with shader + animated text
│       ├── about.tsx        # About + stats
│       ├── projects.tsx     # Project showcase grid
│       ├── benefits.tsx     # Benefits list
│       ├── services.tsx     # Services + marquee
│       ├── process.tsx      # Process steps
│       ├── pricing.tsx      # Pricing tiers
│       ├── testimonials.tsx # Reviews + trust badges
│       ├── faq.tsx          # Accordion FAQ
│       ├── blog.tsx         # Blog articles
│       ├── cta.tsx          # Contact CTA
│       └── footer.tsx       # Footer
└── lib/
    └── utils.ts            # Utility functions
```

## Color Palette

| Role | Color | Value |
|------|-------|-------|
| Brand Primary | Orange-Red | `#e8522e` |
| Brand Dark | Deep Orange | `#c43d1c` |
| Brand Light | Light Orange | `#ff6b47` |
| Background | Near White | `#fafafa` |
| Foreground | Near Black | `#0a0a0a` |

## License

MIT License — feel free to use this as a template for your own projects.
