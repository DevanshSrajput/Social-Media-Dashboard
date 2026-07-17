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

export function AreaChart({ series, color }) {
  const { theme } = useApp()
  const gridColor = theme === 'dark' ? '#30363D' : '#D0D7DE'
  const textColor = theme === 'dark' ? '#8B949E' : '#57606A'

  if (!series) return null

  const chartData = {
    labels: series.map((d) => d.date),
    datasets: [
      {
        label: 'Impressions',
        data: series.map((d) => d.impressions),
        borderColor: color,
        backgroundColor: color + '20',
        fill: true,
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 5
      },
      {
        label: 'Reach',
        data: series.map((d) => d.reach),
        borderColor: color + '80',
        backgroundColor: color + '05',
        fill: true,
        tension: 0.3,
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 5
      }
    ]
  }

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
