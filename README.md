# Social Pulse - Social Media Analytics Dashboard

<p align="center">
  <img src="./public/readme-assets/dashboard-stats.svg" width="100%" alt="Social Pulse - Analytics Dashboard Stats" />
</p>

A portfolio-grade social media analytics dashboard that aggregates mock performance metrics across **Twitter / X**, **Instagram**, and **LinkedIn**. The application features cross-platform comparisons, per-platform analytics drill-downs, dynamic time range filtering, interactive charts, post sorting, and a fully persistent dark/light mode.


## 🚀 Tech Stack

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS v3 (`darkMode: 'class'`)
- **Charts**: Chart.js 4 + `react-chartjs-2`
- **Routing**: React Router v6
- **Icons**: `lucide-react` + Custom inline SVGs for brand logos
- **Fonts**: Inter (Sans) + JetBrains Mono (Numbers)
- **Data**: Client-side mock data engines

---

## 🏗️ Architecture & Flow

<p align="center">
  <img src="./public/readme-assets/app-architecture.svg" width="100%" alt="Social Pulse - App Flow Architecture" />
</p>

## 📁 Directory Structure

```text
social-dashboard/
├── .agents/
│   └── AGENTS.md               # Custom agent rules (YAGNI & Ponytail)
├── src/
│   ├── main.jsx                # Router & App mount
│   ├── App.jsx                 # Routing table & AppContext provider
│   │
│   ├── context/
│   │   └── AppContext.jsx      # Global state: theme & timeRange
│   │
│   ├── data/
│   │   ├── twitter.js          # Mock data feed for Twitter/X
│   │   ├── instagram.js        # Mock data feed for Instagram
│   │   ├── linkedin.js         # Mock data feed for LinkedIn
│   │   └── index.js            # Aggregated data exports & PLATFORMS config
│   │
│   ├── hooks/
│   │   ├── useTheme.js          # Theme context selector
│   │   └── usePlatformData.js   # Dynamic platform summary, series & posts selector
│   │
│   ├── layout/
│   │   ├── RootLayout.jsx       # Layout shell wrapper
│   │   ├── Sidebar.jsx          # Sidebar navigation with active platform highlight
│   │   └── Topbar.jsx           # Topbar with dynamic title & time range toggle
│   │
│   ├── components/
│   │   ├── ui/
│   │   │   ├── BrandIcons.jsx   # Lightweight custom SVG brand icons
│   │   │   ├── PlatformBadge.jsx# Visual platform identifier badges
│   │   │   ├── SkeletonCard.jsx # Pulse loader placeholders
│   │   │   └── ThemeToggle.jsx  # Smooth switch for dark/light themes
│   │   │
│   │   ├── metrics/
│   │   │   ├── MetricCard.jsx   # Value + percentage delta indicators
│   │   │   └── MetricGrid.jsx   # Layout aligning platform cards
│   │   │
│   │   └── charts/
│   │       ├── LineChart.jsx    # Follower growth visualizer (single/multi-line)
│   │       ├── AreaChart.jsx    # Dual-filled impressions/reach visualizer
│   │       ├── BarChart.jsx     # Grouped impressions or posting times chart
│   │       └── DoughnutChart.jsx# Type ratio engagement breakdown visualizer
│   │
│   └── pages/
│       ├── Overview.jsx         # Cross-platform summary rows & comparisons
│       ├── PlatformPage.jsx     # Reusable layout shell for platform pages
│       ├── TwitterPage.jsx      # Drill-down route wrapper for Twitter/X
│       ├── InstagramPage.jsx    # Drill-down route wrapper for Instagram
│       └── LinkedInPage.jsx     # Drill-down route wrapper for LinkedIn
```

---

## 🎨 Color Tokens & Aesthetic Specifications

| Theme Token | Dark Mode | Light Mode |
|-------------|-----------|------------|
| **Page Base**| `#0D1117` | `#F6F8FA`  |
| **Surface**  | `#161B22` | `#FFFFFF`  |
| **Cards**    | `#1C2128` | `#FFFFFF`  |
| **Borders**  | `#30363D` | `#D0D7DE`  |
| **Text Primary**| `#E6EDF3` | `#1F2328` |
| **Text Secondary**| `#8B949E`| `#57606A` |

### Platform Brand Highlights
- **Twitter/X**: `#1DA1F2`
- **Instagram**: `#E1306C`
- **LinkedIn**: `#0077B5`
- **Overview**: `#6366F1`

---

## ⚡ Core Interactions & Features

1. **Persistent Theme Toggle**:
   Toggles between dark and light modes. Changes standard Tailwind classes, and the background/gridlines of all charts updates instantly to match the active theme. State is saved in `localStorage`.
2. **Dynamic Time Filters**:
   Clicking **7D / 30D / 90D** filters summary values, delta percentages, and recalculates all charts across all pages instantly.
3. **Responsive Brand Gradients**:
   Drill-down platform pages fade-in a subtle gradient wash matching their specific brand color at the top header area.
4. **Client-side Sorting**:
   In the post grids, users can sort posts dynamically by **Likes, Comments, Shares, or Impressions** using the sort dropdown menu.

---

## 🛠️ Installation & Setup

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Run Development Server**:
   ```bash
   npm run dev
   ```

3. **Verify Production Build**:
   ```bash
   npm run build
   ```
