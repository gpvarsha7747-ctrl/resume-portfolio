You are an expert Frontend Architect specializing in production-ready Next.js (App Router, TypeScript, Tailwind CSS) architectures. 

I have initialized a clean Next.js project using the standard configuration. I need you to build a highly modular, multi-page portfolio website adhering strictly to the following advanced architectural principles:

### 1. File Tree & Component Architecture
Organize the project using an atomic "Micro-Component" approach combined with a clean visual tree layout:
- **Global Components (`/components/global/`)**: Reusable UI primitives across the entire application (e.g., MainLayout, Navbar, Footer, CustomButton, ThemeProvider).
- **Feature Micro-Components (`/components/portfolio/`, `/components/about/`, etc.)**: Isolated, fine-grained UI fragments dedicated to specific page sections (e.g., ProjectCard, SkillBadge, TimelineNode).
- **Tree-Driven Layout**: Pages in the `/app` directory should act strictly as orchestrators, importing micro-components and passing structured data down the tree.

### 2. Robust State Pipeline & Local Storage Hydration
Implement a unified, data-driven state management pipeline without installing external boilerplate libraries:
- Create a data layer file at `/data/portfolioData.ts` containing the structural data for the site (personal profile info, projects array, skills taxonomy, timeline items).
- Design a native React Context/Reducer provider (`/context/PortfolioContext.tsx`) or custom hook pipeline that hydrates its initial state from `/data/portfolioData.ts`.
- **LocalStorage Integration**: Integrate local storage synchronization seamlessly into the state pipeline. For example, use it to persist user-triggered states (like a user-bookmarked/starred project feature, a contact form draft, or custom workspace settings) to local storage. Ensure the hydration logic fully accounts for Next.js SSR hydration mismatches (safely executing client-side only after mounting).

### 3. Design Token System & Custom Palette
Do not use standard out-of-the-box Tailwind grays. Implement a premium, modern design token system inside `tailwind.config.ts`:
- **Color Palette System**: Define a cohesive, luxury tech color palette using semantic tokens:
  - `brand-primary`: Deep Slate / Ink Midnight (#0F172A)
  - `brand-accent`: Muted Premium Emerald or Electric Indigo
  - `surface-base`, `surface-card`, `surface-overlay`
  - `text-primary`, `text-secondary`, `text-muted`
- **Typography**: Configure sharp, legible type tokens using modern sans-serif fonts (e.g., Inter, Geist, or SF Pro stacks). Establish clear UX heading scales:
  - `h1`: Bold, fluid tracking-tight (e.g., text-4xl md:text-6xl)
  - `h2`: Clean section headings (e.g., text-2xl md:text-3xl)
  - `body`: Optimized for technical readability with line heights set to `leading-relaxed`.
- **Card Sizing**: Enforce a strict card token system using uniform aspect ratios, modern boundary shadows (`shadow-sm`, `hover:shadow-md`), smooth transitions, and uniform padded padding tokens (`p-6`).

### 4. Navigation & Multi-Page UX
Structure the portfolio across multiple core pages with seamless transitions:
- `/` (Home): Dynamic hero with high-converting UX headings, short value proposition, featured highlights.
- `/projects` (Projects): A grid of interactive project cards utilizing your micro-components and reading from the context state.
- `/about` (About): Professional trajectory timeline and categorized technical skillset blocks.
- **Navigation UX**: Build a highly responsive Navbar with global fixed layouts, fluid indicator underlines for active pages, and mobile-responsive drawer states.

Please generate the file layout blueprints, the global Tailwind configurations, the data hydration/local storage pipeline, and the primary structural files step-by-step. Keep everything cleanly typed in TypeScript.