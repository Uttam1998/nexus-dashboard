import { useQuery } from '@tanstack/react-query'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/ui/PageHeader'
import { MetricCardSkeleton, ChartSkeleton } from '@/components/ui/Skeleton'
import { ChartCard } from '@/components/charts/ChartCard'
import { MetricCard } from '@/features/dashboard/MetricCard'
import { ActivityTimeline } from '@/features/dashboard/ActivityTimeline'
import {
  fetchMetrics,
  fetchRevenueChart,
  fetchUserGrowthChart,
  fetchRecentActivity,
} from '@/services/dashboardService'
import { useThemeStore } from '@/store/themeStore'

const tooltipStyle = {
  contentStyle: {
    borderRadius: '0.75rem',
    border: '1px solid var(--color-border)',
    backgroundColor: 'var(--color-surface)',
    fontSize: '0.75rem',
    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
  },
}

export default function DashboardPage() {
  const { theme } = useThemeStore()
  const gridColor = theme === 'dark' ? '#1e293b' : '#f1f5f9'
  const textColor = theme === 'dark' ? '#94a3b8' : '#64748b'

  const metricsQuery = useQuery({ queryKey: ['metrics'], queryFn: fetchMetrics, staleTime: 5 * 60_000 })
  const revenueQuery = useQuery({ queryKey: ['revenue-chart'], queryFn: fetchRevenueChart, staleTime: 5 * 60_000 })
  const growthQuery = useQuery({ queryKey: ['user-growth-chart'], queryFn: fetchUserGrowthChart, staleTime: 5 * 60_000 })
  const activityQuery = useQuery({ queryKey: ['recent-activity'], queryFn: fetchRecentActivity, staleTime: 5 * 60_000 })

  return (
    <PageContainer>
      <PageHeader title="Dashboard" description="Welcome back, Alex. Here's what's happening." />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metricsQuery.isLoading
          ? Array.from({ length: 4 }).map((_, i) => <MetricCardSkeleton key={i} />)
          : metricsQuery.data?.map((metric, i) => (
              <MetricCard key={metric.title} metric={metric} index={i} />
            ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {revenueQuery.isLoading ? (
          <ChartSkeleton />
        ) : (
          <ChartCard title="Revenue Overview" subtitle="Monthly revenue vs target">
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={revenueQuery.data}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v / 1000}K`} />
                <Tooltip {...tooltipStyle} />
                <Area type="monotone" dataKey="revenue" stroke="#6366f1" strokeWidth={2} fill="url(#revenueGrad)" name="Revenue" />
                <Area type="monotone" dataKey="target" stroke="#a5b4fc" strokeWidth={1.5} strokeDasharray="5 5" fill="none" name="Target" />
              </AreaChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {growthQuery.isLoading ? (
          <ChartSkeleton />
        ) : (
          <ChartCard title="User Growth" subtitle="Total and new users per month">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={growthQuery.data}>
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: textColor }} axisLine={false} tickLine={false} />
                <Tooltip {...tooltipStyle} />
                <Bar dataKey="users" fill="#6366f1" radius={[4, 4, 0, 0]} name="Total Users" />
                <Bar dataKey="newUsers" fill="#a78bfa" radius={[4, 4, 0, 0]} name="New Users" />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {activityQuery.isLoading ? (
          <ChartSkeleton />
        ) : (
          <ActivityTimeline activities={activityQuery.data ?? []} />
        )}

        <ChartCard title="Quick Stats" subtitle="Revenue distribution by source">
          <div className="grid grid-cols-2 gap-4 pt-2">
            {[
              { label: 'Subscriptions', value: '$32.4K', pct: 62, color: 'bg-primary-500' },
              { label: 'One-time', value: '$8.1K', pct: 18, color: 'bg-violet-500' },
              { label: 'Add-ons', value: '$4.2K', pct: 12, color: 'bg-emerald-500' },
              { label: 'Services', value: '$2.8K', pct: 8, color: 'bg-amber-500' },
            ].map((item) => (
              <div key={item.label} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-text-secondary">{item.label}</span>
                  <span className="text-xs font-semibold text-text-primary">{item.value}</span>
                </div>
                <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                  <div
                    className={`h-full rounded-full ${item.color} transition-all duration-500`}
                    style={{ width: `${item.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </PageContainer>
  )
}
