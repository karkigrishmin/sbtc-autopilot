import { cn } from '@/lib/utils/cn';
import type { TypographyProps } from '@/lib/types/components';

export function H1({
  className,
  children,
  as: Component = 'h1',
}: TypographyProps) {
  return (
    <Component
      className={cn(
        'scroll-m-20 text-4xl font-extrabold tracking-tight lg:text-5xl',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function H2({
  className,
  children,
  as: Component = 'h2',
}: TypographyProps) {
  return (
    <Component
      className={cn(
        'scroll-m-20 border-b pb-2 text-3xl font-semibold tracking-tight first:mt-0',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function H3({
  className,
  children,
  as: Component = 'h3',
}: TypographyProps) {
  return (
    <Component
      className={cn(
        'scroll-m-20 text-2xl font-semibold tracking-tight',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function H4({
  className,
  children,
  as: Component = 'h4',
}: TypographyProps) {
  return (
    <Component
      className={cn(
        'scroll-m-20 text-xl font-semibold tracking-tight',
        className
      )}
    >
      {children}
    </Component>
  );
}

export function P({
  className,
  children,
  as: Component = 'p',
}: TypographyProps) {
  return (
    <Component
      className={cn('leading-7 [&:not(:first-child)]:mt-6', className)}
    >
      {children}
    </Component>
  );
}

export function Lead({
  className,
  children,
  as: Component = 'p',
}: TypographyProps) {
  return (
    <Component className={cn('text-xl text-muted-foreground', className)}>
      {children}
    </Component>
  );
}

export function Large({
  className,
  children,
  as: Component = 'div',
}: TypographyProps) {
  return (
    <Component className={cn('text-lg font-semibold', className)}>
      {children}
    </Component>
  );
}

export function Small({
  className,
  children,
  as: Component = 'small',
}: TypographyProps) {
  return (
    <Component className={cn('text-sm font-medium leading-none', className)}>
      {children}
    </Component>
  );
}

export function Muted({
  className,
  children,
  as: Component = 'p',
}: TypographyProps) {
  return (
    <Component className={cn('text-sm text-muted-foreground', className)}>
      {children}
    </Component>
  );
}

export function Code({ className, children }: TypographyProps) {
  return (
    <code
      className={cn(
        'relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold',
        className
      )}
    >
      {children}
    </code>
  );
}

export function Blockquote({ className, children }: TypographyProps) {
  return (
    <blockquote className={cn('mt-6 border-l-2 pl-6 italic', className)}>
      {children}
    </blockquote>
  );
}

export function List({ className, children }: TypographyProps) {
  return (
    <ul className={cn('my-6 ml-6 list-disc [&>li]:mt-2', className)}>
      {children}
    </ul>
  );
}

export function InlineCode({ className, children }: TypographyProps) {
  return (
    <code
      className={cn(
        'relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm',
        className
      )}
    >
      {children}
    </code>
  );
}
