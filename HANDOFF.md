# Portfolio Project Handoff Guide

**Project:** Deepak Yadav Portfolio  
**Type:** React + TypeScript SPA (Single Page Application)  
**Build Tool:** Vite 8.4.1  
**Framework:** React 19.3.1 with React Router 7.18.7  
**Styling:** TailwindCSS with custom CSS variables  
**Last Updated:** January 2025

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Architecture & Tech Stack](#architecture--tech-stack)
3. [File Structure](#file-structure)
4. [Key Components](#key-components)
5. [Data Layer](#data-layer)
6. [Pages & Routing](#pages--routing)
7. [Styling System](#styling-system)
8. [Build & Development](#build--development)
9. [Recent Changes](#recent-changes)
10. [Common Tasks](#common-tasks)

---

## Project Overview

**Purpose:** Professional portfolio website showcasing engineering projects, experience, skills, certifications, and contact information for Deepak Yadav, a Forward Deployed Engineer specializing in AI and software engineering.

**Live URL:** Deployment details not specified in codebase  
**Repository:** Not specified in codebase

**Key Features:**
- Dynamic particle background effect (WebGL2-based)
- Responsive design (mobile-first)
- Project case studies with detailed architecture diagrams
- Experience timeline
- Skills categorization
- Certifications listing
- Contact form integration
- Resume access via Google Drive

---

## Architecture & Tech Stack

### Core Dependencies
```json
{
  "react": "^19.3.1",
  "react-dom": "^19.3.1",
  "react-router-dom": "^7.18.7",
  "framer-motion": "^14.14.0",
  "lucide-react": "^1.87.0"
}
```

### Build Configuration
- **Build Tool:** Vite 8.4.1
- **TypeScript:** Strict mode enabled
- **Plugins:** React, TailwindCSS
- **Code Splitting:** Configured for React, Framer Motion, and Lucide icons

### Key Technologies
- **WebGL2:** For particle effects (Particles component)
- **CSS Variables:** Custom theming system
- **Lazy Loading:** Route-based code splitting
- **Animations:** Framer Motion for reveal effects

---

## File Structure

```
portfolio/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── ArchitectureDiagram.tsx   # Technical diagrams for projects
│   │   ├── BrandIcons.tsx            # Custom brand SVG icons
│   │   ├── Footer.tsx                # Site footer with links
│   │   ├── Header.tsx                # Navigation header (mobile + desktop)
│   │   ├── Logo.tsx                  # Animated logo component
│   │   ├── PageHeader.tsx            # Page title sections
│   │   ├── Particles.tsx             # WebGL2 particle background
│   │   ├── Particles.css             # Particle container styles
│   │   ├── ProjectVisual.tsx         # Project preview visuals
│   │   ├── Reveal.tsx                # Scroll-triggered animations
│   │   └── SectionHeading.tsx        # Section title component
│   │
│   ├── data/                # Static data and content
│   │   ├── projects.ts               # Project definitions (9 projects)
│   │   └── site.ts                   # Profile, experience, skills, certs
│   │
│   ├── hooks/               # Custom React hooks
│   │   └── usePageMeta.ts            # Document title/description setter
│   │
│   ├── pages/               # Route components (lazy-loaded)
│   │   ├── Home.tsx                  # Landing page
│   │   ├── About.tsx                 # About/bio page
│   │   ├── Experience.tsx            # Career timeline
│   │   ├── Projects.tsx              # Project index
│   │   ├── ProjectCaseStudy.tsx      # Individual project detail
│   │   ├── Skills.tsx                # Skills categorization
│   │   ├── Engineering.tsx           # Cloud/DevOps experience
│   │   ├── Certifications.tsx        # Certification listings
│   │   ├── Contact.tsx               # Contact form
│   │   ├── Resume.tsx                # Resume page (placeholder)
│   │   └── NotFound.tsx              # 404 page
│   │
│   ├── App.tsx              # Root component (router + global particles)
│   ├── main.tsx             # Entry point
│   ├── index.css            # Global styles + CSS variables
│   └── vite-env.d.ts        # Vite type definitions
│
├── public/                  # Static assets
├── dist/                    # Build output
├── package.json             # Dependencies & scripts
├── tsconfig.json            # TypeScript configuration
├── vite.config.ts           # Vite build configuration
└── HANDOFF.md              # This file
```

---

## Key Components

### 1. **App.tsx** (Root Component)
**Purpose:** Application shell with routing and global effects  
**Key Elements:**
- Global particle background (fixed position, z-index 0)
- Router configuration (React Router v7)
- Header and Footer wrappers
- Lazy-loaded route components
- Scroll-to-top on navigation

**Dependencies:**
- `Header.tsx`, `Footer.tsx`, `Particles.tsx`
- All page components (lazy-loaded)

**Particle Configuration:**
```tsx
<Particles
  particleColors={['#c8ff3d', '#7f8879', '#9b8cff']}
  particleCount={200}
  particleSpread={15}
  speed={0.15}
  particleBaseSize={120}
  glow={1}
  twinkle={0.5}
  moveParticlesOnHover
  hoverEffect="parallax"
  opacity={0.8}
/>
```

---

### 2. **Header.tsx** (Navigation)
**Purpose:** Responsive navigation with mobile menu  
**Features:**
- Desktop: Horizontal nav links + Resume button
- Mobile: Hamburger menu with full-screen overlay
- Scroll progress indicator
- Active route highlighting
- Keyboard navigation (tab trapping)
- Focus management

**Navigation Items:**
```typescript
{ label: 'Work', to: '/projects' }
{ label: 'About', to: '/about' }
{ label: 'Experience', to: '/experience' }
{ label: 'Skills', to: '/skills' }
{ label: 'Engineering', to: '/engineering' }
{ label: 'Contact', to: '/contact' }
```

**Resume Link:** 
```
https://drive.google.com/file/d/1RjUNMxsz1678Aph0hsjJZ2Ttjzv4d-fE/view?usp=sharing
```
(Opens in new tab, not router link)

---

### 3. **Particles.tsx** (Background Effect)
**Purpose:** WebGL2-based animated particle system  
**Technology:** Custom WebGL2 shaders (vertex + fragment)  
**Features:**
- Parallax mouse tracking
- Click burst effects
- Color blending (uses brand colors)
- Performance optimized (IntersectionObserver, ResizeObserver)
- Respects `prefers-reduced-motion`

**Props Configuration:**
- `particleColors`: Array of hex colors
- `particleCount`: Number of particles (1-20000)
- `particleSpread`: Distribution radius
- `speed`: Animation speed
- `particleBaseSize`: Base size in pixels
- `glow`: Glow intensity (0-1+)
- `twinkle`: Flicker amount (0-1)
- `hoverEffect`: 'parallax' | 'repel' | 'attract'
- `opacity`: Overall opacity (0-1)

**Performance Notes:**
- Uses WebGL2 (requires modern browser)
- Caps device pixel ratio at 2x
- Pauses when not visible (IntersectionObserver)
- Cleans up WebGL context on unmount

---

### 4. **Footer.tsx**
**Purpose:** Site footer with social links and resume download  
**Contains:**
- Social media links (GitHub, LinkedIn, Email)
- Resume link (same Google Drive URL)
- Location display
- Copyright notice

---

### 5. **PageHeader.tsx**
**Purpose:** Reusable page header component  
**Used By:** Most pages for consistent title sections  
**Props:**
- `index`: Section number (e.g., "01")
- `label`: Section label (e.g., "Selected work")
- `title`: Main heading (supports JSX)
- `intro`: Introduction paragraph
- `meta`: Key-value metadata array

---

### 6. **Reveal.tsx**
**Purpose:** Scroll-triggered fade-in animation wrapper  
**Technology:** Framer Motion + IntersectionObserver  
**Usage:** Wraps content to animate on scroll into view

---

### 7. **ProjectVisual.tsx**
**Purpose:** Visual representations of projects  
**Variants:**
- `zynkly`: Mobile app mockup
- `swarmcity`: Grid layout
- `finvault`: Architecture diagram
- And 6 more project-specific visuals

---

## Data Layer

### src/data/site.ts
**Central content source for:**

#### `profile` Object
```typescript
{
  name: 'Deepak Yadav',
  role: 'Forward Deployed Engineer',
  specialty: 'AI Engineer · Agentic AI · Software Engineering · Cloud & DevOps',
  location: 'Etawah, Uttar Pradesh, India',
  education: 'B.Tech, Computer Science and Engineering',
  university: 'Lovely Professional University (LPU)',
  graduation: 'May 2026',
  currentCompany: 'Hitachi Digital One',
  formerCompany: 'GlobalLogic',
  links: { github, linkedin, email },
  availability: 'Open to conversations...'
}
```

#### `experience` Array
4 entries: Current role, training/development, data analyst trainee, education  
**Used By:** Experience.tsx

#### `skillCategories` Array
6 categories with ~40 skills total:
- AI & Machine Learning
- Agentic AI
- Backend
- Frontend & Mobile
- Cloud & DevOps
- Data & Tooling

**Skill Depth Levels:** 'hands-on' | 'working' | 'exposure'  
**Used By:** Skills.tsx

#### `certifications` Array
15 certifications across 5 categories:
- AI & Agents
- Machine Learning
- Cloud & DevOps
- Data
- Frontend

**Used By:** Certifications.tsx

#### `philosophy` Array
4 principles about engineering approach  
**Used By:** About.tsx

#### `engineering` Object
Cloud/DevOps experience grouped by platform (GCP, AWS, Local AI)  
**Used By:** Engineering.tsx

---

### src/data/projects.ts
**Central project database**

#### Project Type Definition
```typescript
type Project = {
  slug: string              // URL identifier
  name: string              // Display name
  kicker: string            // Short descriptor
  category: string          // Project type
  year: string              // Timeline
  status: string            // Current state
  statusTone: 'shipped' | 'testing' | 'development' | 'limited' | 'verified'
  tagline: string           // One-liner
  summary: string           // Brief description
  description: string       // Technical overview
  role: string              // Your role
  focus: string[]           // Focus areas
  stack: string[]           // Technologies used
  links: {
    github?: string
    live?: string
    note?: string
  }
  visual: VisualVariant     // Visual representation type
  featured: boolean         // Show in featured section
  overview: string[]        // Detailed paragraphs
  problem: string[]         // Problem statement
  approach: string[]        // Solution approach
  diagram: {
    title: string
    code: string
    columns: DiagramColumn[]
    footer?: string
  }
  features: { title, detail }[]
  decisions: { title, detail }[]
  challenges: { title, detail }[]
  contribution: string[]
  verification: {
    title: string
    body: string
    items?: string[]
  }
}
```

#### Featured Projects (3)
1. **Zynkly** - Mobile home services marketplace
2. **SwarmCity** - Multi-agent system for travel planning
3. **FinVault** - Distributed banking backend

#### All Projects (9 total)
Exported as:
- `projects` - All projects
- `featuredProjects` - 3 featured
- `otherProjects` - 6 additional

**Used By:** Projects.tsx, ProjectCaseStudy.tsx

---

## Pages & Routing

### Route Configuration (src/App.tsx)
```
/                   → Home.tsx
/about              → About.tsx
/experience         → Experience.tsx
/projects           → Projects.tsx
/projects/:slug     → ProjectCaseStudy.tsx
/skills             → Skills.tsx
/engineering        → Engineering.tsx
/certifications     → Certifications.tsx
/contact            → Contact.tsx
/resume             → Resume.tsx (placeholder)
*                   → NotFound.tsx
```

**All routes lazy-loaded** except Home.tsx

---

### Page Details

#### **Home.tsx**
- Hero section with intro
- Focus areas grid
- Featured projects preview
- CTA sections

**Data Sources:**
- `site.ts`: homeIntro, focusAreas
- `projects.ts`: featuredProjects

---

#### **About.tsx**
- Bio paragraphs
- Philosophy cards
- Engineering principles

**Data Sources:**
- `site.ts`: profile, aboutParagraphs, philosophy, principles

---

#### **Experience.tsx**
- Timeline of roles
- Contributions metrics

**Data Sources:**
- `site.ts`: experience, contributions

---

#### **Projects.tsx**
- Featured projects (3) with large visuals
- Project index table (6 additional)
- Status badges
- GitHub links

**Data Sources:**
- `projects.ts`: featuredProjects, otherProjects

---

#### **ProjectCaseStudy.tsx**
- Dynamic route: `/projects/:slug`
- Full case study layout:
  - Overview
  - Problem statement
  - Approach
  - Architecture diagram
  - Features
  - Technical decisions
  - Challenges
  - Verification status
- Previous/Next project navigation

**Data Sources:**
- `projects.ts`: projects array (finds by slug)

**Route Parameter:** `slug` matches `project.slug`

---

#### **Skills.tsx**
- 6 skill categories
- Depth indicators (hands-on, working, exposure)
- Color-coded tags

**Data Sources:**
- `site.ts`: skillCategories

---

#### **Engineering.tsx**
- Cloud/DevOps experience
- Platform groupings (GCP, AWS, Local AI)
- Deployment pipeline visualization

**Data Sources:**
- `site.ts`: engineering

---

#### **Certifications.tsx**
- Grouped by category
- Verification links where available
- Date sorted

**Data Sources:**
- `site.ts`: certifications

---

#### **Contact.tsx**
- Contact form (UI only, no backend integration shown)
- Direct contact links (email, LinkedIn, GitHub)

**Data Sources:**
- `site.ts`: profile.links

---

#### **Resume.tsx**
- Placeholder page
- Note: Resume is primarily accessed via Google Drive link in Header/Footer

---

#### **NotFound.tsx**
- 404 error page
- Link back to home

---

## Styling System

### CSS Variables (src/index.css)
```css
--bg: #0a0b0a           /* Main background */
--paper: #e4e3de        /* Primary text */
--muted: #9b9a94        /* Secondary text */
--faint: #6a6964        /* Tertiary text */
--accent: #c8ff3d       /* Brand green */
--accent-soft: #c8ff3d/8 /* Accent tint */
--line: #232420         /* Border color */
--line-strong: #393935  /* Strong border */
--header-h: 76px        /* Header height */
```

### Typography
- **Display Font:** Custom font for headings
- **Body Font:** System font stack
- **Mono Font:** Monospace for labels/code

### Utility Classes (Tailwind-based)
```css
.page-shell       /* Max-width container with padding */
.section          /* Vertical spacing for sections */
.section-sm       /* Smaller vertical spacing */
.btn              /* Button base styles */
.btn-primary      /* Primary button variant */
.link-arrow       /* Link with arrow icon */
.nav-link         /* Navigation link styles */
.tag              /* Skill/tech tag */
.index-number     /* Numbered index label */
.body-copy        /* Styled paragraph text */
```

### Responsive Breakpoints
```
sm: 640px
md: 768px
lg: 1024px
xl: 1280px
```

---

## Build & Development

### Scripts (package.json)
```bash
npm run dev      # Start Vite dev server (port 5173)
npm run build    # TypeScript check + production build
npm run preview  # Preview production build
```

### Development Server
- **Port:** 5173 (default Vite)
- **Hot Module Replacement:** Enabled
- **TypeScript Checking:** On build only (not in dev)

### Build Process
1. TypeScript compilation check (`tsc -b`)
2. Vite bundle with Rolldown
3. Code splitting (React, Motion, Icons)
4. Output to `dist/` directory

### Production Build Output
```
dist/
├── index.html
├── assets/
│   ├── index-[hash].css         (~50KB)
│   ├── index-[hash].js          (~145KB)
│   ├── react-[hash].js          (~257KB)
│   ├── motion-[hash].js         (~153KB)
│   ├── [page]-[hash].js         (lazy chunks)
│   └── ...
```

### Environment
- **Node Version:** ^20.19.0 || >=22.12.0
- **Package Manager:** npm (no lockfile version specified)

---

## Recent Changes

### January 2025 - Resume Link Update
**Changed:** Resume button in Header.tsx  
**From:** Router link to `/resume`  
**To:** External Google Drive link  
**Link:** `https://drive.google.com/file/d/1RjUNMxsz1678Aph0hsjJZ2Ttjzv4d-fE/view?usp=sharing`  
**Files Modified:**
- `src/components/Header.tsx` (desktop + mobile resume buttons)
- `src/components/Footer.tsx` (footer resume link)

---

### January 2025 - Particles Background Integration
**Added:** Global particle background effect  
**Component:** `src/components/Particles.tsx` + `Particles.css`  
**Integration:** App.tsx (global, all pages)  
**Technology:** WebGL2 vertex/fragment shaders  
**Features:**
- 200 particles with parallax hover effect
- Brand colors: #c8ff3d, #7f8879, #9b8cff
- Click burst interactions
- Performance optimized

**Files Created:**
- `src/components/Particles.tsx` (45KB)
- `src/components/Particles.css` (288 bytes)

**Files Modified:**
- `src/App.tsx` (added particle layer)

---

## Common Tasks

### 1. Add a New Project
**File:** `src/data/projects.ts`

1. Add new project object to `projects` array
2. Set `featured: true` if it should appear in featured section
3. Create matching visual in `ProjectVisual.tsx` if custom visual needed
4. Project automatically appears on:
   - `/projects` (index page)
   - `/projects/:slug` (detail page, if slug matches)

**Required Fields:**
```typescript
{
  slug: 'unique-slug',
  name: 'Project Name',
  featured: true,  // or false
  // ... all other Project type fields
}
```

---

### 2. Update Profile Information
**File:** `src/data/site.ts`

**Profile Details:** Edit `profile` object  
**Experience:** Edit `experience` array  
**Skills:** Edit `skillCategories` array  
**Certifications:** Add to `certifications` array  

**Auto-Updates Pages:**
- Changes propagate automatically to all pages using that data

---

### 3. Add a New Page
1. Create component in `src/pages/[PageName].tsx`
2. Add route in `src/App.tsx`:
   ```typescript
   const PageName = lazy(() => import('./pages/PageName'))
   // ...
   <Route path="/page-url" element={<PageName />} />
   ```
3. Add navigation link in `src/components/Header.tsx`:
   ```typescript
   { label: 'Page Name', to: '/page-url' }
   ```

---

### 4. Modify Particle Effect
**File:** `src/App.tsx`

**Location:** Global particle container div  
**Adjustable Props:**
- `particleColors`: Array of hex colors
- `particleCount`: 1-20000 (default 200)
- `speed`: Animation speed (default 0.15)
- `opacity`: 0-1 (default 0.8)
- `hoverEffect`: 'parallax' | 'repel' | 'attract'
- `glow`, `twinkle`: 0-1 intensity

**Example:**
```tsx
<Particles
  particleColors={['#ff0000', '#00ff00']}
  particleCount={300}
  speed={0.2}
  opacity={0.5}
/>
```

---

### 5. Change Brand Colors
**File:** `src/index.css`

**Primary Colors:**
```css
--accent: #c8ff3d;      /* Brand green */
--accent-soft: #c8ff3d/8;
```

**Also Update:**
- `src/App.tsx`: Particle colors array
- Any hardcoded color references in components

---

### 6. Add External Links
**Profile Links:** Edit `site.ts` → `profile.links`  
**Project Links:** Edit `projects.ts` → `project.links`  
**Social Links:** Already in Footer.tsx (uses profile.links)

---

### 7. Deploy
1. Build: `npm run build`
2. Deploy `dist/` folder to hosting service
3. Recommended: Vercel, Netlify, or static hosting

**Environment Variables:** None currently used  
**API Keys:** None currently used

---

## Component Dependencies Map

```
App.tsx
├── Header.tsx
├── Footer.tsx
├── Particles.tsx
│   └── Particles.css
└── Pages (lazy-loaded)
    ├── Home.tsx
    │   ├── Reveal.tsx
    │   ├── SectionHeading.tsx
    │   └── ProjectVisual.tsx
    ├── About.tsx
    │   ├── PageHeader.tsx
    │   └── Reveal.tsx
    ├── Experience.tsx
    │   ├── PageHeader.tsx
    │   └── Reveal.tsx
    ├── Projects.tsx
    │   ├── PageHeader.tsx
    │   ├── ProjectVisual.tsx
    │   ├── Reveal.tsx
    │   ├── SectionHeading.tsx
    │   └── BrandIcons.tsx
    ├── ProjectCaseStudy.tsx
    │   ├── PageHeader.tsx
    │   ├── ArchitectureDiagram.tsx
    │   └── BrandIcons.tsx
    ├── Skills.tsx
    │   ├── PageHeader.tsx
    │   └── Reveal.tsx
    ├── Engineering.tsx
    │   ├── PageHeader.tsx
    │   └── Reveal.tsx
    ├── Certifications.tsx
    │   ├── PageHeader.tsx
    │   └── Reveal.tsx
    ├── Contact.tsx
    │   ├── PageHeader.tsx
    │   └── BrandIcons.tsx
    └── NotFound.tsx
        └── Logo.tsx
```

---

## Data Flow

```
site.ts → Pages
├── profile → About, Contact, Footer, Home
├── experience → Experience
├── skillCategories → Skills
├── certifications → Certifications
├── engineering → Engineering
├── philosophy → About
└── homeIntro → Home

projects.ts → Pages
├── projects → Projects, ProjectCaseStudy
├── featuredProjects → Projects, Home
└── otherProjects → Projects
```

---

## Important Notes

### No Backend
- **Static site** - all data in TypeScript files
- Contact form is UI only (no submission handler)
- Resume hosted externally (Google Drive)

### Browser Requirements
- **WebGL2** support required for particles
- Modern evergreen browser (Chrome, Firefox, Safari, Edge)
- Graceful degradation: particles won't break site if WebGL unavailable

### Performance Considerations
- **Lazy loading** for all route pages
- **Code splitting** for vendor chunks
- **IntersectionObserver** for animations and particles
- Particles pause when not visible

### Accessibility
- Keyboard navigation supported
- Skip-to-content link
- Semantic HTML
- ARIA labels where appropriate
- Focus management in mobile menu

---

## Quick Reference

### Key Files to Update
| Task | File(s) |
|------|---------|
| Add project | `src/data/projects.ts` |
| Update bio/experience | `src/data/site.ts` |
| Add certification | `src/data/site.ts` → certifications |
| Change colors | `src/index.css` |
| Modify navigation | `src/components/Header.tsx` |
| Adjust particles | `src/App.tsx` |
| Add page | `src/pages/[Name].tsx` + `src/App.tsx` |

### External Links
| Item | Current URL |
|------|-------------|
| Resume | `https://drive.google.com/file/d/1RjUNMxsz1678Aph0hsjJZ2Ttjzv4d-fE/view?usp=sharing` |
| GitHub | `https://github.com/deepakgitproject` |
| LinkedIn | `https://www.linkedin.com/in/deepak-yadav-950aab202/` |
| Email | `deepakyadav03917@gmail.com` |

### Dev Commands
```bash
npm run dev        # Start dev server (http://localhost:5173)
npm run build      # Production build
npm run preview    # Test production build locally
```

---

## For New AI Assistants

When starting a new chat about this project:

1. **Read this file first** - it contains the complete project map
2. **Check these files for details:**
   - `src/data/site.ts` - All profile/content data
   - `src/data/projects.ts` - All project data
   - `src/App.tsx` - Routing and global structure
3. **Don't assume** - this is a static site with no backend
4. **Brand colors** are in CSS variables and particle config
5. **All pages** use data from the two data files above
6. **Resume** is external (Google Drive), not a route

**Most Common Tasks:**
- Adding/editing projects → `projects.ts`
- Updating profile/skills → `site.ts`
- Changing particles → `App.tsx`
- Modifying navigation → `Header.tsx`

---

**End of Handoff Document**  
*This document serves as a complete reference for understanding and working with the portfolio codebase. Keep it updated as the project evolves.*
