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
│   └── sections/         # Home page sections (Hero, Technologies, Services, etc.)
├── lib/                  # Utilities & Data modules
│   ├── firebase.ts       # Firebase config & integration
│   └── techData.ts       # Interactive technology data & information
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
