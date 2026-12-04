import React from 'react';

export const PageLoader: React.FC = () => {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 bg-black">
      <div className="fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#6CE5FF] to-transparent animate-pulse z-50 shadow-[0_0_12px_rgba(108,229,255,0.6)]" />

      <div className="relative flex items-center justify-center">
        <div className="w-11 h-11 rounded-full border-2 border-white/10 border-t-[#6CE5FF] animate-spin" />
        <div className="absolute inset-0 rounded-full border border-[#6CE5FF]/20 animate-ping" />
      </div>
      <p className="mt-4 text-[11px] font-medium tracking-[0.22em] uppercase text-zinc-500 animate-pulse">
        Đang tải...
      </p>
    </div>
  );
};
