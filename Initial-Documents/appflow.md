# App Flow — Social Media Analytics Dashboard

---

## 1. Project Structure

```
social-dashboard/
├── public/
│   └── favicon.ico
├── src/
│   ├── main.jsx                  # React + Router entry
│   ├── App.jsx                   # Root: AppContext + Router
│   │
│   ├── context/
│   │   └── AppContext.jsx         # theme, timeRange global state
│   │
│   ├── data/
│   │   ├── twitter.js             # Mock data for Twitter
│   │   ├── instagram.js           # Mock data for Instagram
│   │   ├── linkedin.js            # Mock data for LinkedIn
│   │   └── index.js               # Aggregated export
│   │
│   ├── hooks/
│   │   ├── useTheme.js            # Dark/light toggle + localStorage
│   │   └── usePlatformData.js     # Filtered data by timeRange
│   │
│   ├── layout/
│   │   ├── RootLayout.jsx         # Sidebar + main area shell
│   │   ├── Sidebar.jsx            # Nav links + theme toggle
│   │   └── Topbar.jsx             # Page title + time range filter
│   │
│   ├── pages/
│   │   ├── Overview.jsx           # Route: /
│   │   ├── TwitterPage.jsx        # Route: /twitter
│   │   ├── InstagramPage.jsx      # Route: /instagram
│   │   └── LinkedInPage.jsx       # Route: /linkedin
│   │
│   ├── components/
│   │   ├── metrics/
│   │   │   ├── MetricCard.jsx
│   │   │   └── MetricGrid.jsx
│   │   ├── charts/
│   │   │   ├── LineChart.jsx
│   │   │   ├── AreaChart.jsx
│   │   │   ├── BarChart.jsx
│   │   │   └── DoughnutChart.jsx
│   │   ├── posts/
│   │   │   ├── PostCard.jsx
│   │   │   └── PostGrid.jsx
│   │   └── ui/
│   │       ├── TimeRangeFilter.jsx
│   │       ├── ThemeToggle.jsx
│   │       ├── PlatformBadge.jsx
│   │       └── SkeletonCard.jsx
│   │
│   └── styles/
│       └── index.css              # Tailwind directives + CSS vars
│
├── index.html
├── vite.config.js
├── tailwind.config.js
└── package.json
```

---

## 2. Routing

```jsx
// main.jsx
<BrowserRouter>
  <AppProvider>
    <App />
  </AppProvider>
</BrowserRouter>

// App.jsx
<Routes>
  <Route path="/" element={<RootLayout />}>
    <Route index element={<Overview />} />
    <Route path="twitter" element={<TwitterPage />} />
    <Route path="instagram" element={<InstagramPage />} />
    <Route path="linkedin" element={<LinkedInPage />} />
  </Route>
</Routes>
```

`RootLayout` renders `<Sidebar>` + `<Topbar>` + `<Outlet />`.  
Active route determines which page fills the `<Outlet>`.

---

## 3. Global State — AppContext

```jsx
// context/AppContext.jsx
const AppContext = createContext();

export function AppProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem('theme') || 'dark'
  );
  const [timeRange, setTimeRange] = useState('30d');

  useEffect(() => {
    localStorage.setItem('theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  const toggleTheme = () =>
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <AppContext.Provider value={{ theme, toggleTheme, timeRange, setTimeRange }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);
```

---

## 4. Mock Data Structure

### 4.1 Platform Config

```js
// data/index.js
export const PLATFORMS = {
  twitter: {
    id: 'twitter',
    name: 'Twitter / X',
    handle: '@yourhandle',
    color: '#1DA1F2',
    icon: 'Twitter',          // lucide-react icon name
    gradient: 'rgba(29,161,242,0.15)'
  },
  instagram: {
    id: 'instagram',
    name: 'Instagram',
    handle: '@yourhandle',
    color: '#E1306C',
    icon: 'Instagram',
    gradient: 'rgba(225,48,108,0.15)'
  },
  linkedin: {
    id: 'linkedin',
    name: 'LinkedIn',
    handle: 'Your Name',
    color: '#0077B5',
    icon: 'Linkedin',
    gradient: 'rgba(0,119,181,0.15)'
  }
};
```

### 4.2 Summary Data

```js
// data/twitter.js (same shape for all platforms)
export const summary = {
  followers: 12540,
  followerDelta: 4.2,          // % vs prev period
  engagementRate: 3.8,
  engagementDelta: -0.3,
  impressions: 284000,
  impressionsDelta: 11.5,
  reach: 196000,
  reachDelta: 8.9
};
```

### 4.3 Time Series Generator

```js
// data/twitter.js
function generateSeries(days, baseFollowers) {
  return Array.from({ length: days }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - i));
    return {
      date: date.toISOString().split('T')[0],
      followers: baseFollowers + Math.floor(Math.random() * 50 * i),
      impressions: 8000 + Math.floor(Math.random() * 4000),
      reach: 5500 + Math.floor(Math.random() * 3000),
      likes: 200 + Math.floor(Math.random() * 300),
      comments: 20 + Math.floor(Math.random() * 80),
      shares: 10 + Math.floor(Math.random() * 50),
      engagementRate: parseFloat((2.5 + Math.random() * 3).toFixed(2))
    };
  });
}

export const series = {
  '7d': generateSeries(7, 12000),
  '30d': generateSeries(30, 11200),
  '90d': generateSeries(90, 9800)
};
```

### 4.4 Posts Data

```js
export const posts = Array.from({ length: 6 }, (_, i) => ({
  id: `tw-${i}`,
  platform: 'twitter',
  date: '2024-01-' + String(15 - i).padStart(2, '0'),
  caption: [
    'Excited to share our latest product update! 🚀',
    'What a week! Here are 5 things we learned...',
    'Big announcement coming tomorrow. Stay tuned 👀',
    'Behind the scenes of our team offsite ✨',
    'Thread: How we scaled to 10k users in 30 days 🧵',
    'Thank you for 10K followers! You make this worth it ❤️'
  ][i],
  thumbnailColor: '#1A3A5C',
  likes: 2400 - i * 200,
  comments: 142 - i * 10,
  shares: 89 - i * 8,
  saves: 34 - i * 3,
  impressions: 18500 - i * 1200,
  reach: 14200 - i * 900
}));
```

---

## 5. Custom Hook — usePlatformData

```js
// hooks/usePlatformData.js
import { useApp } from '../context/AppContext';
import { twitter, instagram, linkedin } from '../data';

const dataMap = { twitter, instagram, linkedin };

export function usePlatformData(platform) {
  const { timeRange } = useApp();
  const data = dataMap[platform];

  return {
    summary: data.summary,
    series: data.series[timeRange],          // filtered by current range
    posts: data.posts,
    platform: data.config
  };
}
```

---

## 6. Component Data Flow

```
AppContext (theme, timeRange)
    │
    ├── Topbar
    │     └── TimeRangeFilter → setTimeRange()
    │
    ├── Sidebar
    │     └── ThemeToggle → toggleTheme()
    │
    └── <Outlet> (current page)
          │
          └── usePlatformData(platform)
                ├── MetricGrid
                │     └── MetricCard × 4
                ├── ChartCard (LineChart)
                ├── ChartCard (AreaChart)
                ├── ChartCard (DoughnutChart)
                ├── ChartCard (BarChart)
                └── PostGrid
                      └── PostCard × 6
```

---

## 7. Chart Integration Pattern

```jsx
// components/charts/LineChart.jsx
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS, LineElement, PointElement,
  LinearScale, CategoryScale, Tooltip, Legend, Filler
} from 'chart.js';

ChartJS.register(LineElement, PointElement, LinearScale,
  CategoryScale, Tooltip, Legend, Filler);

export function LineChart({ series, color, label }) {
  const data = {
    labels: series.map(d => d.date),
    datasets: [{
      label,
      data: series.map(d => d.followers),
      borderColor: color,
      backgroundColor: color + '20',    // 12% opacity fill
      borderWidth: 2,
      tension: 0.4,
      pointRadius: 0,
      pointHoverRadius: 5
    }]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { maxTicksLimit: 7 }
      },
      y: {
        grid: { color: '#30363D' },
        ticks: { maxTicksLimit: 5 }
      }
    },
    animation: { duration: 400 }
  };

  return (
    <div style={{ height: 260 }}>
      <Line data={data} options={options} />
    </div>
  );
}
```

---

## 8. Tailwind Config

```js
// tailwind.config.js
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace']
      },
      colors: {
        twitter: '#1DA1F2',
        instagram: '#E1306C',
        linkedin: '#0077B5',
        overview: '#6366F1'
      }
    }
  }
};
```

---

## 9. User Journey

```
User opens app
    │
    ├── [1] Dark mode loads (localStorage check)
    │
    ├── [2] Overview page renders (/ route)
    │         │
    │         ├── Sees all 3 platforms summary cards
    │         ├── Sees cross-platform line chart (30D default)
    │         └── Sees top post from each platform
    │
    ├── [3] User clicks "7D" toggle
    │         └── timeRange → '7d'
    │               └── All charts + cards re-render with 7-day data
    │
    ├── [4] User clicks "Twitter/X" in sidebar
    │         └── Navigate to /twitter
    │               ├── Platform header fades in (blue gradient)
    │               ├── Twitter-specific metric cards render
    │               ├── 4 charts render (line, area, doughnut, bar)
    │               └── 6 top posts render in grid
    │
    ├── [5] User clicks "Sort: Likes ▾" on posts
    │         └── Posts re-sort client-side by likes desc
    │
    ├── [6] User toggles to light mode
    │         └── theme → 'light'
    │               ├── localStorage updated
    │               └── document.documentElement class toggled
    │
    └── [7] User navigates Instagram / LinkedIn
              └── Same experience, platform brand colors change
```

---

## 10. Package.json Dependencies

```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.22.0",
    "chart.js": "^4.4.0",
    "react-chartjs-2": "^5.2.0",
    "lucide-react": "^0.383.0"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.2.0",
    "autoprefixer": "^10.4.17",
    "postcss": "^8.4.35",
    "tailwindcss": "^3.4.1",
    "vite": "^5.1.0"
  }
}
```

---

## 11. Setup Commands

```bash
npm create vite@latest social-dashboard -- --template react
cd social-dashboard
npm install react-router-dom chart.js react-chartjs-2 lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm run dev
```
