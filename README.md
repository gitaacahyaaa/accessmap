<div align="center">

# 🗺️ ACCESSMAP

### Making Every Place More Accessible.

A community-powered accessibility mapping prototype for Indonesia, starting in Denpasar, Bali.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5-646CFF?logo=vite&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-OpenStreetMap-199900?logo=leaflet&logoColor=white)
![Status](https://img.shields.io/badge/status-prototype-E9A23B)

**[🌐 Live Demo](https://accessmap-mu.vercel.app/)**

</div>

> [!IMPORTANT]
> All accessibility details, verification statuses and reports are **simulated demo data**. The places are real, but their accessibility has **not** been verified, and map positions are approximate.

## 💡 Why ACCESSMAP?

Before visiting a public place, many people need to know: is there a ramp? An accessible toilet? Is the tactile paving blocked? ACCESSMAP brings that information to one map and lets the community report what needs attention.

## ✨ Features

| | Feature | What you can do |
|---|---|---|
| 🧭 | **Explore Map** | Search and filter places, then preview them on an interactive map |
| 📍 | **Location Details** | View a feature checklist, save places and leave comments |
| 📝 | **Submit Report** | Complete a 4-step form with a map picker and photo preview |
| 📋 | **Community Reports** | Search, filter and sort reports |
| 📚 | **Accessibility Guide** | Learn the basics of accessibility |
| 👤 | **Profile** | See your reports and saved places |
| 📊 | **Admin Dashboard** | Review reports, update locations and view charts |

## 🛠️ Tech Stack

- **Core:** React, TypeScript, Vite, React Router
- **Map:** React Leaflet, OpenStreetMap
- **UI:** Custom CSS, Satoshi, Lucide React, Framer Motion
- **Forms:** React Hook Form, Zod
- **Charts:** Recharts
- **Storage:** Browser `localStorage`

## 🚀 Getting Started

You need Node.js 18 or newer and an internet connection for map tiles.

```bash
git clone https://github.com/gitaacahyaaa/accessmap.git
cd accessmap
npm install
npm run dev
```

Open the local address shown in your terminal (usually `http://localhost:5173`).

| Command | Purpose |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |

## 📁 Project Structure

```text
accessmap/
├── src/
│   ├── main.tsx    # Pages, components and routing
│   ├── data.ts     # Types and demo data
│   └── style.css   # Visual design
├── index.html
├── vite.config.ts
└── package.json
```

## ⚠️ Current Limitations

- There is no backend: data stays in one browser.
- The Admin Dashboard has no authentication and is not production-ready.

## 🌱 Roadmap

- [ ] Verify accessibility information through field surveys
- [ ] Add a shared database and authentication (e.g. Supabase)
- [ ] Split pages and components into separate files
- [ ] Test with users who have accessibility needs

## 👩‍💻 Author

**Gita Cahya Narayani**
Informatics Engineering Education, Universitas Pendidikan Ganesha
