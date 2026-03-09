import { useQuery } from '@tanstack/react-query'
import { type ColumnDef } from '@tanstack/react-table'
import { useMemo } from 'react'
import { PageContainer } from '@/components/layout/PageContainer'
import { PageHeader } from '@/components/ui/PageHeader'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Button } from '@/components/ui/Button'
import { TableSkeleton } from '@/components/ui/Skeleton'
import { DataTable } from '@/components/table/DataTable'
import { fetchCustomers } from '@/services/customerService'
import { formatCurrency, formatDate } from '@/utils/format'
import { Plus } from 'lucide-react'
import type { Customer } from '@/types'

const statusMap: Record<Customer['status'], { label: string; variant: 'success' | 'default' | 'error' }> = {
  active: { label: 'Active', variant: 'success' },
  inactive: { label: 'Inactive', variant: 'default' },
  churned: { label: 'Churned', variant: 'error' },
}

const planLabels: Record<Customer['plan'], string> = {
  free: 'Free',
  starter: 'Starter',
  pro: 'Pro',
  enterprise: 'Enterprise',
}

export default function CustomersPage() {
  const { data, isLoading } = useQuery({
    queryKey: ['customers'],
    queryFn: fetchCustomers,
    staleTime: 5 * 60_000,
  })

  const columns = useMemo<ColumnDef<Customer, unknown>[]>(
    () => [
      {
        accessorKey: 'name',
        header: 'Customer',
        cell: ({ row }) => (
          <div className="flex items-center gap-3">
            <Avatar name={row.original.name} size="sm" />
            <div>
              <p className="font-medium text-text-primary">{row.original.name}</p>
              <p className="text-xs text-text-muted">{row.original.email}</p>
            </div>
          </div>
        ),
      },
      {
        accessorKey: 'status',
        header: 'Status',
        cell: ({ row }) => {
          const s = statusMap[row.original.status]
          return <Badge variant={s.variant}>{s.label}</Badge>
        },
      },
      {
        accessorKey: 'plan',
        header: 'Plan',
        cell: ({ row }) => (
          <span className="text-sm font-medium">{planLabels[row.original.plan]}</span>
        ),
      },
      {
        accessorKey: 'joinedDate',
        header: 'Joined',
        cell: ({ row }) => (
          <span className="text-text-secondary">{formatDate(row.original.joinedDate)}</span>
        ),
      },
      {
        accessorKey: 'revenue',
        header: 'Revenue',
        cell: ({ row }) => (
          <span className="font-medium">{formatCurrency(row.original.revenue)}</span>
        ),
      },
    ],
    [],
  )

  return (
    <PageContainer>
      <PageHeader
        title="Customers"
        description="Manage your customer base and track engagement."
        actions={
          <Button size="sm">
            <Plus className="h-4 w-4" />
            Add Customer
          </Button>
        }
      />
      {isLoading ? (
        <TableSkeleton />
      ) : (
        <DataTable
          data={data ?? []}
          columns={columns}
          searchPlaceholder="Search customers..."
          searchColumn="name"
        />
      )}
    </PageContainer>
  )
}
