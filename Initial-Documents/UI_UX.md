# UI/UX Specification — Social Media Analytics Dashboard

---

## 1. Design Philosophy

**Aesthetic:** Data-forward. Platform brand colors do the heavy lifting — every chart, card border, and accent inherits from the active platform's identity. Neutral dark shell, colorful signals.

**Signature element:** Platform color "bleeds" — when on a platform page, a subtle gradient of that platform's brand color washes the top of the page, fading into the background. Recognizable at a glance without being loud.

**Typography rule:** Numbers are the product. Use a monospace face for all metric values. Use Inter for everything else. This creates a clear visual hierarchy between data and context.

---

## 2. Color Tokens

### 2.1 Platform Brand Colors

| Platform | Primary | Usage |
|----------|---------|-------|
| Twitter/X | `#1DA1F2` | Cards, chart lines, active nav |
| Instagram | `#E1306C` | Cards, chart lines, active nav |
| LinkedIn | `#0077B5` | Cards, chart lines, active nav |
| Overview | `#6366F1` (indigo) | Multi-platform accent |

### 2.2 Dark Mode Tokens

| Token | Hex | Usage |
|-------|-----|-------|
| `bg-base` | `#0D1117` | Page background |
| `bg-surface` | `#161B22` | Sidebar background |
| `bg-card` | `#1C2128` | Cards, chart containers |
| `bg-card-hover` | `#21262D` | Card hover state |
| `border` | `#30363D` | Card borders, dividers |
| `text-primary` | `#E6EDF3` | Headings, values |
| `text-secondary` | `#8B949E` | Labels, captions |
| `text-muted` | `#484F58` | Timestamps, placeholders |

### 2.3 Light Mode Tokens

| Token | Hex | Usage |
|-------|-----|-------|
| `bg-base` | `#F6F8FA` | Page background |
| `bg-surface` | `#FFFFFF` | Sidebar background |
| `bg-card` | `#FFFFFF` | Cards, chart containers |
| `bg-card-hover` | `#F3F4F6` | Card hover state |
| `border` | `#D0D7DE` | Card borders, dividers |
| `text-primary` | `#1F2328` | Headings, values |
| `text-secondary` | `#57606A` | Labels, captions |
| `text-muted` | `#AFB8C1` | Timestamps, placeholders |

### 2.4 Semantic Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `positive` | `#3FB950` | Positive deltas (+%) |
| `negative` | `#F85149` | Negative deltas (-%) |
| `neutral` | `#8B949E` | No change |

---

## 3. Typography

| Role | Font | Weight | Size | Usage |
|------|------|--------|------|-------|
| Display | Inter | 700 | 2.25rem (36px) | Hero numbers, page title |
| Heading | Inter | 600 | 1.125rem (18px) | Card titles, section headers |
| Body | Inter | 400 | 0.875rem (14px) | Labels, captions, nav items |
| Metric | JetBrains Mono | 600 | 1.875rem (30px) | All metric values |
| Delta | JetBrains Mono | 500 | 0.75rem (12px) | % change indicators |
| Caption | Inter | 400 | 0.75rem (12px) | Timestamps, post dates |

**Google Fonts import:**
```
Inter: 400, 500, 600, 700
JetBrains Mono: 500, 600
```

---

## 4. Layout System

### 4.1 App Shell

```
┌─────────────────────────────────────────────────────┐
│  SIDEBAR (240px fixed)  │  MAIN CONTENT (flex-1)    │
│                         │                            │
│  [Logo]                 │  [Topbar]                  │
│                         │  ┌──────────────────────┐  │
│  Overview               │  │  Page Content        │  │
│  ─────────────          │  │                      │  │
│  🐦 Twitter/X           │  │                      │  │
│  📷 Instagram           │  │                      │  │
│  💼 LinkedIn            │  │                      │  │
│                         │  └──────────────────────┘  │
│  ─────────────          │                            │
│  [Theme Toggle]         │                            │
└─────────────────────────────────────────────────────┘
```

### 4.2 Topbar

```
┌─────────────────────────────────────────────────────┐
│  Page Title             │  [7D] [30D] [90D]         │
└─────────────────────────────────────────────────────┘
```
Height: 64px · Border-bottom: `border` token · Sticky top

### 4.3 Overview Page Grid

```
┌──────────────────────────────────────────────────────┐
│  PLATFORM SECTION — Twitter                          │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐  │
│  │Followers │ │Engagmt % │ │Impressns │ │ Reach  │  │
│  └──────────┘ └──────────┘ └──────────┘ └────────┘  │
│                                                      │
│  PLATFORM SECTION — Instagram (same structure)       │
│  PLATFORM SECTION — LinkedIn   (same structure)      │
│                                                      │
│  ┌─────────────────────┐ ┌─────────────────────┐    │
│  │  Follower Growth    │ │  Impressions Chart  │    │
│  │  (Line — 3 lines)   │ │  (Bar — grouped)    │    │
│  └─────────────────────┘ └─────────────────────┘    │
│                                                      │
│  TOP POSTS PREVIEW                                   │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐       │
│  │ Twitter    │ │ Instagram  │ │ LinkedIn   │       │
│  │ top post   │ │ top post   │ │ top post   │       │
│  └────────────┘ └────────────┘ └────────────┘       │
└──────────────────────────────────────────────────────┘
```

### 4.4 Platform Page Grid

```
┌──────────────────────────────────────────────────────┐
│  [Platform Color Gradient Header]                    │
│  Platform Name · @handle · 125.4K followers          │
│                                                      │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────┐  │
│  │Followers │ │Engagmt % │ │Impressns │ │ Reach  │  │
│  └──────────┘ └──────────┘ └──────────┘ └────────┘  │
│                                                      │
│  ┌───────────────────┐  ┌───────────────────┐       │
│  │ Follower Growth   │  │ Impressions/Reach │       │
│  │ (Line chart)      │  │ (Area chart)      │       │
│  └───────────────────┘  └───────────────────┘       │
│                                                      │
│  ┌───────────────────┐  ┌───────────────────┐       │
│  │ Engagement        │  │ Best Post Times   │       │
│  │ Breakdown         │  │ (Bar by hour)     │       │
│  │ (Doughnut)        │  │                   │       │
│  └───────────────────┘  └───────────────────┘       │
│                                                      │
│  TOP POSTS  [Sort: Likes ▾]                         │
│  ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──────┐ ┌──┐ │
│  │Post  │ │Post  │ │Post  │ │Post  │ │Post  │ │  │ │
│  └──────┘ └──────┘ └──────┘ └──────┘ └──────┘ └──┘ │
└──────────────────────────────────────────────────────┘
```

---

## 5. Component Specifications

### 5.1 MetricCard

```
┌──────────────────────────────┐
│  [Icon]  Followers            │
│                               │
│  125,400                      │  ← JetBrains Mono 600 30px
│                               │
│  ▲ +12.3%  vs last period    │  ← green if +, red if -
│  ──────────────────────────── │  ← platform color bottom border
└──────────────────────────────┘
```

- Width: `flex-1` (fills grid)
- Border radius: `rounded-xl`
- Border: 1px `border` token + 2px platform color bottom
- Padding: `p-5`
- Hover: subtle bg shift + shadow

### 5.2 ChartCard

```
┌─────────────────────────────────────┐
│  Chart Title          [7D][30D][90D]│  ← only if standalone filter
│  ─────────────────────────────────  │
│                                     │
│         [Chart.js canvas]           │
│                                     │
└─────────────────────────────────────┘
```

- Padding: `p-5`
- Canvas height: 260px
- Chart line colors: platform accent
- Grid lines: `border` token, dashed
- Tooltip: dark bg, rounded, platform accent border

### 5.3 PostCard

```
┌────────────────────────┐
│  [Thumbnail 16:9 bg]   │  ← colored placeholder
├────────────────────────┤
│  Jan 15, 2024          │  ← caption font 12px muted
│  Caption text here...  │  ← 2 line clamp
│                        │
│  ♥ 2.4K  💬 142  ↗ 89 │  ← metric row
└────────────────────────┘
```

- Thumbnail height: 140px
- Thumbnail bg: gradient using platform color
- Border: `border` token
- Hover: lift shadow + scale 1.01

### 5.4 Sidebar Nav Item

```
  ▌ [Icon]  Twitter/X          ← active: platform color left bar + bg tint
     [Icon]  Instagram          ← inactive: text-secondary
     [Icon]  LinkedIn
```

- Active state: platform color `w-0.5` left border + `bg-opacity-10` platform tint
- Icon size: 20px
- Padding: `py-2.5 px-4`
- Transition: `transition-all 150ms`

### 5.5 Time Range Toggle

```
  [ 7D ]  [ 30D ]  [ 90D ]
```

- Active: platform color bg + white text
- Inactive: `bg-card` + `text-secondary`
- Border radius: `rounded-lg`
- Gap: `gap-1`

### 5.6 Theme Toggle

```
  [🌙]  ←→  [☀️]
```

- Pill toggle, width 56px
- Dark: moon icon visible, `bg-card`
- Light: sun icon visible, `bg-gray-100`
- Transition: `transition-transform 200ms`

---

## 6. Chart Styling

### Chart.js Global Config

```js
Chart.defaults.color = tokens.textSecondary;
Chart.defaults.borderColor = tokens.border;
Chart.defaults.font.family = 'Inter';
```

### Per-Chart Config

| Chart | Colors | Fill | Tension |
|-------|--------|------|---------|
| Line (follower) | Platform brand per line | false | 0.4 |
| Area (impressions/reach) | Platform color + 20% opacity fill | true | 0.3 |
| Bar (impressions) | Platform color per group | — | — |
| Doughnut (engagement) | `[#E1306C, #1DA1F2, #0077B5, #6366F1]` | — | — |
| Bar (post times) | Platform color + 60% opacity | — | — |

---

## 7. Platform Header (Platform Pages Only)

```css
/* Twitter example */
background: linear-gradient(
  135deg,
  rgba(29, 161, 242, 0.15) 0%,
  transparent 60%
);
border-bottom: 1px solid rgba(29, 161, 242, 0.2);
```

Height: 120px · Contains: platform icon (32px), name, handle, follower hero number

---

## 8. Spacing Scale (Tailwind)

| Token | Value | Usage |
|-------|-------|-------|
| `gap-4` | 16px | Card grids |
| `gap-6` | 24px | Section gaps |
| `p-5` | 20px | Card internal padding |
| `px-6` | 24px | Sidebar padding |
| `py-8` | 32px | Page section padding |
| `mb-6` | 24px | Between sections |

---

## 9. Responsive Breakpoints

| Breakpoint | Layout |
|------------|--------|
| `xl` (1280px+) | Sidebar visible, 4-col metric grid, 2-col chart grid |
| `lg` (1024px) | Sidebar visible, 2-col metric grid |
| `md` (768px) | Sidebar collapses to icons only |
| `< 768px` | Out of scope v1 |

---

## 10. Micro-interactions

| Element | Interaction |
|---------|-------------|
| MetricCard | `hover:scale-[1.01] hover:shadow-lg transition-all 150ms` |
| PostCard | `hover:scale-[1.02] hover:-translate-y-0.5 transition-all 150ms` |
| Nav item | `hover:bg-white/5 transition-colors 150ms` |
| Time range btn | `active:scale-95 transition-transform 100ms` |
| Theme toggle | Smooth icon crossfade `transition-opacity 200ms` |
| Chart filter change | Chart animates data update (`animation.duration: 400`) |

---

## 11. Empty & Loading States

| State | Treatment |
|-------|-----------|
| Chart loading | Pulse skeleton same dimensions as chart |
| No posts | Centered icon + "No posts in this period" |
| Delta zero | Show `—` instead of 0% |
