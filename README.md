<div align="center">

# 📊 Social Pulse

**A portfolio-grade social media analytics dashboard**

<img src="./public/readme-assets/dashboard-stats.svg" width="100%" alt="Social Pulse Dashboard" />

<br/>

<img src="./public/readme-assets/tech-stack.svg" width="100%" alt="Tech Stack" />

<br/>

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-38BDF8?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![Chart.js](https://img.shields.io/badge/Chart.js-4-FF6384?style=flat-square&logo=chartdotjs&logoColor=white)](https://www.chartjs.org)

</div>

---

Cross-platform analytics dashboard that aggregates mock performance metrics across **Twitter / X**, **Instagram**, and **LinkedIn** with drill-down views per platform, interactive trend charts, post sorting, time range filtering, and persistent dark/light mode.

## ⚡ Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view in browser.

## 🏗️ Architecture

<img src="./public/readme-assets/app-architecture.svg" width="100%" alt="Architecture Flow" />

| Route | Page | Description |
|-------|------|-------------|
| `/` | Overview | Unified cross-platform summary with comparison charts |
| `/twitter` | Twitter/X | Full drill-down analytics for Twitter/X |
| `/instagram` | Instagram | Full drill-down analytics for Instagram |
| `/linkedin` | LinkedIn | Full drill-down analytics for LinkedIn |

All routes share a `RootLayout` with a **240px fixed sidebar** and **64px sticky topbar**.

## 📁 Project Structure

```
src/
├── context/
│   └── AppContext.jsx          # Global state: theme & timeRange
├── hooks/
│   ├── useTheme.js             # Theme context selector
│   └── usePlatformData.js      # Dynamic platform data filtering
├── layout/
│   ├── RootLayout.jsx          # Shell wrapper
│   ├── Sidebar.jsx             # Nav with active platform highlights
│   └── Topbar.jsx              # Title + time range toggle
├── components/
│   ├── ui/
│   │   ├── BrandIcons.jsx      # Custom SVG brand icons
│   │   ├── PlatformBadge.jsx   # Visual platform tags
│   │   ├── SkeletonCard.jsx    # Pulse loader placeholders
│   │   └── ThemeToggle.jsx     # Dark/light mode switch
│   ├── metrics/
│   │   ├── MetricCard.jsx      # Value + delta indicators
│   │   └── MetricGrid.jsx      # Responsive metric layout
│   ├── charts/
│   │   ├── LineChart.jsx       # Follower growth (single/multi-line)
│   │   ├── AreaChart.jsx       # Impressions/reach overlay
│   │   ├── BarChart.jsx        # Grouped comparisons
│   │   └── DoughnutChart.jsx   # Engagement type breakdown
│   └── posts/
│       ├── PostCard.jsx        # Post preview card
│       └── PostGrid.jsx        # Sortable post feed
├── pages/
│   ├── Overview.jsx            # Cross-platform comparisons
│   ├── PlatformPage.jsx        # Reusable drill-down base
│   ├── TwitterPage.jsx         # Twitter route wrapper
│   ├── InstagramPage.jsx       # Instagram route wrapper
│   └── LinkedInPage.jsx        # LinkedIn route wrapper
└── data/
    ├── twitter.js              # Twitter mock data
    ├── instagram.js            # Instagram mock data
    ├── linkedin.js             # LinkedIn mock data
    └── index.js                # Aggregated exports & config
```

## 🎨 Design System

### Color Tokens

| Token | Dark | Light |
|-------|------|-------|
| Page Base | `#0D1117` | `#F6F8FA` |
| Surface | `#161B22` | `#FFFFFF` |
| Cards | `#1C2128` | `#FFFFFF` |
| Borders | `#30363D` | `#D0D7DE` |
| Text Primary | `#E6EDF3` | `#1F2328` |
| Text Secondary | `#8B949E` | `#57606A` |

### Platform Colors

| Platform | Color | Usage |
|----------|-------|-------|
| Twitter/X | `#1DA1F2` | Accent bar, chart lines, gradient wash |
| Instagram | `#E1306C` | Accent bar, chart lines, gradient wash |
| LinkedIn | `#0077B5` | Accent bar, chart lines, gradient wash |
| Overview | `#6366F1` | Navigation active state, comparison lines |

## ✨ Features

- **Persistent Theme** — Dark/light toggle saved to `localStorage`, updates all chart grid/tooltip colors instantly
- **Time Range Filters** — 7D / 30D / 90D buttons recalculate all metrics, deltas, and chart data across every page
- **Platform Drill-downs** — Each platform page shows branded gradient header, 4 metric cards, 4 chart types, and sortable posts
- **Client-side Sorting** — Sort posts by Likes, Comments, Shares, or Impressions via dropdown
- **Custom Brand Icons** — Lightweight SVG components for Twitter/X, Instagram, and LinkedIn (no external icon dependency)
- **Responsive Charts** — Line, Area, Bar, and Doughnut charts with theme-aware tooltips and grid lines

## 🛠️ Commands

```bash
npm install        # Install dependencies
npm run dev        # Start dev server at localhost:5173
npm run build      # Production build to dist/
npm run preview    # Preview production build locally
```

## 📝 License

MIT

