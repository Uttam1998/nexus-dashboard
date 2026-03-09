import { delay } from './api'
import { mockRevenueData, mockUserGrowthData } from './mock/analytics'
import { mockActivities } from './mock/activities'
import type { MetricData } from '@/types'

export async function fetchMetrics(): Promise<MetricData[]> {
  await delay(500)
  return [
    {
      title: 'Total Revenue',
      value: '$45.2K',
      change: 12.5,
      changeLabel: 'vs last month',
      icon: 'dollar-sign',
      sparkline: [28, 32, 35, 30, 38, 42, 40, 45],
    },
    {
      title: 'Active Users',
      value: '2,350',
      change: 8.2,
      changeLabel: 'vs last month',
      icon: 'users',
      sparkline: [1800, 1900, 2000, 2050, 2150, 2200, 2280, 2350],
    },
    {
      title: 'Conversion Rate',
      value: '3.1%',
      change: -0.4,
      changeLabel: 'vs last month',
      icon: 'trending-up',
      sparkline: [3.8, 3.5, 3.2, 3.6, 3.4, 3.0, 3.1, 3.1],
    },
    {
      title: 'Monthly Growth',
      value: '+12.5%',
      change: 4.1,
      changeLabel: 'vs last month',
      icon: 'bar-chart-3',
      sparkline: [6, 7, 8, 9, 8.5, 10, 11, 12.5],
    },
  ]
}

export async function fetchRevenueChart() {
  await delay(400)
  return mockRevenueData
}

export async function fetchUserGrowthChart() {
  await delay(450)
  return mockUserGrowthData
}

export async function fetchRecentActivity() {
  await delay(350)
  return mockActivities
}
