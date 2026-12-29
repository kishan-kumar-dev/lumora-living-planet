# ✨ LUMORA — The Living Planet

> A little world full of wonder. A magical interactive adventure where every crystal brings a forgotten world back to life.

## 🌍 Overview

LUMORA — The Living Planet is an interactive fantasy-world experience built around exploration, discovery, and restoration.

Somewhere beyond the stars, a forgotten magical island is waiting to awaken. Players explore the world, discover five hidden crystals, meet Lumi — a tiny magical guardian — and restore the island's lost energy.

The experience combines atmospheric visual design, interactive gameplay, Rive-powered character animation, sound effects, and a responsive interface to create a little magical adventure.

## 🚀 Live Experience

 Play LUMORA:

[https://lumora-living-planet.vercel.app/](https://lumora-living-planet.vercel.app/)

 GitHub Repository:

[https://github.com/kishan-kumar-dev/lumora-living-planet](https://github.com/kishan-kumar-dev/lumora-living-planet)

## 🎬 Project Demo

Watch the LUMORA gameplay and project walkthrough:

[▶ Watch LUMORA — The Living Planet (Video Demo)](https://drive.google.com/file/d/1I-6Kuxf9LJ6Jus9W0KEIlBmB3Y9EF4RJ/view?usp=drive_link)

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

### 🧚 Meet Lumi — Magical Guardian

- Custom-designed magical guardian character.
- Rive-powered character asset.
- Rive artboard named `LUMI`.
- Integrated Rive state machine named `LUMI Idle`.
- Character rendered using `@rive-app/react-canvas`.
- Character celebration effects when crystals are collected.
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

| Technology             | Purpose                                    |
| ---------------------- | ------------------------------------------ |
| Next.js 16             | React framework                            |
| React 19               | UI development                             |
| TypeScript 5           | Type safety                                |
| Tailwind CSS 4         | Styling foundation                         |
| CSS3                   | Custom animations and visual effects       |
| Rive                   | Animated character asset and state machine |
| @rive-app/react-canvas | Rive integration in React                  |
| SVG                    | Custom vector graphics                     |
| Web Audio API          | Sound effects                              |
| Local Storage          | Save game progress                         |
| Git & GitHub           | Version control                            |
| Vercel                 | Deployment                                 |

## 📂 Project Structure

```text
lumora/
│
├── Create LUMI/
│   ├── AGENTS.md
│   ├── rive.yaml
│   └── scene.rml
│
├── public/
│   ├── images/
│   │   ├── lumi-concept.png
│   │   └── lumora-assets/
│   │       └── lumora-complete-artwork.png
│   │
│   └── lumi.riv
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
2. Click Start Adventure.
3. Explore the floating island.
4. Find and click all five magical crystals.
5. Watch your crystal energy progress increase.
6. Once all five crystals are collected, restore the world.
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

- More magical environments and floating islands.
- Additional quests and collectible items.
- Expanded Rive character interactions and expressions.
- More sound and ambient music options.
- Expanded gameplay and exploration.
- Additional interactive Rive animations.

## 📌 Project Status

**Current status:** Developed and deployed.

LUMORA includes an interactive five-crystal adventure, saved gameplay progress, sound effects, a responsive fantasy environment, and a Rive-powered Lumi character.

The Rive character asset is integrated into the Next.js application using `@rive-app/react-canvas`. The gameplay and crystal collection logic are managed by React.

The project is deployed on Vercel and its source code is available on GitHub.

## 👨‍💻 Developer

  Kishan Modi

Full Stack Developer | React.js | Next.js | TypeScript | Node.js

- GitHub: [https://github.com/kishan-kumar-dev](https://github.com/kishan-kumar-dev)
- Portfolio: [https://kishan-modi-portfolio.vercel.app/](https://kishan-modi-portfolio.vercel.app/)

## 📄 License

This project is currently provided for demonstration and portfolio purposes. No open-source license has been specified.

---

<p align="center">
  <strong>✨ LUMORA — A little world full of wonder. ✨</strong>
  <br />
  Made with creativity and code.
</p>
