# FloodWatch – Community Flood Reporting and Alert Platform

**Tagline:** Report. Alert. Protect.

A professional multi-page React frontend for community flood reporting (college engineering project demonstration).

## Tech stack

- React.js + Vite
- JavaScript (JSX)
- Tailwind CSS
- React Router DOM
- Leaflet + React Leaflet (OpenStreetMap)

## Features

- 14 pages with React Router
- Sample Bengaluru flood reports
- Report form with geolocation, image previews, validation
- localStorage persistence for demo reports
- Interactive map with severity-coloured markers
- Search, filter, sort
- Responsive SaaS-style UI

All data is demonstration only.

## Setup

```bash
cd floodwatch
npm install
npm install react-router-dom leaflet react-leaflet
npm install -D tailwindcss@3 postcss autoprefixer
npm run dev
```

Open http://localhost:5173

## Scripts

- npm run dev
- npm run build
- npm run preview
