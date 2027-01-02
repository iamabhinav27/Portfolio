# Abhinav Kumar Singh — Personal Portfolio

![Live](https://img.shields.io/badge/Live-GitHub%20Pages-2ea44f?style=for-the-badge&logo=github)
![React](https://img.shields.io/badge/React-Vite-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Three.js](https://img.shields.io/badge/Three.js-React%20Three%20Fiber-000000?style=for-the-badge&logo=three.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Styled-38B2AC?style=for-the-badge&logo=tailwind-css)

> **Live Demo:** [https://iamabhinav27.github.io/Portfolio/](https://iamabhinav27.github.io/Portfolio/)

An interactive developer portfolio built with **React**, **Vite**, and **Three.js / React Three Fiber** showcasing my software engineering projects, competitive programming consistency, AI integration, and 3D web experiences.

---

## Key Features

- **Gemini-Powered Portfolio Chatbot (`PortfolioChatbot.jsx`)** — Interactive AI assistant configured with custom responses covering my academic background, CGPA, skills, and projects.
- **Automated Coding Activity Heatmaps** — Live contribution and problem-solving heatmaps pulled from **GitHub (`@iamabhinav27`)** and **LeetCode (`@abhinavsingh002`)** via scheduled GitHub Actions (`update-stats.yml`).
- **Resume View & Download (`About.jsx`)** — Direct in-browser viewing and download of `public/resume.pdf`.
- **Automated CI/CD Deployment (`deploy.yml`)** — Built and deployed to GitHub Pages via GitHub Actions with repository secrets.
- **Day / Night Theme Support** — Seamless theme switching across navigation, boxed cards, and syntax-styled components (`CodeCard.jsx`).
- **Animated Hero Scene (`Hero.jsx`)** — Dynamic cloud layers and responsive landing experience.
- **3D Car Racing Mini-Game — *RACE AGAINST ABHINAV*** — Embedded 5 km Alpine Pass car racing circuit (`public/race`) right inside the portfolio.
---

## Tech Stack

| Category | Technologies |
| :--- | :--- |
| **Frontend** | React.js, Vite, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS |
| **3D & Graphics** | Three.js, React Three Fiber |
| **AI Integration** | Google Gemini API (`PortfolioChatbot.jsx`) |
| **APIs & Automation** | GitHub API, LeetCode Stats, GitHub Actions (`deploy.yml`, `update-stats.yml`) |
| **Deployment** | GitHub Pages |

---

## Project Structure

```text
abhinav-portfolio-react/
├── .github/workflows/
│   ├── deploy.yml               # Build & deploy to GitHub Pages
│   └── update-stats.yml         # Daily GitHub & LeetCode stats sync
├── public/
│   ├── race/                    # 3D Alpine Pass racing mini-game
│   └── resume.pdf               # Downloadable resume
├── src/
│   ├── components/
│   │   ├── About.jsx            # Bio & resume view/download controls
│   │   ├── CodeCard.jsx         # Theme-blended code display card
│   │   ├── Hero.jsx             # Landing section with animated clouds
│   │   ├── MatrixRain.jsx       # Interactive binary rain canvas
│   │   ├── Navbar.jsx           # Navigation & Day/Night theme controls
│   │   └── PortfolioChatbot.jsx # Gemini-powered Q&A assistant
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js               # Configured with base: "./"
```

---

## Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ recommended)
- A Google Gemini API key (for `PortfolioChatbot.jsx`)

### Installation

```powershell
# 1. Clone the repository
git clone [https://github.com/iamabhinav27/Portfolio.git](https://github.com/iamabhinav27/Portfolio.git)

# 2. Navigate into the project directory
cd Portfolio

# 3. Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
```

*(For GitHub Pages deployment, add `VITE_GEMINI_API_KEY` under **Settings → Secrets and variables → Actions**.)*

### Run Development Server

```powershell
npm run dev
```

### Build for Production

```powershell
npm run build
```

---

## Deployment

This project deploys automatically to **GitHub Pages** on pushes to `main` via `.github/workflows/deploy.yml`:
- `update-stats.yml` runs automatically to keep GitHub (`@iamabhinav27`) and LeetCode (`@abhinavsingh002`) heatmaps up to date.
- Repository secrets supply `VITE_GEMINI_API_KEY` during `vite build`.
- Production output is published directly to [https://iamabhinav27.github.io/Portfolio/](https://iamabhinav27.github.io/Portfolio/).

---

## About Me

**Abhinav Kumar Singh** — Computer Science student at **SRM University-AP**, IEEE research author, and 2× hackathon winner passionate about full-stack engineering, AI/ML, and systems programming.

- **GitHub:** [@iamabhinav27](https://github.com/iamabhinav27)
- **LinkedIn:** [Abhinav Kumar Singh](https://www.linkedin.com/in/abhinav-kumar-singh-a26080322/)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
