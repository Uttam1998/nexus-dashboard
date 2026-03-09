import { useQuery } from '@tanstack/react-query'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from 'recharts'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/ui/PageHeader'
import { ChartSkeleton } from '@/components/ui/Skeleton'
import { ChartCard } from '@/components/charts/ChartCard'
import { Card } from '@/components/ui/Card'
import {
  fetchTrafficSources,
  fetchGrowthOverTime,
  fetchDeviceData,
  fetchSessionDuration,
} from '@/services/analyticsService'
import { useThemeStore } from '@/store/themeStore'

export default function AnalyticsPage() {
  const { theme } = useThemeStore()
  const gridColor = theme === 'dark' ? '#1e293b' : '#f1f5f9'
  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b'

  const tooltipStyle = {
    contentStyle: {
      borderRadius: '0.75rem',
      border: '1px solid var(--color-border)',
      backgroundColor: 'var(--color-surface)',
      fontSize: '0.75rem',
      boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
    },
  }

  const trafficQuery = useQuery({ queryKey: ['traffic-sources'], queryFn: fetchTrafficSources, staleTime: 5 * 60_000 })
  const growthQuery = useQuery({ queryKey: ['growth-over-time'], queryFn: fetchGrowthOverTime, staleTime: 5 * 60_000 })
  const deviceQuery = useQuery({ queryKey: ['device-data'], queryFn: fetchDeviceData, staleTime: 5 * 60_000 })
  const sessionQuery = useQuery({ queryKey: ['session-duration'], queryFn: fetchSessionDuration, staleTime: 5 * 60_000 })

  return (
    <PageContainer>
      <PageHeader title="Analytics" description="Detailed insights into your platform performance." />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {trafficQuery.isLoading ? (
          <ChartSkeleton />
        ) : (
          <ChartCard title="Traffic Sources" subtitle="Where your visitors come from">
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={280}>
                <PieChart>
                  <Pie
                    data={trafficQuery.data}
                    cx="50%"
                    cy="50%"
                    innerRadius={70}
                    outerRadius={110}
                    paddingAngle={4}
                    dataKey="value"
                    nameKey="name"
                    strokeWidth={0}
                  >
                    {trafficQuery.data?.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip {...tooltipStyle} />
                  <Legend
                    verticalAlign="bottom"
                    iconType="circle"
                    iconSize={8}
                    formatter={(value) => <span className="text-xs text-text-secondary">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </ChartCard>
        )}

        {growthQuery.isLoading ? (
          <ChartSkeleton />
        ) : (
          <ChartCard title="Growth Over Time" subtitle="Users, revenue, and sessions trend">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={growthQuery.data}>
                <defs>
                  <linearGradient id="usersGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="sessionsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Area type="monotone" dataKey="users" stroke="#6366f1" strokeWidth={2} fill="url(#usersGrad)" name="Users" />
                <Area type="monotone" dataKey="sessions" stroke="#8b5cf6" strokeWidth={1.5} fill="url(#sessionsGrad)" name="Sessions" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {deviceQuery.isLoading ? (
          <ChartSkeleton />
        ) : (
          <ChartCard title="Device Usage" subtitle="Sessions by device type">
            <div className="space-y-4 pt-2">
              {deviceQuery.data?.map((device) => (
                <div key={device.device} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-text-primary font-medium">{device.device}</span>
                    <span className="text-text-secondary">
                      {device.sessions.toLocaleString()} ({device.percentage}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-primary-500 transition-all duration-700"
                      style={{ width: `${device.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </ChartCard>
        )}

        {sessionQuery.isLoading ? (
          <ChartSkeleton />
        ) : (
          <ChartCard title="Session Duration" subtitle="Distribution of visit lengths">
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={sessionQuery.data}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="name" tick={{ fontSize: 11, fill: textColor }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} name="Sessions" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        )}
      </div>

      <Card>
        <h3 className="mb-4 text-sm font-semibold text-text-primary">Key Insights</h3>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {[
            { label: 'Avg. Session Duration', value: '4m 32s', change: '+12%' },
            { label: 'Bounce Rate', value: '32.4%', change: '-5.2%' },
            { label: 'Pages per Session', value: '3.8', change: '+8.1%' },
          ].map((insight) => (
            <div key={insight.label} className="rounded-lg bg-surface-secondary p-4">
              <p className="text-xs text-text-muted">{insight.label}</p>
              <p className="mt-1 text-xl font-bold text-text-primary">{insight.value}</p>
              <p className="mt-0.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                {insight.change}
              </p>
            </div>
          ))}
        </div>
      </Card>
    </PageContainer>
  )
}
