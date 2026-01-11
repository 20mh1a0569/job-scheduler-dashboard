'use client';

interface JobStatsProps {
  stats: {
    pending: number
    running: number
    completed: number
    failed: number
    total: number
  }
}

export function JobStats({ stats }: JobStatsProps) {
  const statCards = [
    {
      title: 'Total Jobs',
      value: stats.total,
      icon: '�',
      bgColor: 'bg-gradient-to-r from-gray-500 to-gray-600',
      textColor: 'text-white'
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: '⏳',
      bgColor: 'bg-gradient-to-r from-yellow-500 to-orange-500',
      textColor: 'text-white'
    },
    {
      title: 'Running',
      value: stats.running,
      icon: '🚀',
      bgColor: 'bg-gradient-to-r from-blue-500 to-blue-600',
      textColor: 'text-white'
    },
    {
      title: 'Completed',
      value: stats.completed,
      icon: '✅',
      bgColor: 'bg-gradient-to-r from-green-500 to-emerald-600',
      textColor: 'text-white'
    },
    {
      title: 'Failed',
      value: stats.failed,
      icon: '❌',
      bgColor: 'bg-gradient-to-r from-red-500 to-red-600',
      textColor: 'text-white'
    }
  ]

  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
      {statCards.map((stat, index) => (
        <div key={index} className={`${stat.bgColor} ${stat.textColor} p-6 rounded-xl shadow-lg transform hover:scale-105 transition-all duration-300`}>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-3xl font-bold">{stat.value}</div>
              <div className="text-sm opacity-90 font-medium">{stat.title}</div>
            </div>
            <div className="text-3xl opacity-80">{stat.icon}</div>
          </div>
        </div>
      ))}
    </div>
  )
}