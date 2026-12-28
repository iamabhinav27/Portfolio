# Abhinav — Developer Portfolio (React + Vite)

This project migrates your exact portfolio prototype into a clean, modular **React + Vite** architecture—preserving the exact visual design, Day/Night animations, pixel walker, `about_abhinav.js` code card, GitHub/LeetCode heatmaps, and `Race With Abhinav` canvas game modal.

## Fixes Included
- **Fixed blank/invisible sections below the hero:** Every section now uses a reliable React `useScrollReveal` hook with an immediate viewport check and fallback so sections are never stuck at `opacity: 0`.
- **Clean modular structure:** Styles are split into `src/styles/`, data into `src/data/`, and sections into `src/components/`.
- **Contact links updated:** LinkedIn and email point to your live profiles.

## How to Run in VS Code
1. Extract this ZIP and open the `abhinav-portfolio-react` folder in VS Code.
2. Open a terminal in VS Code (`Ctrl + ~` or `` Ctrl + ` ``).
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Click the local URL printed in the terminal (e.g., `http://localhost:5173`).

## Build for Deployment
```bash
npm run build
```
The production-ready static files will be generated inside the `dist/` folder.
