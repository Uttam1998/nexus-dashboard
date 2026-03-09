import { useState, useMemo } from 'react'
import { useQuery } from '@tanstack/react-query'
import { motion } from 'framer-motion'
import { Calendar, FolderKanban } from 'lucide-react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/ui/PageHeader'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { Skeleton } from '@/components/ui/Skeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { fetchProjects } from '@/services/projectService'
import { formatDate } from '@/utils/format'
import { cn } from '@/utils/cn'
import type { Project } from '@/types'
import { Plus } from 'lucide-react'

type FilterTab = 'all' | 'active' | 'completed' | 'on-hold'

const tabs: { label: string; value: FilterTab }[] = [
  { label: 'All', value: 'all' },
  { label: 'Active', value: 'active' },
  { label: 'Completed', value: 'completed' },
  { label: 'On Hold', value: 'on-hold' },
]

const statusVariant: Record<Project['status'], 'success' | 'info' | 'warning' | 'default'> = {
  active: 'info',
  completed: 'success',
  'on-hold': 'warning',
  archived: 'default',
}

const priorityColors: Record<Project['priority'], string> = {
  low: 'text-slate-500',
  medium: 'text-blue-500',
  high: 'text-amber-500',
  critical: 'text-rose-500',
}

export default function ProjectsPage() {
  const [activeTab, setActiveTab] = useState<FilterTab>('all')
  const { data, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: fetchProjects,
    staleTime: 5 * 60_000,
  })

  const filteredProjects = useMemo(() => {
    if (!data) return []
    if (activeTab === 'all') return data
    return data.filter((p) => p.status === activeTab)
  }, [data, activeTab])

  return (
    <PageContainer>
      <PageHeader
        title="Projects"
        description="Track and manage your team's projects."
        actions={
          <Button size="sm">
            <Plus className="h-4 w-4" />
            New Project
          </Button>
        }
      />

      <div className="flex gap-1 rounded-lg bg-surface-secondary p-1 w-fit">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActiveTab(tab.value)}
            className={cn(
              'rounded-md px-4 py-1.5 text-sm font-medium transition-all duration-200',
              activeTab === tab.value
                ? 'bg-surface text-text-primary shadow-sm'
                : 'text-text-secondary hover:text-text-primary',
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="rounded-xl border border-border bg-surface p-6 space-y-4">
              <Skeleton className="h-5 w-40" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-2 w-full rounded-full" />
            </div>
          ))}
        </div>
      ) : filteredProjects.length === 0 ? (
        <EmptyState
          title="No projects found"
          description="No projects match the selected filter."
          icon={<FolderKanban className="h-8 w-8 text-text-muted" />}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05, duration: 0.3 }}
            >
              <Card className="flex flex-col h-full hover:shadow-lg transition-shadow duration-300 cursor-pointer group">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-semibold text-text-primary group-hover:text-primary-600 transition-colors">
                      {project.title}
                    </h3>
                    <span className={cn('text-xs font-medium', priorityColors[project.priority])}>
                      {project.priority.charAt(0).toUpperCase() + project.priority.slice(1)} Priority
                    </span>
                  </div>
                  <Badge variant={statusVariant[project.status]}>
                    {project.status.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
                  </Badge>
                </div>

                <p className="text-sm text-text-secondary line-clamp-2 mb-4 flex-1">
                  {project.description}
                </p>

                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xs text-text-muted">Progress</span>
                      <span className="text-xs font-semibold text-text-primary">{project.progress}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={cn(
                          'h-full rounded-full transition-all duration-700',
                          project.progress === 100 ? 'bg-emerald-500' : 'bg-primary-500',
                        )}
                        style={{ width: `${project.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <div className="flex -space-x-2">
                      {project.team.slice(0, 3).map((member) => (
                        <Avatar key={member.name} name={member.name} size="sm" className="ring-2 ring-surface" />
                      ))}
                      {project.team.length > 3 && (
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[10px] font-medium text-text-secondary ring-2 ring-surface dark:bg-slate-800">
                          +{project.team.length - 3}
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-xs text-text-muted">
                      <Calendar className="h-3.5 w-3.5" />
                      {formatDate(project.dueDate)}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </PageContainer>
  )
}
