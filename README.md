# zhan.codes | Portfolio

A sharp, bold, and boxy neo-brutalist portfolio website built for showcasing web development projects, design capabilities, and hand-coded applications natively in Malaysia.

## ⚙️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) (Arbitrary custom theme compilation)
- **UI Components**: [Shadcn/UI](https://ui.shadcn.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/) & Hardware-accelerated CSS Keyframes
- **Icons**: [Lucide React](https://lucide.dev/) & raw custom SVGs
- **Typography**: [Poppins](https://fonts.google.com/specimen/Poppins) (Google Fonts)

## 🎨 Design System

This project strictly utilizes a **Neo-Brutalist Aesthetic**. This means prioritizing function and brutal visual structures over modern sleekness.
- High-contrast color palettes (Black, White, Bright Yellow/Green).
- Fixed pixel-perfect rigid borders (`border-4 border-black`).
- Heavy, non-blurred vector shadows (`shadow-[8px_8px_0_0_#000]`).
- Massive, uppercase tracking typography blocks ensuring extreme legibility.

## ✨ Features

- **Infinite Scroll Marquee**: High-performance dual-track CSS infinitely scrolling image carousels specifically mapped out to flawlessly interpolate 30 distinctive assets without boundary jumping. Fully configured with independent `group-hover:pause` intercepts.
- **Dynamic Projects Showcase**: Fetches and displays real web applications seamlessly using Next.js `<Image>` routing spanning standard DOM subpages (`/projects`). Includes an integrated Puppeteer crawler script (`capture.js`) natively configured to dump dynamic system deployment visuals.
- **Responsive Navigation**: Full mobile-hijack overlay menus operating completely detached from standard `<nav>` anchors alongside fixed-viewport floating Action/WA components bounds to user view-frames.

## 🚀 Getting Started

First, ensure dependencies are met:

```bash
npm install
```

Start the local development server utilizing Turbopack runtime:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to launch the live environment.

## 📂 Project Structure
- `/src/app/page.tsx` - Core index routing, Hero rendering, UI mapping.
- `/src/app/layout.tsx` - NextJS global bounding block embedding Global Navbar/Footers wrappers globally down the DOM tree.
- `/src/components/` - Global decoupled interactive modules.
- `/public/assets/` - Dedicated media pipeline storing raw, uncompressed crawler renders and specific static asset bounds mapped specifically by Next image compilation.
