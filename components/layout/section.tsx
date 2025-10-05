import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils/cn';
import { Separator } from '@/components/ui/separator';
import type { SectionProps } from '@/lib/types/components';

const sectionVariants = cva('w-full', {
  variants: {
    spacing: {
      none: '',
      sm: 'py-8',
      md: 'py-12',
      lg: 'py-16',
      xl: 'py-24',
    },
    background: {
      transparent: 'bg-transparent',
      muted: 'bg-muted/50',
      card: 'bg-card',
    },
  },
  defaultVariants: {
    spacing: 'md',
    background: 'transparent',
  },
});

export function Section({
  spacing = 'md',
  background = 'transparent',
  divider = false,
  className,
  children,
}: SectionProps & VariantProps<typeof sectionVariants>) {
  return (
    <>
      <section
        className={cn(sectionVariants({ spacing, background }), className)}
      >
        {children}
      </section>
      {divider && <Separator />}
    </>
  );
}
