import { Card } from '@/components/ui/Card'
import { cn } from '@/utils/cn'

interface ChartCardProps {
  title: string
  subtitle?: string
  actions?: React.ReactNode
  children: React.ReactNode
  className?: string
}

export function ChartCard({ title, subtitle, actions, children, className }: ChartCardProps) {
  return (
    <Card className={cn('flex flex-col', className)}>
      <div className="mb-4 flex items-start justify-between">
        <div>
          <h3 className="text-sm font-semibold text-text-primary">{title}</h3>
          {subtitle && <p className="mt-0.5 text-xs text-text-muted">{subtitle}</p>}
        </div>
        {actions && <div>{actions}</div>}
      </div>
      <div className="flex-1 min-h-0">{children}</div>
    </Card>
  )
}
