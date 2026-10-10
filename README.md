# 🚀 Arrow Tech — Enterprise Technology Solutions (Next.js)

Arrow Tech is a modern, high-performance web application built with **Next.js 15**, **React 19**, and **TypeScript**.

## 📁 Project Structure

```
arrow_tech/
├── app/                  # Next.js App Router pages & layouts
│   ├── admin/            # Admin dashboard page (/admin)
│   ├── careers/          # Careers page (/careers)
│   ├── layout.tsx        # Root layout with font and metadata configuration
│   ├── page.tsx          # Home page (/ )
│   ├── not-found.tsx     # Custom 404 page
│   └── globals.css       # Global styles and design tokens
├── components/           # Reusable React components & page sections
│   ├── Navbar.tsx        # Navigation header component
│   ├── ThemeToggle.tsx   # Light/dark mode toggle
│   ├── sections/         # Home page sections (Hero, Technologies, Services, etc.)
│   ├── admin/            # Admin app: AdminShell (sidebar, drawer, breadcrumbs), DataTable, LoginScreen, tab config
│   └── ui/               # Design-system primitives (Icon, Field, Alert, Dialog, Toast, Breadcrumbs, PageHeader, SectionHeader, Brand)
├── lib/                  # Utilities & Data modules
│   ├── firebase.ts       # Firebase config & integration
│   ├── techData.ts       # Interactive technology data & information
│   └── validation.ts     # Shared form validation helpers
├── public/               # Static public assets (logos, icons)
├── package.json          # Project dependencies and scripts
└── tsconfig.json         # TypeScript configuration
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Library**: [React 19](https://react.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Backend / Database Integration**: [Firebase](https://firebase.google.com/)
- **Icons**: Devicon & Custom SVG Icons

## 🎨 Design System

All styling lives in `app/globals.css`, organised as tokens, base, layout, components, site sections, admin, and responsive rules.

- **Tokens**: colours, type scale, 4px spacing scale, radii, and shadows are CSS custom properties on `:root`. Dark theme overrides them under `[data-theme="dark"]`. Use tokens instead of hard-coded values.
- **Type**: Geist for text and UI, Geist Mono for eyebrows, labels, and numerals (both loaded through `next/font/google` in `app/layout.tsx`).
- **Motion**: `ScrollReveal` fades `data-reveal` elements in with a blur, `Spotlight` drives the cursor glow on `data-spotlight` cards, the technology marquee and hero aurora are CSS animations. All of it is disabled for `prefers-reduced-motion`.
- **Colour**: neutral surfaces with the brand orange as a restrained accent. Use `--accent-text` for orange text on light surfaces, because `--accent` only meets contrast for large text and fills.
- **Components**: `.btn` (+ `-primary`, `-secondary`, `-ghost`, `-danger`, `-sm`, `-lg`), `.icon-btn`, `.card`, `.input`, `.field`, `.choice`, `.alert`, `.badge`, `.dialog`, `.toast`, `.data-table`, `.skeleton`, `.empty-state`.
- **React primitives** in `components/ui/`: `Field` wires labels, hints, and errors to a control. `Dialog` wraps the native `<dialog>` for focus trapping. `Icon` is the single inline SVG icon set.
- **Admin shell**: `AdminShell` provides a collapsible sidebar (state saved in `localStorage`), an off-canvas drawer below 960px with focus handling, and breadcrumbs. `DataTable` adds sortable columns, row selection, paging, and a card layout when its container is under 900px. Sections are configured in `components/admin/tabs.tsx`.
- **Breakpoints**: 1100px, 960px (navigation collapses, layouts stack), and 640px (single column, 44px touch targets).

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

### 3. Build for Production
```bash
npm run build
npm run start
```
