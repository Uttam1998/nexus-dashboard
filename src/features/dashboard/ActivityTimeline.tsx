import { memo } from 'react'
import {
  Rocket,
  MessageSquare,
  Plus,
  RefreshCw,
  Trash2,
} from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Avatar } from '@/components/ui/Avatar'
import { formatRelativeTime } from '@/utils/format'
import type { Activity } from '@/types'

const typeIcons: Record<Activity['type'], React.ElementType> = {
  deploy: Rocket,
  comment: MessageSquare,
  create: Plus,
  update: RefreshCw,
  delete: Trash2,
}

const typeColors: Record<Activity['type'], string> = {
  deploy: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-500/10 dark:text-emerald-400',
  comment: 'text-blue-600 bg-blue-50 dark:bg-blue-500/10 dark:text-blue-400',
  create: 'text-primary-600 bg-primary-50 dark:bg-primary-500/10 dark:text-primary-400',
  update: 'text-amber-600 bg-amber-50 dark:bg-amber-500/10 dark:text-amber-400',
  delete: 'text-rose-600 bg-rose-50 dark:bg-rose-500/10 dark:text-rose-400',
}

interface ActivityTimelineProps {
  activities: Activity[]
}

export const ActivityTimeline = memo(function ActivityTimeline({ activities }: ActivityTimelineProps) {
  return (
    <Card>
      <h3 className="mb-4 text-sm font-semibold text-text-primary">Recent Activity</h3>
      <div className="space-y-4">
        {activities.map((activity) => {
          const Icon = typeIcons[activity.type]
          return (
            <div key={activity.id} className="flex items-start gap-3">
              <Avatar name={activity.user} size="sm" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-primary">
                  <span className="font-medium">{activity.user}</span>{' '}
                  <span className="text-text-secondary">{activity.action}</span>{' '}
                  <span className="font-medium">{activity.target}</span>
                </p>
                <p className="mt-0.5 text-xs text-text-muted">
                  {formatRelativeTime(activity.timestamp)}
                </p>
              </div>
              <div className={`rounded-lg p-1.5 ${typeColors[activity.type]}`}>
                <Icon className="h-3.5 w-3.5" />
              </div>
            </div>
          )
        })}
      </div>
    </Card>
  )
})
