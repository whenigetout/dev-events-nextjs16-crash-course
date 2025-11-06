# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Project Overview
DevEvent - A Next.js application for displaying and managing developer events (hackathons, meetups, conferences). Built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

## Development Commands

### Core Commands
- `npm run dev` - Start development server on http://localhost:3000
- `npm run build` - Build production bundle
- `npm start` - Start production server
- `npm run lint` - Run ESLint

### Package Management
- Use `npm` as the package manager (package-lock.json present)

## Architecture

### Directory Structure
```
app/                 - Next.js App Router pages and layouts
├── layout.tsx       - Root layout with fonts, metadata, and global components
├── page.tsx         - Home page with event listings
└── globals.css      - Global Tailwind styles

components/          - React components (no subdirectories)
├── EventCard.tsx    - Event display card component
├── ExploreBtn.tsx   - Explore button component
├── LightRays.tsx    - WebGL-based light ray effect using OGL
└── Navbar.tsx       - Navigation header

lib/                 - Utilities and constants
├── constants.ts     - Event data and EventItem type definition
└── utils.ts         - Tailwind className utility (cn function)

public/              - Static assets
```

### Key Technologies
- **Next.js 16** with App Router
- **React 19** with TypeScript
- **Tailwind CSS 4** with new PostCSS plugin
- **OGL** - WebGL library for LightRays effect
- **PostHog** - Analytics (configured with rewrites in next.config.ts)
- **shadcn/ui** - Component system (configured in components.json)
- **Lucide React** - Icons

### Import Aliases
- `@/*` resolves to root directory (configured in tsconfig.json)
- Use `@/components`, `@/lib` for imports

### Styling
- Tailwind CSS 4 with new `@tailwindcss/postcss` plugin (not v3)
- Custom utility `cn()` in `lib/utils.ts` for conditional className merging
- Custom fonts: Schibsted Grotesk (primary), Martian Mono (monospace)
- Base color: neutral (from components.json)

### Component Patterns
- Components are flat in `/components` directory (no nested structure)
- Use `"use client"` directive for client-side interactive components (e.g., LightRays)
- EventCard receives props directly from EventItem type
- Image components use Next.js `<Image>` with explicit width/height

### Data Management
- Event data centralized in `lib/constants.ts` as `events` array
- EventItem type exports: title, image, slug, location, date, time
- Images reference `/public/images/` directory

### Configuration Notes
- ESLint uses new flat config format (eslint.config.mjs)
- Next.js config includes PostHog proxy rewrites to `/ingest/*`
- TypeScript strict mode enabled
- React JSX runtime: "react-jsx" (not preserve)

### WebGL Effect
- LightRays component uses OGL library for GPU-accelerated ray effects
- Configurable: origin, color, speed, spread, mouse tracking, distortion
- Uses IntersectionObserver for performance optimization

## When Making Changes

### Adding New Components
- Place in `/components` directory (keep flat structure)
- Import with `@/components/ComponentName`
- Use TypeScript with explicit Props interface
- Add `"use client"` if using hooks or browser APIs

### Adding New Pages
- Create in `/app` directory following App Router conventions
- Use `page.tsx` for routes, `layout.tsx` for shared layouts
- Async Server Components by default; add `"use client"` when needed

### Modifying Event Data
- Edit `lib/constants.ts` to add/update events
- Ensure images exist in `/public/images/`
- Follow EventItem type structure

### Styling Changes
- Use Tailwind utility classes
- For conditional classes, use `cn()` utility from `@/lib/utils`
- Custom CSS in `app/globals.css` if needed

### Dependencies
- Adding PostHog features: use configured proxy endpoints
- UI components: follow shadcn/ui conventions from components.json
- Icons: use lucide-react package
