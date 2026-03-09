import type { RevenueData, UserGrowthData, TrafficSource, DeviceData, ChartDataPoint } from '@/types'

export const mockRevenueData: RevenueData[] = [
  { month: 'Jan', revenue: 32000, target: 30000 },
  { month: 'Feb', revenue: 28000, target: 31000 },
  { month: 'Mar', revenue: 35000, target: 32000 },
  { month: 'Apr', revenue: 40000, target: 34000 },
  { month: 'May', revenue: 38000, target: 36000 },
  { month: 'Jun', revenue: 42000, target: 38000 },
  { month: 'Jul', revenue: 39000, target: 40000 },
  { month: 'Aug', revenue: 45000, target: 41000 },
  { month: 'Sep', revenue: 48000, target: 43000 },
  { month: 'Oct', revenue: 44000, target: 45000 },
  { month: 'Nov', revenue: 50000, target: 46000 },
  { month: 'Dec', revenue: 52000, target: 48000 },
]

export const mockUserGrowthData: UserGrowthData[] = [
  { month: 'Jan', users: 1200, newUsers: 180 },
  { month: 'Feb', users: 1350, newUsers: 210 },
  { month: 'Mar', users: 1480, newUsers: 195 },
  { month: 'Apr', users: 1650, newUsers: 240 },
  { month: 'May', users: 1820, newUsers: 230 },
  { month: 'Jun', users: 1950, newUsers: 200 },
  { month: 'Jul', users: 2080, newUsers: 190 },
  { month: 'Aug', users: 2200, newUsers: 220 },
  { month: 'Sep', users: 2380, newUsers: 260 },
  { month: 'Oct', users: 2500, newUsers: 210 },
  { month: 'Nov', users: 2650, newUsers: 240 },
  { month: 'Dec', users: 2850, newUsers: 280 },
]

export const mockTrafficSources: TrafficSource[] = [
  { name: 'Organic Search', value: 42, color: '#6366f1' },
  { name: 'Direct', value: 28, color: '#8b5cf6' },
  { name: 'Social Media', value: 18, color: '#a78bfa' },
  { name: 'Referral', value: 8, color: '#c4b5fd' },
  { name: 'Email', value: 4, color: '#ddd6fe' },
]

export const mockDeviceData: DeviceData[] = [
  { device: 'Desktop', sessions: 14500, percentage: 58 },
  { device: 'Mobile', sessions: 8200, percentage: 33 },
  { device: 'Tablet', sessions: 2300, percentage: 9 },
]

export const mockGrowthOverTime: ChartDataPoint[] = [
  { name: 'Week 1', users: 120, revenue: 8400, sessions: 3200 },
  { name: 'Week 2', users: 145, revenue: 9100, sessions: 3800 },
  { name: 'Week 3', users: 138, revenue: 8800, sessions: 3500 },
  { name: 'Week 4', users: 162, revenue: 10200, sessions: 4100 },
  { name: 'Week 5', users: 178, revenue: 11400, sessions: 4600 },
  { name: 'Week 6', users: 190, revenue: 12000, sessions: 4900 },
  { name: 'Week 7', users: 205, revenue: 12800, sessions: 5200 },
  { name: 'Week 8', users: 218, revenue: 13500, sessions: 5600 },
  { name: 'Week 9', users: 235, revenue: 14200, sessions: 5900 },
  { name: 'Week 10', users: 248, revenue: 15000, sessions: 6300 },
  { name: 'Week 11', users: 260, revenue: 15800, sessions: 6700 },
  { name: 'Week 12', users: 280, revenue: 16500, sessions: 7100 },
]

export const mockSessionDuration: ChartDataPoint[] = [
  { name: '0-30s', value: 1200 },
  { name: '30s-1m', value: 2800 },
  { name: '1-3m', value: 4500 },
  { name: '3-5m', value: 3200 },
  { name: '5-10m', value: 2100 },
  { name: '10m+', value: 900 },
]
