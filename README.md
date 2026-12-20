# ✨ LUMORA — The Living Planet

> A little world full of wonder. A magical interactive adventure where every crystal brings a forgotten world back to life.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Visit%20LUMORA-19A77A?style=for-the-badge)](https://lumora-living-planet.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16.5.3-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.3.1-61DAFB?style=for-the-badge&logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)

## 🌍 Overview

LUMORA — The Living Planet is an interactive fantasy-world experience built around exploration, discovery, and restoration.

Somewhere beyond the stars, a forgotten magical island is waiting to awaken. Players explore the world, discover five hidden crystals, meet Lumi — a tiny magical guardian — and restore the island's lost energy.

The experience combines an atmospheric visual environment, interactive gameplay, character animations, sound effects, and a responsive interface to create a small magical adventure.

## 🚀 Live Experience

Play LUMORA:  
https://lumora-living-planet.vercel.app/

GitHub Repository:  
https://github.com/kishan-kumar-dev/lumora-living-planet

## ✨ Features

### 🌌 Magical World
- Atmospheric fantasy environment.
- Floating island with a magical castle.
- Glowing moon, aurora effects, and stars.
- Animated ambient particles.
- Magical waterfall and nature-inspired elements.
- Responsive layout for different screen sizes.

### 💎 Interactive Crystal Collection
- Five collectible magical crystals.
- Click crystals to collect them.
- Real-time collection counter.
- Visual collection progress.
- Crystal collection notifications.
- Progress-based gameplay.

### 🧚 Meet Lumi
- Custom-designed magical guardian character.
- SVG-based character illustration.
- Natural blinking effects.
- Character expressions respond to gameplay.
- Celebration behavior when crystals are collected.
- Special appearance when the world is restored.

### 🎮 Gameplay
- Start adventure.
- Collect all five crystals.
- Track crystal energy.
- Restore the magical world.
- Pause and resume gameplay.
- Restart the adventure.
- Keyboard support using the Escape key.
- Victory celebration after restoring Lumora.

### 🔊 Sound Effects
- Crystal collection sound.
- World restoration celebration melody.
- Sound toggle.
- Reusable Web Audio API sound module.
- Graceful fallback if audio is unavailable.

### 💾 Saved Progress
- Saves collected crystals.
- Saves restoration status.
- Saves game-start status.
- Restores progress after refreshing the browser.
- Handles unavailable or invalid local storage data.

### 📱 Responsive Experience
- Desktop layout.
- Tablet layout.
- Mobile-friendly sections.
- Responsive navigation and gameplay interface.
- Reduced-motion support.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | React framework |
| React 19 | UI development |
| TypeScript | Type safety |
| Tailwind CSS 4 | Styling foundation |
| CSS3 | Custom animations and visual effects |
| SVG | Custom Lumi character |
| Web Audio API | Sound effects |
| Local Storage | Save game progress |
| Git & GitHub | Version control |
| Vercel | Deployment |

## 📂 Project Structure

```text
lumora/
│
├── public/
│   └── images/
│       └── lumi-concept.png
│
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   │
│   ├── components/
│   │   └── lumi-character.tsx
│   │
│   └── lib/
│       └── sounds.ts
│
├── .gitignore
├── eslint.config.mjs
├── next.config.ts
├── package-lock.json
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run LUMORA locally.

### 1. Clone the repository

```bash
git clone https://github.com/kishan-kumar-dev/lumora-living-planet.git
```

### 2. Navigate to the project

```bash
cd lumora-living-planet
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

### 5. Open in your browser

Visit:

```text
http://localhost:3000
```

## 🧪 Production Build

Check TypeScript:

```bash
npx tsc --noEmit
```

Create an optimized production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

## 🎯 How to Play

1. Open the LUMORA experience.
2. Click Start adventure.
3. Explore the floating island.
4. Find and click all five magical crystals.
5. Watch your crystal energy progress increase.
6. Once all five crystals are collected, click Restore the world.
7. Enjoy the restoration celebration!

Keyboard shortcut: Press `Escape` to pause or resume your adventure.

## 🎨 Design Philosophy

LUMORA is designed around the feeling of discovering a tiny magical world.

The visual direction uses:

- Deep midnight green and blue backgrounds.
- Emerald-inspired nature elements.
- Glowing cyan water.
- Golden magical highlights.
- Soft ambient lighting.
- Elegant typography.
- Gentle motion and atmospheric effects.

The goal is to create a peaceful, welcoming, and memorable interactive experience.

## 🌱 Future Improvements

Potential future enhancements include:

- Integration of a genuine Rive-powered character animation.
- Interactive Rive state machines.
- More magical environments and islands.
- Additional quests and collectible items.
- New character expressions and interactions.
- More sound and ambient music options.
- Expanded gameplay and exploration.

## 📌 Project Status

Current status: Developed and deployed.

The current experience uses React, TypeScript, CSS, and SVG for its interface, character, and interactions.

A Rive animation asset and Rive Editor integration are not included in the current implementation.

## 👨‍💻 Developer

Kishan Modi

Full Stack Developer | React.js | Next.js | TypeScript | Node.js

- GitHub: https://github.com/kishan-kumar-dev
- Portfolio: https://kishan-modi-portfolio.vercel.app/

## 📄 License

This project is currently provided for demonstration and portfolio purposes. No open-source license has been specified.

---

<p align="center">
  <strong>✨ LUMORA — A little world full of wonder. ✨</strong>
  <br />
  Made with creativity and code.
</p>