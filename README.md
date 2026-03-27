# ByteRaptor Learning Dashboard

**Skill tracking · Task management · Study streaks · Progress reports**

[![Live App](https://img.shields.io/badge/Live%20App-GitHub%20Pages-64ffda?style=for-the-badge)](https://jrpt316.github.io/dashboard)
[![PWA](https://img.shields.io/badge/PWA-Installable-blueviolet?style=for-the-badge)](https://jrpt316.github.io/dashboard)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

A full-featured learning dashboard built as a Progressive Web App. Track your skills across four phases, manage daily tasks, maintain study streaks, and generate progress reports — all offline.

## Features
- ⚡ **Overview** — Stats, today's tasks, recent check-ins, phase progress bars
- ✅ **To-Do** — Add tasks with phase/category tags, mark complete, clear done
- 📅 **Timetable** — 7-day weekly schedule with editable time blocks
- 🔥 **Check-In** — Calendar streak tracker with monthly navigation
- 📊 **Progress** — 13 skills across 4 phases with Chart.js radar + bar charts
- 📄 **Report** — Period-based progress reports with JSON export/import
- 📱 **PWA** — Installs on phone and desktop, works fully offline

## Tech Stack
- Vanilla HTML5 / CSS3 / JavaScript (ES6+)
- Chart.js 4.4.0 (via CDN, cached offline)
- Google Fonts: Bebas Neue, Space Mono, Barlow Condensed
- Service Worker (Cache-First strategy)
- localStorage for data persistence

## Deploy to GitHub Pages
1. Create repo named `dashboard` on GitHub
2. Upload all files (index.html, sw.js, manifest.json, icons/, .nojekyll)
3. Settings → Pages → Deploy from branch → main → / (root) → Save
4. Open `https://jrpt316.github.io/dashboard` in Chrome → tap INSTALL

**ByteRaptor Solutions · Linus Kimani Njumbi · Nakuru, Kenya · 2026**
