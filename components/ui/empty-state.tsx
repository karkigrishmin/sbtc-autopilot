import React from 'react';
import { motion } from 'framer-motion';

import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/button';
import { fadeIn, slideUp } from '@/lib/animations';
import type { EmptyStateProps } from '@/lib/types/components';

export function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      variants={fadeIn}
      initial="initial"
      animate="animate"
      className={cn(
        'flex flex-col items-center justify-center px-4 py-12 text-center',
        className
      )}
    >
      {Icon && (
        <motion.div
          variants={slideUp}
          className="mb-4 rounded-full bg-muted p-4"
          aria-hidden="true"
        >
          <Icon className="h-10 w-10 text-muted-foreground" />
        </motion.div>
      )}

      <motion.h3 variants={slideUp} className="mb-2 text-lg font-semibold">
        {title}
      </motion.h3>

      {description && (
        <motion.p
          variants={slideUp}
          className="mb-6 max-w-md text-sm text-muted-foreground"
        >
          {description}
        </motion.p>
      )}

      {action && (
        <motion.div variants={slideUp}>
          <Button onClick={action.onClick}>{action.label}</Button>
        </motion.div>
      )}
    </motion.div>
  );
}
