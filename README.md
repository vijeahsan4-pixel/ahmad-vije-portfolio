# Ahmad Vije Ahsan — Interactive React Portfolio

Personal portfolio for **Ahmad Vije Ahsan (IT Hospitality Support)** built with **Vite + React 18 + Tailwind CSS + Framer Motion + Lucide React**.

## Features
- Dark obsidian & vibrant orange (`#121212` / `#1B1B1B` / `#FD6F00`) visual identity matching the reference layout
- **Apple-style cursive `"hello"` welcome intro** (`Framer Motion` SVG path drawing, tap/Esc to skip, replayable via `Ctrl+K`)
- **Command Palette (`Ctrl+K` / `⌘K`)** to search sections, projects, switch `EN / ID` language, copy email, preview CV, or replay intro
- **Interactive IT Ops Terminal (`vije@hotel-ops:~`)** with clickable quick commands and live CLI input
- **Filterable Tech Stack & Portfolio** with live search, `layoutId` spring tabs, and animated reflow
- **Interactive Case-Study Modal** with tabs (`Overview`, `Highlights`, `Architecture`), Prev/Next arrow keys, and mobile drag-to-dismiss bottom sheet
- **Mobile-first UI** with floating 5-tab bottom dock, safe-area padding, horizontal snap skill rings, and touch-friendly buttons
- **Print-ready CV Modal**, **EN / ID bilingual toggle**, **FormSubmit AJAX contact form** with smart Gmail/mailto fallback

## How to Run Locally

1. Install **Node.js LTS** from https://nodejs.org/
2. Open PowerShell inside this folder:
   ```powershell
   npm install
   npm run dev
   ```
3. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Production Build
```powershell
npm run build
npm run preview
```
The output bundle in `dist/` can be deployed directly to Vercel, Netlify, or GitHub Pages.
