# SHASHANK TRIPATHI — Cinematic Anime Portfolio
### Next.js 14 · TypeScript · Tailwind · Framer Motion · GSAP · Three.js

---

## ✨ Features
- **Three.js Excalibur** — 3000 particles assemble into a glowing sword with shader glow, energy rings, and a slash dismiss animation
- **Framer Motion** throughout — clip-path reveals, stagger entrances, card hover expansion
- **GSAP + ScrollTrigger** — scrub animations, parallax, explosive MAPPA-style card entrances
- **Lenis smooth scroll** — inertia-based scrolling synced with GSAP
- **Particle hero** canvas with mouse repulsion
- **System scan UI** for skills section
- **Artemis II rocket trajectory** canvas animation in contact section
- **3D tilt** on cards, **magnetic buttons**, **trailing cursor**
- Cinematic grain overlay + radial vignette
- Fully responsive · 60fps target

---

## 🗂 Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout with fonts
│   └── page.tsx            # Main page (assembles all sections)
├── components/
│   ├── three/
│   │   └── ExcaliburScene.tsx   # Three.js sword (lazy loaded)
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Research.tsx
│   │   ├── Skills.tsx
│   │   ├── Timeline.tsx
│   │   ├── Contact.tsx
│   │   └── Footer.tsx
│   └── ui/
│       ├── Cursor.tsx
│       ├── Navbar.tsx
│       ├── ScrollProgress.tsx
│       └── SectionDivider.tsx
├── hooks/
│   ├── useLenis.ts         # Lenis smooth scroll + GSAP sync
│   └── useGSAP.ts          # GSAP helper hook
└── styles/
    └── globals.css         # Tailwind + custom CSS
```

---

## 🚀 Setup & Run (Step by Step)

### Prerequisites
- **Node.js 18+** — download from nodejs.org
- **npm** (comes with Node.js)
- **Git** — download from git-scm.com

---

### Step 1 — Extract the ZIP
Unzip `nexfolio.zip` anywhere on your computer.

```bash
# Navigate into the folder
cd nexfolio
```

---

### Step 2 — Install Dependencies

```bash
npm install
```

This installs: Next.js, Three.js, GSAP, Framer Motion, Lenis, Tailwind, TypeScript.
Takes ~1-2 minutes.

---

### Step 3 — Run Development Server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

---

### Step 4 — Build for Production

```bash
npm run build
npm start
```

---

## 🌐 Deploy to Vercel (Recommended)

### Option A — Via GitHub (Best)

1. Push the folder to a GitHub repo:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
git push -u origin main
```

2. Go to **vercel.com** → New Project → Import your GitHub repo
3. Framework: **Next.js** (auto-detected)
4. Click **Deploy** — done in ~90 seconds ✅

### Option B — Via Vercel CLI

```bash
npm install -g vercel
vercel
# Follow prompts — auto deploys
```

---

## 🔧 Customization

### Update your data
All content is in the section components under `src/components/sections/`.

- **Hero text** → `Hero.tsx` (lines with name, title, chips)
- **About text** → `About.tsx` (facts array, paragraphs)
- **Research** → `Research.tsx` (research array)
- **Skills** → `Skills.tsx` (cats array + tools array)
- **Timeline** → `Timeline.tsx` (events array)
- **Contact links** → `Contact.tsx` (links array)

### Change the color palette
Edit `src/styles/globals.css` `:root` variables:
```css
--purple:  #9b5de5;   /* Main accent */
--blue:    #4cc9f0;   /* Secondary */
--cyan:    #00f5ff;   /* Tertiary */
--gold:    #f0a500;   /* Highlight */
```
And `tailwind.config.ts` colors section.

### Adjust Excalibur timing
In `ExcaliburScene.tsx`, find the GSAP timeline (`const tl = gsap.timeline(...)`)
and adjust the duration/delay values.

---

## ⚡ Performance Notes

- Three.js is **lazy loaded** via `next/dynamic` — doesn't block page
- GSAP + Lenis are imported **async** — no render blocking
- All heavy animations respect `prefers-reduced-motion` via Framer Motion
- Target: **60fps** on modern hardware

---

## 🎨 Fonts Used
- **Cinzel** — Hero name, section headings, logos (Google Fonts)
- **Rajdhani** — Body text (Google Fonts)
- **Share Tech Mono** — Labels, badges, nav (Google Fonts)

---

## 📦 Key Dependencies
| Package | Version | Purpose |
|---------|---------|---------|
| next | 14.2.3 | React framework |
| three | ^0.165.0 | 3D Excalibur sword |
| gsap | ^3.12.5 | ScrollTrigger animations |
| framer-motion | ^11.2.10 | UI animations |
| @studio-freight/lenis | ^1.0.42 | Smooth scroll |
| tailwindcss | ^3.4.4 | Styling |

---

Built with 🗡️ for Shashank Tripathi — RGIPT + IIT Madras, 2025
