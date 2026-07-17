import { Bar } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  BarElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
} from 'chart.js'
import { useApp } from '../../context/AppContext'

ChartJS.register(
  BarElement,
  LinearScale,
  CategoryScale,
  Tooltip,
  Legend
)

export function BarChart({ labels, datasets, data, color, label }) {
  const { theme } = useApp()
  const gridColor = theme === 'dark' ? '#30363D' : '#D0D7DE'
  const textColor = theme === 'dark' ? '#8B949E' : '#57606A'

  let chartData
  if (datasets) {
    chartData = { labels, datasets }
  } else if (data) {
    chartData = {
      labels: labels || ['12 AM', '2 AM', '4 AM', '6 AM', '8 AM', '10 AM', '12 PM', '2 PM', '4 PM', '6 PM', '8 PM', '10 PM'],
      datasets: [
        {
          label: label || 'Engagement',
          data,
          backgroundColor: color ? color + '99' : '#6366F199',
          borderRadius: 4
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
        ticks: { color: textColor }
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
      <Bar data={chartData} options={options} />
    </div>
  )
}
