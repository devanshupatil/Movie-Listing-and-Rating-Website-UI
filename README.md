<div align="center">
  <img src="assets/demo.webp" alt="Stellar Cinema Animated Demo" width="100%" style="border-radius: 12px; box-shadow: 0 4px 30px rgba(0,0,0,0.5);">

  <br />
  <br />

  # 🎬 Stellar Cinema
  
  **A premium, highly interactive movie listing and rating UI built with Vanilla JavaScript and Tailwind CSS.**
  <br />
  <br />

  [![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)](#)
  [![TailwindCSS](https://img.shields.io/badge/tailwindcss-%2338B2AC.svg?style=for-the-badge&logo=tailwind-css&logoColor=white)](#)
  [![JavaScript](https://img.shields.io/badge/javascript-%23323330.svg?style=for-the-badge&logo=javascript&logoColor=%23F7DF1E)](#)
  [![HTML5](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)](#)

  <br />
  <p align="center">
    <a href="#sparkles-features">Features</a> •
    <a href="#rocket-quick-start">Quick Start</a> •
    <a href="#file_folder-project-structure">Project Structure</a>
  </p>
</div>

---

## ✨ Features

- **🌈 Premium UI/UX**: Dark mode by default, utilizing a sleek **Glassmorphism** aesthetic with vibrant purple accents.
- **⚡ Dynamic Reactivity**: A custom JS pub/sub state manager for instant, client-side searching and filtering.
- **⭐ Interactive Rating System**: 5-star rating widget featuring glowing hover effects that dynamically updates local storage.
- **📱 Fluid Responsiveness**: Advanced CSS Grid ensures the movie cards adapt beautifully across mobile, tablet, and desktop viewports.
- **🎥 Immersive Modal**: Click any movie card to reveal a large, animated, translucent modal showing cast, synopsis, and personalized ratings.

<br />

## 🚀 Quick Start

Get the project running on your local machine in seconds.

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm run dev
```
> Open `http://localhost:5173/` in your browser to view the application!

### 3. Build for Production
```bash
npm run build
```
> Production-ready minified files will be generated in the `dist/` directory.

<br />

## 📁 Project Structure

```text
├── 📄 index.html        # Main HTML layout & structure
├── 🎨 style.css         # Global Tailwind directives & custom scrollbars
├── ⚙️ tailwind.config.js# Tailwind theme, fonts, and colors config
├── 📂 assets/           # Application media (animated demos, images)
└── 📂 js/
    ├── 🧩 main.js       # App orchestrator & DOM event listeners
    ├── 💾 data.js       # Rich mock movie database
    ├── 🖼️ ui.js         # Component template rendering logic
    └── 🧠 state.js      # Global state container & reactivity
```

<br />

## 🌐 Deployment
This project uses **Vite** and can be easily deployed to platforms like GitHub Pages, Netlify, or Vercel. 
Simply point your build command to `npm run build` and serve the `dist` directory!

---

<div align="center">
  <p>Built with ❤️ and Vanilla JS</p>
</div>
