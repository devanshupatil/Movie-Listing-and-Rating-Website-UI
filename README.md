# Stellar Cinema - Movie Listing and Rating UI

A premium, highly interactive movie listing and rating website built with Vanilla HTML, JavaScript, and Tailwind CSS. This project focuses on UI/UX design, modern aesthetics (Dark Glassmorphism), and dynamic interactivity.

## Features Let Us Keep You Entertained
- **Premium UI/UX**: Dark mode by default, utilizing a sleek glassmorphism aesthetic with vibrant purple accents.
- **Dynamic Movie Data**: A rich mock dataset powers the application, making it fully functional out of the box.
- **Search & Filter**: Real-time client-side search by title, and filtering by genre and release year, handled through state management.
- **Interactive Rating System**: 5-star rating widget with hover effects that dynamically updates local storage and visually reflects the user's interaction.
- **Responsive Layout**: Advanced CSS Grid ensures the movie cards adapt beautifully across mobile, tablet, and desktop viewports.
- **Detailed Modal**: Click any movie card to reveal a large, animated, translucent modal showing cast, synopsis, and personalized ratings.

## Tech Stack
- **HTML5**: Semantic markup structuring the application.
- **CSS3 / Tailwind CSS (v3)**: Utility-first CSS framework handling all styling, animations, and responsive breaks.
- **Vanilla JavaScript (ES6 Modules)**: Complete state management and atomic DOM rendering architecture.
- **Build Tool**: Vite, for blazing-fast development server and module bundling.
- **Icons**: Phosphor Icons.

## Project Structure
\`\`\`text
├── index.html        # Main HTML structure
├── style.css         # Global Tailwind directives
├── tailwind.config.js# Tailwind theme and plugin config
├── js/
│   ├── main.js       # App orchestrator and event listeners
│   ├── data.js       # Mock movie database
│   ├── ui.js         # UI rendering functions (templating)
│   └── state.js      # Global state container and filtering logic
\`\`\`

## How to Run Locally

1. **Install Dependencies**:
   \`\`\`bash
   npm install
   \`\`\`

2. **Start the Development Server**:
   \`\`\`bash
   npm run dev
   \`\`\`

3. **View in Browser**:
   Open the URL provided in the terminal (usually `http://localhost:5173/`).

4. **Build for Production**:
   \`\`\`bash
   npm run build
   \`\`\`
   The production ready files will be generated in the `dist` directory.

## Deployment
This project is Vite-based and can easily be deployed to platforms like **GitHub Pages**, **Netlify**, or **Vercel** by simply pointing the build command to `npm run build` and the output directory to `dist`.
# Movie-Listing-and-Rating-Website-UI
