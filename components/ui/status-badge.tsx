import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils/cn';
import { Badge } from '@/components/ui/badge';
import type { StatusBadgeProps } from '@/lib/types/components';

const statusBadgeVariants = cva('inline-flex items-center gap-1.5', {
  variants: {
    status: {
      success:
        'bg-green-500/10 text-green-700 dark:text-green-400 border-green-500/20',
      pending:
        'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-500/20',
      failed: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-500/20',
      warning:
        'bg-orange-500/10 text-orange-700 dark:text-orange-400 border-orange-500/20',
      info: 'bg-blue-500/10 text-blue-700 dark:text-blue-400 border-blue-500/20',
    },
    size: {
      xs: 'text-xs px-1.5 py-0.5',
      sm: 'text-xs px-2 py-1',
      md: 'text-sm px-2.5 py-1',
      lg: 'text-sm px-3 py-1.5',
      xl: 'text-base px-4 py-2',
    },
  },
  defaultVariants: {
    status: 'info',
    size: 'md',
  },
});

const dotVariants = cva('rounded-full', {
  variants: {
    status: {
      success: 'bg-green-500',
      pending: 'bg-yellow-500',
      failed: 'bg-red-500',
      warning: 'bg-orange-500',
      info: 'bg-blue-500',
    },
    size: {
      xs: 'h-1 w-1',
      sm: 'h-1.5 w-1.5',
      md: 'h-2 w-2',
      lg: 'h-2.5 w-2.5',
      xl: 'h-3 w-3',
    },
    pulse: {
      true: 'animate-pulse',
      false: '',
    },
  },
  defaultVariants: {
    status: 'info',
    size: 'md',
    pulse: false,
  },
});

export function StatusBadge({
  status,
  label,
  size = 'md',
  showDot = true,
  pulse = false,
  className,
}: StatusBadgeProps & VariantProps<typeof statusBadgeVariants>) {
  const displayLabel =
    label || status.charAt(0).toUpperCase() + status.slice(1);

  return (
    <Badge
      variant="outline"
      className={cn(statusBadgeVariants({ status, size }), className)}
    >
      {showDot && (
        <span
          className={cn(dotVariants({ status, size, pulse }))}
          aria-hidden="true"
        />
      )}
      <span>{displayLabel}</span>
    </Badge>
  );
}
