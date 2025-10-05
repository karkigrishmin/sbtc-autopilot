/**
 * Shared TypeScript types for components
 */

import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

// Common component props
export interface BaseComponentProps {
  className?: string;
  children?: ReactNode;
}

// Icon props
export interface IconProps {
  icon: LucideIcon;
  size?: number;
  className?: string;
}

// Trend direction
export type TrendDirection = 'up' | 'down' | 'neutral';

// Status types
export type Status = 'success' | 'pending' | 'failed' | 'warning' | 'info';

// Size variants
export type Size = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

// Color variants
export type ColorVariant =
  | 'default'
  | 'primary'
  | 'secondary'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';

// Gradient variants
export type GradientVariant =
  | 'purple'
  | 'orange'
  | 'pink'
  | 'blue'
  | 'green'
  | 'gradient';

// Skeleton variants
export type SkeletonVariant = 'card' | 'stat' | 'table' | 'chart' | 'text';

// Stat card props
export interface StatCardProps extends BaseComponentProps {
  title: string;
  value: string | number;
  change?: number;
  trend?: TrendDirection;
  icon?: LucideIcon;
  loading?: boolean;
  variant?: ColorVariant;
}

// Gradient card props
export interface GradientCardProps extends BaseComponentProps {
  variant?: GradientVariant;
}

// Loading skeleton props
export interface LoadingSkeletonProps extends BaseComponentProps {
  variant?: SkeletonVariant;
  count?: number;
}

// Empty state props
export interface EmptyStateProps extends BaseComponentProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

// Status badge props
export interface StatusBadgeProps extends BaseComponentProps {
  status: Status;
  label?: string;
  size?: Size;
  showDot?: boolean;
  pulse?: boolean;
}

// Animated counter props
export interface AnimatedCounterProps extends BaseComponentProps {
  value: number;
  duration?: number;
  format?: 'number' | 'currency' | 'percentage';
  currency?: string;
  decimals?: number;
}

// Copy button props
export interface CopyButtonProps extends BaseComponentProps {
  value: string;
  label?: string;
  successMessage?: string;
}

// Info tooltip props
export interface InfoTooltipProps extends BaseComponentProps {
  content: string;
  side?: 'top' | 'right' | 'bottom' | 'left';
}

// Typography props
export interface TypographyProps extends BaseComponentProps {
  as?: React.ElementType;
}

// Layout container props
export interface ContainerProps extends BaseComponentProps {
  maxWidth?:
    | 'sm'
    | 'md'
    | 'lg'
    | 'xl'
    | '2xl'
    | '3xl'
    | '4xl'
    | '5xl'
    | '6xl'
    | '7xl'
    | 'full';
}

// Section props
export interface SectionProps extends BaseComponentProps {
  spacing?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  background?: 'transparent' | 'muted' | 'card';
  divider?: boolean;
}

// Header props
export interface HeaderProps extends BaseComponentProps {
  sticky?: boolean;
}
