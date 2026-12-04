import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'primary' | 'accent' | 'success' | 'warning' | 'neutral' | 'outline';
  size?: 'sm' | 'md';
  dot?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  dot = false,
  className = '',
}) => {
  const sizeStyles = {
    sm: 'text-xs px-2.5 py-0.5',
    md: 'text-xs px-3 py-1',
  };

  const variantStyles = {
    primary: 'bg-[#6CE5FF]/10 text-[#6CE5FF] border border-[#6CE5FF]/30',
    accent: 'bg-sky-500/10 text-sky-400 border border-sky-400/30',
    success: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30',
    warning: 'bg-amber-500/10 text-amber-400 border border-amber-500/30',
    neutral: 'bg-slate-100 text-slate-600 border border-slate-300 dark:bg-white/[0.06] dark:text-zinc-300 dark:border-white/[0.12]',
    outline: 'bg-transparent text-slate-600 border border-slate-300 dark:text-zinc-400 dark:border-white/[0.14]',
  };

  const dotColors = {
    primary: 'bg-[#6CE5FF]',
    accent: 'bg-sky-400',
    success: 'bg-emerald-400',
    warning: 'bg-amber-400',
    neutral: 'bg-slate-400 dark:bg-zinc-400',
    outline: 'bg-slate-400 dark:bg-zinc-400',
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-medium rounded-full ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]} animate-pulse`} />}
      {children}
    </span>
  );
};
