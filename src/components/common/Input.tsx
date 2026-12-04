import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  icon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, icon, className = '', id, ...props }, ref) => {
    const inputId = id || props.name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 uppercase tracking-wider mb-2"
          >
            {label} {props.required && <span className="text-red-500 dark:text-[#6CE5FF]">*</span>}
          </label>
        )}
        <div className="relative group">
          {icon && (
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-zinc-500 group-focus-within:dark:text-[#6CE5FF] transition-colors">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={`w-full bg-slate-50 border rounded-xl py-2.5 text-sm text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white dark:bg-[#0D0D12] dark:text-white dark:placeholder-zinc-500 dark:border-white/[0.12] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:focus:bg-[#111118] dark:focus:border-[#6CE5FF]/70 dark:focus:ring-[#6CE5FF]/20 dark:focus:shadow-[0_0_24px_-6px_rgba(108,229,255,0.35)] ${
              icon ? 'pl-10 pr-4' : 'px-4'
            } ${
              error
                ? 'border-red-500 focus:border-red-500 dark:border-red-500/70'
                : 'border-slate-200 dark:border-white/[0.12]'
            } ${className}`}
            {...props}
          />
        </div>
        {error && <p className="text-xs text-red-500 dark:text-red-400 mt-1.5 flex items-center gap-1">{error}</p>}
        {helperText && !error && <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1.5">{helperText}</p>}
      </div>
    );
  }
);

Input.displayName = 'Input';

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, helperText, className = '', id, rows = 4, ...props }, ref) => {
    const textareaId = id || props.name;

    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={textareaId}
            className="block text-xs font-semibold text-slate-700 dark:text-zinc-300 uppercase tracking-wider mb-2"
          >
            {label} {props.required && <span className="text-red-500 dark:text-[#6CE5FF]">*</span>}
          </label>
        )}
        <textarea
          ref={ref}
          id={textareaId}
          rows={rows}
          className={`w-full bg-slate-50 border rounded-xl p-3.5 text-sm text-slate-900 placeholder-slate-400 transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 focus:bg-white resize-y dark:bg-[#0D0D12] dark:text-white dark:placeholder-zinc-500 dark:border-white/[0.12] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] dark:focus:bg-[#111118] dark:focus:border-[#6CE5FF]/70 dark:focus:ring-[#6CE5FF]/20 dark:focus:shadow-[0_0_24px_-6px_rgba(108,229,255,0.35)] ${
            error
              ? 'border-red-500 focus:border-red-500 dark:border-red-500/70'
              : 'border-slate-200 dark:border-white/[0.12]'
          } ${className}`}
          {...props}
        />
        {error && <p className="text-xs text-red-400 mt-1.5">{error}</p>}
        {helperText && !error && <p className="text-xs text-slate-500 dark:text-zinc-500 mt-1.5">{helperText}</p>}
      </div>
    );
  }
);

Textarea.displayName = 'Textarea';
