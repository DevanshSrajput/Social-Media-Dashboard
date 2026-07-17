import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler
} from 'chart.js'
import { useApp } from '../../context/AppContext'

ChartJS.register(
  LineElement,
  PointElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend,
  Filler
)

export function LineChart({ labels, datasets, series, color, label }) {
  const { theme } = useApp()
  const gridColor = theme === 'dark' ? '#30363D' : '#D0D7DE'
  const textColor = theme === 'dark' ? '#8B949E' : '#57606A'

  let chartData
  if (datasets) {
    chartData = { labels, datasets }
  } else if (series) {
    chartData = {
      labels: series.map((d) => d.date),
      datasets: [
        {
          label: label || 'Followers',
          data: series.map((d) => d.followers),
          borderColor: color || '#6366F1',
          backgroundColor: (color || '#6366F1') + '20',
          borderWidth: 2,
          tension: 0.4,
          pointRadius: 0,
          pointHoverRadius: 5
        }
      ]
    }
  } else {
    return null
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: !!datasets },
      tooltip: { mode: 'index', intersect: false }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { maxTicksLimit: 7, color: textColor }
      },
      y: {
        grid: { color: gridColor },
        ticks: { maxTicksLimit: 5, color: textColor }
      }
    },
    animation: { duration: 800, easing: 'easeOutQuart' }
  }

  return (
    <div className="h-[260px] w-full">
      <Line data={chartData} options={options} />
    </div>
  )
}
