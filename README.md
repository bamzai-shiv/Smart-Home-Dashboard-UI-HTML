Smart‑Home Dashboard 🏠
A modern, responsive, vanilla HTML/CSS/JS smart‑home control panel with a collapsible sidebar, dark/light themes, device toggles, animated energy tiles, a conic‑gauge AC dial, and a CCTV preview. Everything persists with localStorage and 
runs offline in any modern browser. 

**Features** ✅

Collapsible sidebar rail with smooth transitions and ARIA states ↔️

One‑click dark/light theme switch using CSS variables 🌙☀️

AC control: circular temperature dial, +/- buttons, mode and timer 🔄🌬️

Devices grid: toggles with live active count and tile states 🔌

Energy usage tiles with small number animation ⚡

CCTV card with Live badge and play/pause button 🎥

Room chips with quick add “+” ➕

Add household avatars with prompt input 👨‍👩‍👧‍👦

State persistence via localStorage 💾

Accessible controls, keyboard focus rings, and semantic markup ♿

Fully responsive single‑page layout 📱💻

Quick start 🧭
Option A — double‑click:

Download or clone the repo.

Open index.html in a modern browser.

Option B — tiny local server:

bash
# Node users
npx serve .

# or Python 3
python -m http.server 5173

# then visit
http://localhost:5173
Folder structure 📂
text
/ (repo root)
├─ index.html          # App markup
├─ styles.css          # Dark + light themes, layout, components
├─ app.js              # Interactions, persistence, AC gauge, toggles
└─ docs/               # Place screenshots/GIFs for README
Controls & tips 🕹️
Top‑left chevron toggles the sidebar width.

Sun/Moon button switches themes.

AC +/- adjusts temperature; click Mode or Timer text to cycle.

Click any device tile to toggle; energy stats update.

“Add Room +” and “Add New +” create chips/avatars on the fly.

Tech stack 🧰
Vanilla JS (no frameworks)

CSS variables, gradients, and conic‑gauge visualization

Semantic HTML with ARIA attributes

localStorage for state

Customize 🎨
Colors: edit CSS variables in styles.css (:root and body.light).

Default state: tweak the defaults object in app.js.

Energy math: adjust per‑device deltas in app.js.

Deploy to GitHub Pages 🌐
Commit and push main.

Settings → Pages → Deploy from branch → main → root.

Wait for build and share your Pages URL.

Suggested topics 🏷️
smart-home, home-automation, iot, dashboard, vanilla-js, dark-mode, light-mode, localstorage, accessibility, css-conic-gradient

Roadmap 🗺️
Real weather and device APIs 🔗

WebSocket live updates 📡

Charts for historical energy usage 📈

PWA install + offline caching 📦

Contributing 🤝
PRs and issues are welcome. Please open a discussion for larger features before submitting a PR.

License 📄
MIT — use it freely in your projects.

Made with care for a clean, modern home‑automation UI. 
