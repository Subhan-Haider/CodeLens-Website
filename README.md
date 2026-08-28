<div align="center">

<br />

```
 ██████╗ ██████╗ ██████╗ ███████╗██╗     ███████╗███╗   ██╗███████╗
██╔════╝██╔═══██╗██╔══██╗██╔════╝██║     ██╔════╝████╗  ██║██╔════╝
██║     ██║   ██║██║  ██║█████╗  ██║     █████╗  ██╔██╗ ██║███████╗
██║     ██║   ██║██║  ██║██╔══╝  ██║     ██╔══╝  ██║╚██╗██║╚════██║
╚██████╗╚██████╔╝██████╔╝███████╗███████╗███████╗██║ ╚████║███████║
 ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝╚══════╝╚══════╝╚═╝  ╚═══╝╚══════╝
```

### 🔍 Audit Browser Extensions. Before They Audit You.

<p>
  <a href="https://codelens.site"><img src="https://img.shields.io/badge/🌐_Live_Site-codelens.site-e91e63?style=for-the-badge" alt="Live Site" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge&logo=opensourceinitiative&logoColor=white" alt="License" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=nextdotjs&logoColor=white" alt="Next.js" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind-4-38B2AC?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-FF0055?style=flat-square&logo=framer&logoColor=white" alt="Framer Motion" />
  <img src="https://img.shields.io/badge/Deployed_on-Vercel-000000?style=flat-square&logo=vercel&logoColor=white" alt="Vercel" />
</p>

<br />

<p align="center">
  <a href="#-features">Features</a> &nbsp;•&nbsp;
  <a href="#-pages">Pages</a> &nbsp;•&nbsp;
  <a href="#-architecture">Architecture</a> &nbsp;•&nbsp;
  <a href="#-getting-started">Get Started</a> &nbsp;•&nbsp;
  <a href="#-contributing">Contributing</a>
</p>

</div>

---

## 🔮 What is CodeLens?

**CodeLens** is a professional browser extension intelligence platform. It lets you **inspect, audit, and compare** browser extensions (`.crx`, `.xpi`) before you install them — exposing hidden trackers, leaked API keys, risky permissions, and obfuscated code in seconds.

> *"Don't trust an extension you haven't audited."*

---

## ✨ Features

| 🛡️ Security Auditing | ⚡ Performance | 🎨 Experience |
|---|---|---|
| Manifest V3 Validation | In-memory processing (zero persistence) | Neural Dark design system |
| Permission risk mapping | Sub-2s analysis for 1MB extensions | Syntax-highlighted code viewer |
| Hardcoded secrets scanner | Vercel Edge Runtime deployed | Smooth Framer Motion animations |
| Network & URL extraction | 0.4s First Contentful Paint | Fully responsive layout |
| Obfuscation level scoring | 100/100 SEO score | Accessible & keyboard-friendly |

---

## 📄 Pages

```
/               → Landing page with hero, features, and CTA
/analyze        → Core analyzer engine — paste URL or upload CRX/XPI
/discover       → Browse & search trending extensions with safety badges
/compare        → Side-by-side diff of two extension versions
/docs           → Usage guides and API reference
/settings       → Preferences and theme options
/privacy        → Privacy policy
/terms          → Terms of service
/dmca           → DMCA notice
/uninstall      → Uninstall flow page
```

---

## 🏗️ Architecture

```mermaid
graph TD
    User["👤 User"] -->|HTTPS| CDN["Vercel Edge Network"]
    CDN -->|App Router| App["CodeLens Next.js App"]

    subgraph Frontend
        App --> UI["UI Components (React 19)"]
        App --> Anim["Animations (Framer Motion)"]
    end

    subgraph Analysis Engine
        App -->|Stream| Logic["Security Logic Engine"]
        Logic -->|Fetch| Store["Chrome / Edge Web Store"]
        Logic -->|JSZip| FS["In-Memory File System"]
        FS --> Scanner["Secrets & Permission Scanner"]
        Scanner --> Score["Heuristic Risk Score (0-100)"]
    end

    subgraph Output
        Score --> Report["JSON Report"]
    end
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** `>= 20`
- **npm**, **pnpm**, or **yarn**

### 1 — Clone

```bash
git clone https://github.com/Subhan-Haider/CodeLens-Website.git
cd CodeLens-Website
```

### 2 — Install

```bash
npm install
# or
pnpm install
```

### 3 — Configure Environment

Create a `.env.local` file in the project root:

```env
# Optional — raises Chrome Web Store API rate limits
GITHUB_TOKEN=your_github_token_here
```

### 4 — Run

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

---

## 🧩 Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | [Next.js 16](https://nextjs.org/) — App Router + React Server Components |
| **Language** | [TypeScript 5](https://www.typescriptlang.org/) |
| **Styling** | [Tailwind CSS 4](https://tailwindcss.com/) + custom Neural Dark design tokens |
| **Animations** | [Framer Motion 12](https://www.framer.com/motion/) |
| **Icons** | [Lucide React](https://lucide.dev/) |
| **Code Highlighting** | [react-syntax-highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter) |
| **Zip Processing** | [JSZip](https://stuk.github.io/jszip/) |
| **Deployment** | [Vercel](https://vercel.com/) — Edge Runtime |

---

## 🎨 Design System — *Neural Dark*

| Token | Value | Role |
|---|---|---|
| `--surface` | `#0a0a0a` | Main background |
| `--surface-alt` | `#171717` | Cards & elevated surfaces |
| `--primary` | `#e91e63` | Actions & highlights |
| `--secondary` | `#2196f3` | Info & data |
| `--success` | `#10b981` | Safe / verified |
| `--danger` | `#ef4444` | Risk / malware alerts |
| `--font-sans` | `Outfit` | UI text |
| `--font-mono` | `JetBrains Mono` | Code & terminal |

---

## ⚠️ Troubleshooting

<details>
<summary><b>429 — Rate Limit Exceeded</b></summary>

The Chrome Web Store has rate-limited your IP. Wait 15 minutes or use a VPN, then retry.

</details>

<details>
<summary><b>Analysis Failed — Encrypted Extension</b></summary>

Some heavily obfuscated or encrypted extensions cannot be unpacked automatically. Download the `.crx` manually and use the **Upload** feature (coming in v1.2).

</details>

---

## 🤝 Contributing

Contributions are always welcome!

1. **Fork** this repository
2. **Create** a feature branch: `git checkout -b feature/your-feature`
3. **Commit** your changes: `git commit -m "feat: add your feature"`
4. **Push** to your fork: `git push origin feature/your-feature`
5. **Open a Pull Request** against `main`

Please follow [Conventional Commits](https://www.conventionalcommits.org/) for your commit messages.

---

## 📄 License

- **Source Code** — [MIT License](LICENSE)
- **Assets** — [Creative Commons BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)

---

<div align="center">
  <br />
  <sub>Built with ❤️ by <a href="https://github.com/Subhan-Haider">Subhan Haider</a></sub>
  <br />
  <sub><i>"Security is a process, not a product."</i></sub>
  <br /><br />
  <a href="https://codelens.site">🌐 codelens.site</a>
</div>
