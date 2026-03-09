export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  role: 'admin' | 'user' | 'editor'
}

export interface Customer {
  id: string
  name: string
  email: string
  avatar?: string
  status: 'active' | 'inactive' | 'churned'
  plan: 'free' | 'starter' | 'pro' | 'enterprise'
  joinedDate: string
  revenue: number
  lastActive: string
}

export interface MetricData {
  title: string
  value: string
  change: number
  changeLabel: string
  icon: string
  sparkline?: number[]
}

export interface ChartDataPoint {
  name: string
  value?: number
  [key: string]: string | number | undefined
}

export interface RevenueData {
  month: string
  revenue: number
  target: number
}

export interface UserGrowthData {
  month: string
  users: number
  newUsers: number
}

export interface TrafficSource {
  name: string
  value: number
  color: string
}

export interface DeviceData {
  device: string
  sessions: number
  percentage: number
}

export interface Activity {
  id: string
  user: string
  avatar?: string
  action: string
  target: string
  timestamp: string
  type: 'create' | 'update' | 'delete' | 'comment' | 'deploy'
}

export interface Project {
  id: string
  title: string
  description: string
  status: 'active' | 'completed' | 'on-hold' | 'archived'
  progress: number
  dueDate: string
  team: { name: string; avatar?: string }[]
  category: string
  priority: 'low' | 'medium' | 'high' | 'critical'
}

export interface Report {
  id: string
  title: string
  type: 'analytics' | 'financial' | 'performance' | 'audit'
  date: string
  status: 'ready' | 'generating' | 'scheduled'
  size: string
}

export interface NotificationSettings {
  email: boolean
  push: boolean
  sms: boolean
  weeklyDigest: boolean
  securityAlerts: boolean
}

export interface ProfileSettings {
  name: string
  email: string
  bio: string
  timezone: string
  language: string
}

export interface AppearanceSettings {
  theme: 'light' | 'dark' | 'system'
  density: 'comfortable' | 'compact'
  language: string
}

export type NavItem = {
  label: string
  path: string
  icon: string
}
