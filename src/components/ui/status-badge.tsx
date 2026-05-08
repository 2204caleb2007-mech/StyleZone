import { cn } from '@/lib/utils';
import type { SubscriptionStatus, InvoiceStatus } from '@/types';

interface StatusBadgeProps {
  status: SubscriptionStatus | InvoiceStatus | string;
  className?: string;
}

const statusStyles: Record<string, string> = {
  // Subscription statuses
  draft: 'bg-muted text-muted-foreground',
  quotation: 'bg-info/10 text-info',
  confirmed: 'bg-accent/10 text-accent',
  active: 'bg-success/10 text-success',
  paused: 'bg-warning/10 text-warning',
  closed: 'bg-muted text-muted-foreground',
  cancelled: 'bg-destructive/10 text-destructive',
  
  // Invoice statuses
  sent: 'bg-info/10 text-info',
  paid: 'bg-success/10 text-success',
  overdue: 'bg-destructive/10 text-destructive',
  
  // Generic
  pending: 'bg-warning/10 text-warning',
  success: 'bg-success/10 text-success',
  error: 'bg-destructive/10 text-destructive',
};

const statusLabels: Record<string, string> = {
  draft: 'Draft',
  quotation: 'Quotation',
  confirmed: 'Confirmed',
  active: 'Active',
  paused: 'Paused',
  closed: 'Closed',
  cancelled: 'Cancelled',
  sent: 'Sent',
  paid: 'Paid',
  overdue: 'Overdue',
  pending: 'Pending',
  success: 'Success',
  error: 'Error',
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium capitalize',
        statusStyles[status] || 'bg-muted text-muted-foreground',
        className
      )}
    >
      {statusLabels[status] || status}
    </span>
  );
}
