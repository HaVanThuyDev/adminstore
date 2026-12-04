import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

export interface CardProps extends HTMLMotionProps<'div'> {
  children: React.ReactNode;
  variant?: 'glass' | 'solid' | 'interactive';
  glow?: boolean;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = 'glass',
  glow = false,
  className = '',
  ...props
}) => {
  const variantStyles = {
    glass:
      'bg-white/85 backdrop-blur-md border border-slate-200/80 dark:refraction-card dark:border-white/[0.11]',
    solid:
      'bg-slate-50 border border-slate-200/80 dark:bg-[#0B0B0F] dark:border-white/[0.1]',
    interactive:
      'bg-white/85 backdrop-blur-md border border-slate-200/80 hover:border-indigo-400/50 hover:shadow-xl cursor-pointer transition-all duration-300 dark:refraction-card dark:refraction-sheen dark:hover:-translate-y-1',
  };

  return (
    <motion.div
      className={`relative rounded-2xl overflow-hidden p-6 ${variantStyles[variant]} ${
        glow ? 'shadow-glow-subtle' : ''
      } ${className}`}
      {...props}
    >
      {glow && (
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-[#6CE5FF]/15 rounded-full blur-3xl pointer-events-none" />
      )}
      {children}
    </motion.div>
  );
};
