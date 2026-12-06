# Somesh Dayama — Portfolio

[![CI](https://github.com/someshdayama/portfolio-somesh/actions/workflows/ci.yml/badge.svg)](https://github.com/someshdayama/portfolio-somesh/actions/workflows/ci.yml)

**Personal site of Somesh Dayama, Software Engineer and Release Train Engineer at NCR Atleos — cloud, DevOps, Kubernetes, CI/CD, and AI agents for SDLC and Jira automation.**

**Live:** <https://portfolio-someshdayama.netlify.app/>

## Projects featured

- [Promptly](https://resumebuilder-promptly.vercel.app/): AI resume maker ([repo](https://github.com/someshdayama/promptly))
- [Velocity](https://velocity-speedtest.netlify.app/): browser speed test ([repo](https://github.com/someshdayama/speedtest))
- [Ambient Weather](https://ambientweather.netlify.app/): weather PWA ([repo](https://github.com/someshdayama/ambient-weather))
- [Career Radar](https://career-radar-smoky.vercel.app/): live job search dashboard ([repo](https://github.com/someshdayama/career-radar))
- Latr: timer-locked letters for iPhone (SwiftUI + Firebase; no public listing yet)
- Home: ad-free Android TV launcher

## Tech stack

React 19, Vite 8, Framer Motion (`LazyMotion` + `domAnimation`), Lenis (smooth scroll). A black, single-page layout: hero, about (experience, education, skills), projects and contact.

Content lives in one file, `src/data/profile.js`, so copy and project cards can be edited without touching components.

## Architecture

```
src/
├── App.jsx              shell: Lenis, motion provider, section layout
├── data/profile.js      all copy, experience, projects and links
├── components/          Navbar, Hero, About, Projects, Contact
└── components/ui/       StarryBackground, ScrollProgress, Magnetic, MaskedText
```

## Run locally

Requires Node 20+. There is no unit-test suite; CI runs lint and build.

```bash
npm ci
npm run dev       # http://localhost:5173
npm run lint
npm run build
```

Hosted on Netlify.
