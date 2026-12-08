<div align="center">

<br />

<a href="https://dev-gabo-portafolio.vercel.app">
  <img src="public/images/fox-emblem.jpg" alt="Gabo Dev Fox Emblem" width="96" height="96" style="border-radius: 24px;" />
</a>

<h1>Gabriel González — Software Engineer &amp; Full Stack Portfolio</h1>

<p>
  <strong>Next.js 16 · React 19 · Zero-Trust BFF · Real-Time AI &amp; SSE Pipelines</strong>
</p>

<p>
  <a href="https://dev-gabo-portafolio.vercel.app">
    <img src="https://img.shields.io/badge/Live_Demo-Vercel-0B0D1A?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo on Vercel" />
  </a>
  <img src="https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16.5" />
  <img src="https://img.shields.io/badge/React-19.3-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React 19.3" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4.3-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8" alt="Tailwind CSS 4.3" />
  <img src="https://img.shields.io/badge/Framer_Motion-15-18181B?style=for-the-badge&logo=framer&logoColor=A78BFA" alt="Framer Motion 15" />
</p>

<p>
  <a href="https://dev-gabo-portafolio.vercel.app">🌐 Portfolio</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://dev-gabo-portafolio.vercel.app/ingenieria">⚡ Engineering Lab</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://dev-gabo-portafolio.vercel.app/experiencia">💼 Experience</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://dev-gabo-portafolio.vercel.app/servicios">📬 Smart Brief</a>
  &nbsp;&nbsp;·&nbsp;&nbsp;
  <a href="https://dev-gabo-portafolio.vercel.app/cv">📄 Web / PDF CV</a>
</p>

<br />

</div>

---

## ✨ Overview

Personal engineering portfolio built with **Next.js App Router (Turbopack)**, **TypeScript**, **Tailwind CSS v4**, and **Framer Motion**. Designed to communicate senior-level production impact within seconds—combining a Lo-Fi Day/Night visual identity, a GPU-optimized starfield canvas, an interactive 4-layer architecture lab, and a zero-friction multi-channel contact concierge.

<div align="center">

| Route | Purpose | Highlights |
| :--- | :--- | :--- |
| **`/`** | **0-Scroll Hero & Proof** | Impact-first bio, 4 clickable production KPIs (`42+ Issues`, `15/15 SPs`, `0 F5 SSE`, `+20k DAU`), live status terminal, and Day/Night Lo-Fi portrait. |
| **`/acerca`** | **Profile & Credentials** | Engineering background at **Obeltech C.A.** & **HarryPotterHead**, IUJO education, and verified technical credentials. |
| **`/experiencia`** | **Production Case Studies** | Deep dives into **PINAX**, **HarryPotterHead Core**, and **Instalaciones Garcías**, including a **42+ Production Issues Explorer**. |
| **`/ingenieria`** | **Interactive Engineering Lab** | Live 4-layer pipeline simulator (`Browser → Next.js BFF → Hasura → n8n SSE`), *Before → After* benchmarks, and Quality Gates radar. |
| **`/servicios`** | **Smart Brief Concierge** | 2-step context selector, 1-click Smart Starters, live validation, and multi-channel dispatch (**Gmail Web**, **`mailto:`**, **Copy Brief**). |
| **`/cv`** | **Interactive Web / Print CV** | Clean ATS-friendly resume view with bilingual ES/EN toggle and instant PDF print support. |

</div>

---

## 🏗️ Architecture & Key Highlights

```text
src/
├── app/                     # Next.js App Router pages, metadata, OG image, sitemap & icons
├── data/                    # Bilingual ES/EN translations (translations.ts)
├── features/                # Feature-Sliced domain modules
│   ├── about/               # About section & Day/Night workspace visuals
│   ├── assistant/           # Gabo AI contextual chat engine & floating widget
│   ├── cv/                  # Printable & web-ready CV document
│   ├── engineering/         # 4-Layer Simulator, Before/After Comparator & Quality Radar
│   ├── experience/          # Case studies, 42+ issue explorer & tech stack showcase
│   ├── home/                # 0-scroll Hero, KPI proof strip & Lo-Fi avatar
│   └── services/            # Smart Brief Builder & multi-channel contact concierge
└── shared/                  # Contexts (Theme/Locale), MotionPrimitives, Layout & UI atoms
```

- **🌗 Adaptive Day / Night Lo-Fi System:** Seamless CSS-class theme switching with pre-hydration script (`no-flash`), custom Day/Night Lo-Fi illustrations, and a DPR-capped 60fps Starfield canvas that respects `prefers-reduced-motion`.
- **🌐 Bilingual ES / EN:** Instant client-side locale switching across navigation, copy, engineering benchmarks, smart brief templates, and Gabo AI responses.
- **🤖 Contextual AI Assistant:** Built-in `Gabo AI` assistant grounded in real production metrics, resolved issues, and architectural patterns without exposing proprietary client data.
- **🔒 Zero-Leak Craft:** Strict TypeScript, clean ESLint, static prerendering across all routes (`18/18` routes), and full WCAG-conscious contrast.

---

## 🚀 Local Development & Verification

```bash
# 1. Install dependencies
npm install

# 2. Start development server (Turbopack)
npm run dev

# 3. Run strict quality gates
npx tsc --noEmit
npm run lint
npm run build
```

---

<div align="center">

### 🤝 Connect with Gabriel

<p>
  <a href="https://github.com/GaboInsane6489">
    <img src="https://img.shields.io/badge/GitHub-@GaboInsane6489-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub" />
  </a>
  <a href="https://www.linkedin.com/in/gabriel-gonz%C3%A1lez-020964329/">
    <img src="https://img.shields.io/badge/LinkedIn-Gabriel_Gonz%C3%A1lez-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white" alt="LinkedIn" />
  </a>
  <a href="https://dev-gabo-portafolio.vercel.app/servicios">
    <img src="https://img.shields.io/badge/Contact-Smart_Brief-D97706?style=for-the-badge&logo=gmail&logoColor=white" alt="Contact" />
  </a>
</p>

<sub>Crafted with precision by <strong>Gabriel González</strong> · Caracas, Venezuela · Remote Worldwide</sub>

</div>
