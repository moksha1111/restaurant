import { cloneElement } from 'react';

// Single source of truth for the design system. Every CTA + uppercase label
// on the page routes through these so changes cascade once.
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function Button({
  variant = 'primary',
  size = 'default',
  asChild = false,
  className = '',
  children,
  ...rest
}) {
  const base =
    'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium tracking-tight transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-terracotta/40 focus-visible:ring-offset-2 focus-visible:ring-offset-cream dark:focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-50';

  const variants = {
    // Primary CTA — terracotta in light mode, cream in dark mode (high
    // contrast inversion that always commands the eye).
    primary:
      'bg-ink text-cream hover:bg-char ' +
      'dark:bg-cream dark:text-ink dark:hover:bg-white',
    ghost:
      'border border-warmline bg-transparent text-ink hover:bg-bone ' +
      'dark:border-char dark:text-cream dark:hover:bg-white/[0.04]',
    accent:
      'bg-terracotta text-cream hover:bg-terracotta/90',
    subtle:
      'bg-bone text-ink hover:bg-warmline ' +
      'dark:bg-char dark:text-cream dark:hover:bg-char/80',
  };

  const sizes = {
    sm: 'h-9 px-4 text-[13px]',
    default: 'h-11 px-6 text-sm',
    lg: 'h-12 px-7 text-[15px]',
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (asChild) {
    const child = Array.isArray(children) ? children[0] : children;
    return cloneElement(child, {
      className: cn(classes, child?.props?.className),
      ...rest,
    });
  }

  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}

export function Badge({ variant = 'outline', className = '', children, ...rest }) {
  const base =
    'inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em]';
  const variants = {
    outline:
      'border-warmline bg-bone text-smoke ' +
      'dark:border-char dark:bg-char/40 dark:text-cream/70',
    solid:
      'border-transparent bg-ink text-cream ' +
      'dark:bg-cream dark:text-ink',
    accent: 'border-terracotta/30 bg-terracotta/10 text-terracotta',
  };
  return (
    <span className={cn(base, variants[variant], className)} {...rest}>
      {children}
    </span>
  );
}
