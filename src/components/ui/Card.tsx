import { cn } from '@/utils/cn'
import type { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  glass?: boolean
}

export function Card({ className, glass, children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-xl border border-border bg-surface p-6 shadow-sm transition-shadow duration-200 hover:shadow-md',
        glass && 'glass-card',
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
