'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

import { cn } from '@/lib/utils/cn';
import { formatCurrency, formatBTC } from '@/lib/utils/format';
import type { AnimatedCounterProps } from '@/lib/types/components';

export function AnimatedCounter({
  value,
  duration = 1000,
  format = 'number',
  currency = 'USD',
  decimals = 2,
  className,
}: AnimatedCounterProps) {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  const spring = useSpring(0, {
    duration,
    bounce: 0,
  });

  const display = useTransform(spring, (current) => {
    const num =
      Math.round(current * Math.pow(10, decimals)) / Math.pow(10, decimals);

    if (format === 'currency') {
      return formatCurrency(num, currency);
    }

    if (format === 'percentage') {
      return `${num.toFixed(decimals)}%`;
    }

    // BTC format
    if (currency === 'BTC') {
      return formatBTC(num);
    }

    return num.toLocaleString('en-US', {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals,
    });
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.1 }
    );

    const currentRef = ref.current;

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  useEffect(() => {
    if (isInView) {
      spring.set(value);
    }
  }, [isInView, value, spring]);

  return (
    <motion.span ref={ref} className={cn('tabular-nums', className)}>
      {display}
    </motion.span>
  );
}
