# ChessDesk — 3D Browser Chess

A fast, zero-download 3D chess web app built with **Three.js**, **WebGL**, and a full **FIDE-rules chess engine** with alpha-beta AI, Pass & Play, and tactical puzzles. Designed to load in one click across Chrome, Firefox, and Safari—including school PCs and Chromebooks.

## Features
- **3D Staunton Board & Optical Materials**: Sculpted 3D pieces with 5 selectable finishes (**Used Wood**, **Semi-Rusted Metal**, **Refractive Crystal Glass** with Snell's law + RGB chromatic dispersion, **Royal Porcelain**, and **Carved Stone**) and 4 board themes (**Obsidian**, **Walnut**, **Marble**, **Neon**).
- **Dynamic 3D Sanctuary Backdrop**: Rotating sky dome with aurora ribbons, starfield, and Dark/Light UI theme switching.
- **Full FIDE Engine & AI**: Castling, en passant, pawn promotion, 3-fold repetition, 50-move rule, opening-book alpha-beta AI (`Casual / Club / Master / GM`), Pass & Play, and 6 tactical puzzles.
- **Comic Cut-Scenes & Badges**: Chess.com-style `!!` and `!?` floating badges, piece-specific hero actions with comic speech clouds, opponent-POV `"Let me cook."` zoom on `!?` moves, custom `"THE ROOOOK!"` audio (`public/assets/audio/the-rook.mp3`), and unique En Passant / Promotion quips.
- **Defeat Cinematics & Post-Game Inspection**: King fortress-collapse shatter, exact-piece Heaven soul ascension (White loses) vs. articulated obsidian-magma Hellfire hands (Black loses), situational post-match messages (including stalemate trash-talk vs. close-call relief), and full interactive Move History replay (`⏮ ◀ ▶ ⏭`).

## Project Structure
```text
chessdesk-web/
├── index.html                      # Entry point + SEO/OG metadata
├── src/
│   ├── styles/main.css             # Theme tokens, Light/Dark modes, HUD & comic UI
│   └── js/app.js                   # FIDE engine, AI, Three.js 3D renderer, shaders & FX
├── public/
│   └── assets/audio/the-rook.mp3   # Custom Rook hype audio clip
├── .github/workflows/deploy.yml    # Auto-deploy to GitHub Pages
├── vercel.json                     # Vercel config & asset caching
├── netlify.toml                    # Netlify config & asset caching
├── package.json
└── LICENSE
```

## Run Locally
```bash
npm run dev
# Opens at http://localhost:5173
```
*(Or open with VS Code Live Server / `python3 -m http.server 5173`.)*

## Deploy Live in 60 Seconds
### Option 1: GitHub Pages (Free, automatic via included workflow)
```bash
git init
git add .
git commit -m "Initial commit: ChessDesk 3D"
git branch -M main
git remote add origin https://github.com/<your-username>/chessdesk.git
git push -u origin main
```
Then in your GitHub repo go to **Settings → Pages → Source → GitHub Actions**. Your site goes live automatically at `https://<your-username>.github.io/chessdesk/`.

### Option 2: Vercel (Recommended for custom domains)
```bash
npx vercel --prod
```
Or import your GitHub repo at [vercel.com/new](https://vercel.com/new) — zero build configuration required.

### Option 3: Netlify
Drag and drop the `chessdesk-web/` folder onto [app.netlify.com/drop](https://app.netlify.com/drop), or connect your GitHub repo.
