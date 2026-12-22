# ALTON_OS // 3D Cyber Terminal Portfolio

A retro-futuristic **3D Cyber Terminal / CRT Arcade** developer portfolio built with **React**, **Vite**, and **Three.js**.

## Highlights

- **Interactive 3D CRT Monitor:** Procedural Three.js terminal housing, backlit keyboard deck, scrolling neon grid horizon, floating wireframe polyhedra, and data dust.
- **Dynamic CanvasTexture Screen:** The 3D CRT monitor updates live when switching between project cartridges (`VOLT`, `REACTIFI`, `ESSENTIALS`).
- **Floating Project Cartridges:** Active cartridges lift and glow brighter with mouse-parallax and scroll-driven camera motion.
- **Live Interactive Terminal:** Type commands (`help`, `whoami`, `experience`, `projects`, `skills`, `cert`, `socials`, `resume`, `clear`) or click quick-command chips.
- **Cartridge Bay & Inspection Modal:** Detailed architecture notes, tech stacks, repo links, and live demos for:
  - **Volt — Your Home Energy Tracker** *(Java 21, Spring Boot, Apache Kafka, InfluxDB, Keycloak, Docker)*
  - **ReactiFI.ai** *(Node.js, OpenAI API, Claude API, Figma API, MUI / Tailwind CSS)*
  - **EssentialsAI** *(React, Node.js, Express, OpenAI & Gemini SDKs, Neon Postgres, Clerk)*
- **CRT FX Toggle & Resume Download:** Toggleable scanlines overlay (`CRT ON / OFF`) and one-click PDF resume download.

## Tech Stack

- **Frontend:** React 19, Vite 6, Lucide React
- **3D Graphics:** Three.js (`CanvasTexture`, procedural lighting & geometry)
- **Styling:** Custom CSS with CSS variables, glassmorphism, and CRT scanline FX

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```text
├── public/
│   └── AltonKumarDas-Resume.pdf
├── src/
│   ├── components/
│   │   ├── CyberTerminalScene.jsx   # Procedural Three.js 3D CRT scene
│   │   └── InteractiveTerminal.jsx  # Usable retro CLI widget
│   ├── data/
│   │   └── portfolioData.js         # Profile, experience, projects, skills, cert
│   ├── styles/
│   │   └── index.css                # Cyber terminal theme & responsive layout
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── vite.config.js
```

## Author

**Alton Kumar Das** — Software Development Engineer

- GitHub: [@AestheticShelby33](https://github.com/AestheticShelby33)
- LinkedIn: [alton-kumar-das](https://www.linkedin.com/in/alton-kumar-das/)
- LeetCode: [MegaTron33](https://leetcode.com/u/MegaTron33/)
- GeeksforGeeks: [altonmartin3333](https://www.geeksforgeeks.org/profile/altonmartin3333)
- Email: `altonmartin3333@gmail.com`
