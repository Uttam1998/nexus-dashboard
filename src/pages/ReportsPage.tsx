import { useQuery } from '@tanstack/react-query'
import {
  FileText,
  Download,
  Clock,
  CalendarClock,
  CheckCircle2,
  Loader2,
  BarChart3,
  Shield,
  TrendingUp,
  DollarSign,
} from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { fetchReports } from '@/services/reportService'
import { formatDate } from '@/utils/format'
import type { Report } from '@/types'

const statusConfig: Record<Report['status'], { label: string; variant: 'success' | 'warning' | 'info'; icon: React.ElementType }> = {
  ready: { label: 'Ready', variant: 'success', icon: CheckCircle2 },
  generating: { label: 'Generating', variant: 'warning', icon: Loader2 },
  scheduled: { label: 'Scheduled', variant: 'info', icon: CalendarClock },
}

const typeIcons: Record<Report['type'], React.ElementType> = {
  analytics: BarChart3,
  financial: DollarSign,
  performance: TrendingUp,
  audit: Shield,
}

export default function ReportsPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['reports'],
    queryFn: fetchReports,
    staleTime: 5 * 60_000,
  })

  return (
    <PageContainer>
      <PageHeader
        title="Reports"
        description="View and download generated reports."
        actions={
          <Button size="sm">
            <FileText className="h-4 w-4" />
            Generate Report
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Reports', value: '24', icon: FileText, color: 'bg-primary-50 text-primary-600 dark:bg-primary-500/10 dark:text-primary-400' },
          { label: 'Ready', value: '18', icon: CheckCircle2, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-400' },
          { label: 'Generating', value: '3', icon: Loader2, color: 'bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400' },
          { label: 'Scheduled', value: '3', icon: Clock, color: 'bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400' },
        ].map((stat) => (
          <Card key={stat.label}>
            <div className="flex items-center gap-3">
              <div className={`rounded-lg p-2 ${stat.color}`}>
                <stat.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs text-text-muted">{stat.label}</p>
                <p className="text-xl font-bold text-text-primary">{stat.value}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      <Card className="!p-0 overflow-hidden">
        <div className="p-4 border-b border-border">
          <h3 className="text-sm font-semibold text-text-primary">All Reports</h3>
        </div>
        {isLoading ? (
          <div className="p-4 space-y-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Skeleton key={i} className="h-14 w-full" />
            ))}
          </div>
        ) : (
          <div className="divide-y divide-border">
            {data?.map((report) => {
              const status = statusConfig[report.status]
              const TypeIcon = typeIcons[report.type]
              return (
                <div
                  key={report.id}
                  className="flex items-center justify-between px-4 py-3.5 hover:bg-surface-hover transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-surface-secondary p-2">
                      <TypeIcon className="h-4 w-4 text-text-secondary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{report.title}</p>
                      <p className="text-xs text-text-muted">
                        {formatDate(report.date)} · {report.size}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge variant={status.variant}>
                      <status.icon className={`mr-1 h-3 w-3 ${report.status === 'generating' ? 'animate-spin' : ''}`} />
                      {status.label}
                    </Badge>
                    {report.status === 'ready' && (
                      <Button variant="ghost" size="sm">
                        <Download className="h-4 w-4" />
                      </Button>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </Card>
    </PageContainer>
  )
}
