import React from 'react';
import { Info, Sparkles } from 'lucide-react';

interface DemoNoticeBadgeProps {
  className?: string;
  variant?: 'banner' | 'pill' | 'subtle';
  message?: string;
}

export const DemoNoticeBadge: React.FC<DemoNoticeBadgeProps> = ({
  className = '',
  variant = 'pill',
  message = 'Chế độ Demo Frontend: Toàn bộ dữ liệu mô phỏng bằng localStorage, không kết nối database hay thanh toán thật.',
}) => {
  if (variant === 'banner') {
    return (
      <div
        className={`bg-[#6CE5FF]/[0.06] border-y border-[#6CE5FF]/20 py-2 px-4 text-xs text-[#6CE5FF] flex items-center justify-center gap-2 text-center backdrop-blur-sm ${className}`}
      >
        <Sparkles className="w-4 h-4 text-[#6CE5FF] flex-shrink-0" />
        <span>{message}</span>
      </div>
    );
  }

  if (variant === 'subtle') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 text-xs text-zinc-400 bg-white/[0.04] border border-white/[0.1] px-2.5 py-1 rounded-full ${className}`}
      >
        <Info className="w-3.5 h-3.5 text-[#6CE5FF]" />
        <span>Số liệu mô phỏng demo</span>
      </span>
    );
  }

  return (
    <div
      className={`inline-flex items-center gap-2 bg-[#6CE5FF]/10 border border-[#6CE5FF]/30 text-[#6CE5FF] text-xs px-3 py-1.5 rounded-full ${className}`}
    >
      <span className="w-2 h-2 rounded-full bg-[#6CE5FF] animate-ping" />
      <span>{message}</span>
    </div>
  );
};
