import { memo } from 'react'
import { motion } from 'framer-motion'
import {
  DollarSign,
  Users,
  TrendingUp,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import type { MetricData } from '@/types'
import { Area, AreaChart, ResponsiveContainer } from 'recharts'

const iconMap: Record<string, React.ElementType> = {
  'dollar-sign': DollarSign,
  users: Users,
  'trending-up': TrendingUp,
  'bar-chart-3': BarChart3,
}

interface MetricCardProps {
  metric: MetricData
  index: number
}

export const MetricCard = memo(function MetricCard({ metric, index }: MetricCardProps) {
  const Icon = iconMap[metric.icon] || BarChart3
  const isPositive = metric.change >= 0

  const sparklineData = metric.sparkline?.map((value, i) => ({ value, index: i })) ?? []

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <Card className="relative overflow-hidden">
        <div className="flex items-start justify-between">
          <div className="space-y-3">
            <p className="text-sm font-medium text-text-secondary">{metric.title}</p>
            <p className="text-2xl font-bold tracking-tight text-text-primary">{metric.value}</p>
            <div className="flex items-center gap-1.5">
              <span
                className={`inline-flex items-center gap-0.5 text-xs font-semibold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}
              >
                {isPositive ? (
                  <ArrowUpRight className="h-3.5 w-3.5" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5" />
                )}
                {Math.abs(metric.change)}%
              </span>
              <span className="text-xs text-text-muted">{metric.changeLabel}</span>
            </div>
          </div>
          <div className="flex flex-col items-end gap-3">
            <div className="rounded-lg bg-primary-50 p-2 dark:bg-primary-500/10">
              <Icon className="h-5 w-5 text-primary-600 dark:text-primary-400" />
            </div>
            {sparklineData.length > 0 && (
              <div className="h-10 w-20">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={sparklineData}>
                    <defs>
                      <linearGradient id={`sparkline-${index}`} x1="0" y1="0" x2="0" y2="1">
                        <stop
                          offset="0%"
                          stopColor={isPositive ? '#10b981' : '#f43f5e'}
                          stopOpacity={0.3}
                        />
                        <stop
                          offset="100%"
                          stopColor={isPositive ? '#10b981' : '#f43f5e'}
                          stopOpacity={0}
                        />
                      </linearGradient>
                    </defs>
                    <Area
                      type="monotone"
                      dataKey="value"
                      stroke={isPositive ? '#10b981' : '#f43f5e'}
                      strokeWidth={1.5}
                      fill={`url(#sparkline-${index})`}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  )
})
