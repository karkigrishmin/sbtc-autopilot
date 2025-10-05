import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils/cn';
import type { GradientCardProps } from '@/lib/types/components';

const gradientCardVariants = cva(
  'relative overflow-hidden rounded-lg border backdrop-blur-sm p-6',
  {
    variants: {
      variant: {
        purple:
          'bg-gradient-to-br from-purple-500/10 via-purple-500/5 to-transparent border-purple-500/20',
        orange:
          'bg-gradient-to-br from-bitcoin-500/10 via-bitcoin-500/5 to-transparent border-bitcoin-500/20',
        pink: 'bg-gradient-to-br from-pink-500/10 via-pink-500/5 to-transparent border-pink-500/20',
        blue: 'bg-gradient-to-br from-blue-500/10 via-blue-500/5 to-transparent border-blue-500/20',
        green:
          'bg-gradient-to-br from-green-500/10 via-green-500/5 to-transparent border-green-500/20',
        gradient:
          'bg-gradient-to-br from-purple-500/10 via-pink-500/10 to-bitcoin-500/10 border-purple-500/20',
      },
    },
    defaultVariants: {
      variant: 'orange',
    },
  }
);

export function GradientCard({
  variant = 'orange',
  className,
  children,
}: GradientCardProps & VariantProps<typeof gradientCardVariants>) {
  return (
    <div className={cn(gradientCardVariants({ variant }), className)}>
      {/* Glass morphism effect */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
        aria-hidden="true"
      />

      {/* Border glow effect */}
      <div
        className="pointer-events-none absolute -inset-px rounded-lg bg-gradient-to-br from-white/20 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
