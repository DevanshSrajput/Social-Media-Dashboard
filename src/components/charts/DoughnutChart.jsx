import { Doughnut } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'
import { useApp } from '../../context/AppContext'

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend
)

export function DoughnutChart({ data, labels }) {
  const { theme } = useApp()
  const textColor = theme === 'dark' ? '#8B949E' : '#57606A'
  const gridColor = theme === 'dark' ? '#30363D' : '#D0D7DE'

  if (!data) return null

  const chartData = {
    labels: labels || ['Likes', 'Comments', 'Shares', 'Saves'],
    datasets: [
      {
        data,
        backgroundColor: ['#E1306C', '#1DA1F2', '#0077B5', '#6366F1'],
        borderColor: theme === 'dark' ? '#1C2128' : '#FFFFFF',
        borderWidth: 2
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { mode: 'index', intersect: true }
    },
    cutout: '65%',
    animation: { duration: 800, easing: 'easeOutQuart' }
  }

  return (
    <div className="h-[260px] w-full flex items-center justify-center relative">
      <Doughnut data={chartData} options={options} />
      <div className="absolute flex flex-col items-center justify-center pointer-events-none">
        <span className="text-xs font-semibold text-light-textSecondary dark:text-dark-textSecondary font-sans uppercase tracking-wider">
          Breakdown
        </span>
        <span className="text-xl font-bold font-mono text-light-textPrimary dark:text-dark-textPrimary mt-0.5">
          {new Intl.NumberFormat().format(data.reduce((a, b) => a + b, 0))}
        </span>
      </div>
    </div>
  )
}
