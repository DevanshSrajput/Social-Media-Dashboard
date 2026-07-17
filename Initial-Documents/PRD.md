# PRD — Social Media Analytics Dashboard

**Version:** 1.0  
**Stack:** React + Vite · Tailwind CSS · Chart.js · React Router · Mock Data  
**Status:** Pre-build  

---

## 1. Product Overview

A single-page analytics dashboard that aggregates mock performance data across **Twitter/X**, **Instagram**, and **LinkedIn**. The dashboard gives users a unified overview of cross-platform metrics, drill-down per-platform analytics, trend charts over time, and top-performing post highlights — all with a dark/light theme toggle and platform brand coloring.

**Primary Goal:** Portfolio-grade JavaScript project demonstrating component architecture, data visualization, routing, and state management.

---

## 2. Target User

| User | Context |
|------|---------|
| Social media manager | Wants quick cross-platform health check |
| Content creator | Tracks engagement trends over time |
| Portfolio reviewer | Evaluates developer's frontend skill |

---

## 3. Pages & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Overview | Unified dashboard — all 3 platforms |
| `/twitter` | Twitter/X Analytics | Full Twitter drill-down |
| `/instagram` | Instagram Analytics | Full Instagram drill-down |
| `/linkedin` | LinkedIn Analytics | Full LinkedIn drill-down |

---

## 4. Feature Specifications

### 4.1 Global — All Pages

| Feature | Detail | Priority |
|---------|--------|----------|
| Sidebar Navigation | Platform icons + labels, active state highlight | P0 |
| Dark / Light toggle | Persisted via `localStorage`, default dark | P0 |
| Time Range Filter | 7D / 30D / 90D toggle buttons, updates all charts | P0 |
| Responsive Layout | Works on 1280px+ desktop (mobile stretch goal) | P1 |
| Platform brand colors | Twitter `#1DA1F2`, Instagram `#E1306C`, LinkedIn `#0077B5` | P0 |

---

### 4.2 Overview Page (`/`)

**Summary Cards Row — per platform, 4 cards each:**

| Metric | Description |
|--------|-------------|
| Followers | Total follower count + delta % vs previous period |
| Engagement Rate | `(likes + comments + shares) / impressions × 100` |
| Impressions | Total content views in period |
| Reach | Unique accounts reached in period |

**Charts Section:**
| Chart | Type | Data |
|-------|------|------|
| Follower Growth | Line chart, 3 platform lines | Daily follower counts |
| Engagement Rate Trend | Line chart | Daily ER% per platform |
| Impressions by Platform | Bar chart | Daily impressions, grouped |

**Top Posts Preview:**
- 1 top post card per platform
- Shows: platform icon, thumbnail placeholder, caption snippet, likes/comments count
- "View all →" links to platform page

---

### 4.3 Platform Pages (`/twitter`, `/instagram`, `/linkedin`)

**Header:** Platform name + brand color accent + follower count hero number

**Summary Cards:** Same 4 metrics as overview, platform-specific data

**Charts:**
| Chart | Type |
|-------|------|
| Follower Growth | Line chart |
| Impressions vs Reach | Area chart, two layers |
| Engagement Breakdown | Doughnut chart (likes / comments / shares / saves) |
| Best Posting Times | Bar chart (hour of day vs avg engagement) |

**Top Posts Section:**
- Grid of 6 post cards
- Each card: thumbnail placeholder, post date, caption (truncated), metrics row
- Sort by: Likes / Comments / Shares / Impressions (dropdown)

---

## 5. Mock Data Specification

### 5.1 Data Shape — Platform Summary

```js
{
  platform: "twitter" | "instagram" | "linkedin",
  followers: Number,
  followerDelta: Number,         // % change vs prev period
  engagementRate: Number,        // percentage
  engagementDelta: Number,
  impressions: Number,
  impressionsDelta: Number,
  reach: Number,
  reachDelta: Number
}
```

### 5.2 Data Shape — Time Series (per platform, per range)

```js
{
  platform: String,
  range: "7d" | "30d" | "90d",
  series: [
    {
      date: "2024-01-01",        // ISO string
      followers: Number,
      impressions: Number,
      reach: Number,
      likes: Number,
      comments: Number,
      shares: Number,
      engagementRate: Number
    }
    // ... n days
  ]
}
```

### 5.3 Data Shape — Post

```js
{
  id: String,
  platform: String,
  date: "2024-01-15",
  caption: String,              // 120 char max
  thumbnailColor: String,       // hex, placeholder bg color
  likes: Number,
  comments: Number,
  shares: Number,
  saves: Number,
  impressions: Number,
  reach: Number
}
```

---

## 6. Tech Stack

| Layer | Choice | Reason |
|-------|--------|--------|
| Framework | React 18 + Vite | Fast dev, component model, LLM-friendly |
| Styling | Tailwind CSS v3 | Utility-first, dark mode via class strategy |
| Charts | Chart.js + `react-chartjs-2` | Lightweight, works with React |
| Routing | React Router v6 | Industry standard, `<Outlet>` layout pattern |
| State | React `useState` + `useContext` | No Redux needed, mock data static |
| Icons | `lucide-react` | Consistent, tree-shakeable |
| Fonts | Inter (Google Fonts) + JetBrains Mono (numbers) | Clean dashboard aesthetic |

---

## 7. State Management

| State | Location | Persisted |
|-------|----------|-----------|
| `timeRange` | Context `AppContext` | No (session) |
| `theme` (dark/light) | Context `AppContext` | Yes (`localStorage`) |
| `activePlatform` | URL (React Router) | Yes (URL) |
| Mock data | `/src/data/*.js` | Static files |

---

## 8. Non-Functional Requirements

| Req | Spec |
|-----|------|
| Performance | Lighthouse score ≥ 90 |
| Bundle size | < 500KB gzipped |
| Accessibility | WCAG AA color contrast on cards |
| No API calls | All data from local mock files |
| Browser support | Chrome/Firefox/Edge latest |

---

## 9. Out of Scope (v1)

- Real OAuth / API integration
- Post scheduling / publishing
- User authentication
- Mobile responsive (< 768px)
- Notifications / alerts
- Export to CSV/PDF
- Competitor analysis

---

## 10. Success Metrics (Portfolio)

| Signal | Target |
|--------|--------|
| Working demo URL | Deployed on Vercel/Netlify |
| All 4 routes navigate | No broken links |
| Charts render + filter | 7D/30D/90D updates data |
| Theme toggle works | Persists on reload |
| GitHub commits | 10+ meaningful commits |
