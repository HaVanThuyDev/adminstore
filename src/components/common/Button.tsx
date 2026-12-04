import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children?: React.ReactNode;
  variant?: 'primary' | 'accent' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  icon,
  iconPosition = 'left',
  fullWidth = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'relative inline-flex items-center justify-center font-medium rounded-xl dark:rounded-full transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black dark:focus:ring-[#6CE5FF]/50';

  const sizeStyles = {
    sm: 'text-xs px-3.5 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-sm sm:text-base px-6 py-3 gap-2.5',
  };

  const variantStyles = {
    primary:
      'bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 text-white shadow-glow-primary hover:from-blue-500 hover:via-indigo-500 hover:to-cyan-400 border border-blue-400/40 font-semibold dark:bg-none dark:bg-[#1D1D1F] dark:text-[#E4E4E7] dark:border-white/15 dark:shadow-none dark:hover:bg-white dark:hover:text-black dark:hover:border-white dark:hover:shadow-[0_0_28px_-4px_rgba(108,229,255,0.45)]',
    accent:
      'bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold shadow-glow-accent hover:from-cyan-400 hover:to-blue-400 border border-cyan-400/50 dark:bg-none dark:bg-[#0D1E2E] dark:text-[#6CE5FF] dark:border-[#6CE5FF]/40 dark:hover:bg-[#6CE5FF] dark:hover:text-black dark:hover:border-[#6CE5FF]',
    secondary:
      'bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 hover:border-indigo-400/60 hover:text-slate-900 shadow-sm dark:bg-[#141416] dark:text-zinc-200 dark:border-white/[0.14] dark:hover:bg-white dark:hover:text-black dark:hover:border-white',
    outline:
      'bg-transparent text-slate-600 border border-slate-300 hover:bg-indigo-50 hover:border-indigo-400/50 hover:text-indigo-600 dark:text-zinc-300 dark:border-white/[0.14] dark:hover:bg-white/[0.08] dark:hover:border-[#6CE5FF]/50 dark:hover:text-white',
    ghost:
      'bg-transparent text-slate-500 hover:text-indigo-600 hover:bg-slate-100 border border-transparent dark:text-zinc-400 dark:hover:text-white dark:hover:bg-white/[0.06]',
    danger:
      'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 hover:border-red-300 dark:bg-red-950/40 dark:text-red-400 dark:border-red-500/30 dark:hover:bg-red-950/70',
  };

  return (
    <motion.button
      whileHover={disabled || isLoading ? undefined : { scale: 1.02 }}
      whileTap={disabled || isLoading ? undefined : { scale: 0.98 }}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${fullWidth ? 'w-full' : ''} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <svg className="animate-spin h-4 w-4 mr-2 text-current" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      ) : icon && iconPosition === 'left' ? (
        <span className="flex-shrink-0">{icon}</span>
      ) : null}

      <span>{children}</span>

      {!isLoading && icon && iconPosition === 'right' ? (
        <span className="flex-shrink-0">{icon}</span>
      ) : null}
    </motion.button>
  );
};
