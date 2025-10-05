import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils/cn';
import type { ContainerProps } from '@/lib/types/components';

const containerVariants = cva('mx-auto px-4 sm:px-6 lg:px-8', {
  variants: {
    maxWidth: {
      sm: 'max-w-screen-sm',
      md: 'max-w-screen-md',
      lg: 'max-w-screen-lg',
      xl: 'max-w-screen-xl',
      '2xl': 'max-w-screen-2xl',
      '3xl': 'max-w-[1600px]',
      '4xl': 'max-w-[1800px]',
      '5xl': 'max-w-[2000px]',
      '6xl': 'max-w-[2200px]',
      '7xl': 'max-w-[2400px]',
      full: 'max-w-full',
    },
  },
  defaultVariants: {
    maxWidth: '7xl',
  },
});

export function Container({
  maxWidth = '7xl',
  className,
  children,
}: ContainerProps & VariantProps<typeof containerVariants>) {
  return (
    <div className={cn(containerVariants({ maxWidth }), className)}>
      {children}
    </div>
  );
}
