import { cn } from '@/utils/cn'

interface PageContainerProps {
  children: React.ReactNode
  className?: string
}

export function PageContainer({ children, className }: PageContainerProps) {
  return (
    <div className={cn('p-4 lg:p-6 max-w-[1600px] mx-auto space-y-6', className)}>
      {children}
    </div>
  )
}
