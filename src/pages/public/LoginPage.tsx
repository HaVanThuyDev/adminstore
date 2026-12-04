import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../../components/common/Button';
import { 
  ShieldCheck, 
  ArrowRight, 
  Sparkles, 
  LockKeyhole, 
  PhoneCall, 
  BarChart3, 
  Layers, 
  Cpu, 
  CheckCircle2, 
  Database,
  Puzzle,
  Laptop
} from 'lucide-react';
import isometricLaptopImg from '../../assets/isometric-laptop-transparent.png';

export const LoginPage: React.FC = () => {
  return (
    <div className="min-h-[calc(100vh-14rem)] flex items-center justify-center py-12 lg:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black text-white">
      <div className="max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Modern Content & CTAs */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-5 space-y-6 max-w-xl mx-auto lg:mx-0"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6CE5FF]/10 border border-[#6CE5FF]/25 text-[#6CE5FF] text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Trải nghiệm toàn bộ dịch vụ trực tiếp</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight leading-[1.15]">
              Nền tảng Doanh nghiệp 2HT
            </h1>

            <p className="text-base sm:text-lg font-medium text-zinc-200 leading-snug">
              Giải pháp chuyển đổi số và công nghệ toàn diện cho doanh nghiệp của bạn.
            </p>

            <p className="text-sm text-zinc-400 leading-relaxed font-normal">
              Khám phá đầy đủ 6 phần mềm công nghệ và giải pháp số hóa. Gửi yêu cầu tư vấn trực tiếp nhanh chóng & bảo mật mà không cần tài khoản thành viên.
            </p>

            <div className="p-4 sm:p-5 rounded-2xl refraction-card text-xs text-zinc-400 space-y-1.5">
              <div className="flex items-center gap-2 font-semibold text-white">
                <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Tiếp cận nhanh chóng & bảo mật:</span>
              </div>
              <p className="text-[12px] text-zinc-400 leading-relaxed pl-6">
                Mọi thông tin liên hệ và trao đổi giải pháp đều được kỹ sư bảo mật 2HT tiếp nhận và phản hồi riêng qua Zalo hoặc Hotline.
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <Link to="/products">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                  className="px-6"
                >
                  Khám phá sản phẩm ngay
                </Button>
              </Link>

              <Link to="/contact">
                <Button
                  variant="secondary"
                  size="lg"
                  icon={<PhoneCall className="w-4 h-4 text-[#6CE5FF]" />}
                  className="px-6"
                >
                  Liên hệ chuyên gia tư vấn
                </Button>
              </Link>
            </div>

            <div className="pt-1 text-[11px] text-zinc-500 italic">
              * Website mở công khai — Khách hàng không cần đăng ký hay đăng nhập tài khoản cá nhân.
            </div>

            <div className="pt-4 border-t border-white/[0.08]">
              <Link
                to="/admin/login"
                className="text-xs text-zinc-400 hover:text-[#6CE5FF] font-medium transition-colors inline-flex items-center gap-1.5"
              >
                <LockKeyhole className="w-3.5 h-3.5" />
                <span>Cổng truy cập dành riêng cho Ban Quản Lý 2HT</span>
              </Link>
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Obsidian Tile Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 30 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
            className="lg:col-span-7 relative flex items-center justify-center lg:justify-end"
          >
            <div className="w-full max-w-[600px] obsidian-tile rounded-[32px] p-8 flex items-center justify-center relative overflow-hidden">
              <div
                className="absolute bottom-0 inset-x-0 h-32 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(ellipse at bottom, rgba(108, 229, 255, 0.2) 0%, transparent 72%)',
                  filter: 'blur(20px)',
                }}
              />
              <motion.img
                animate={{ y: [-6, 6, -6] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                src={isometricLaptopImg}
                alt="2HT Enterprise Suite Isometric 3D Laptop Visual"
                className="relative z-10 w-full h-auto max-h-[460px] object-contain drop-shadow-[0_25px_60px_rgba(56,189,248,0.2)] select-none pointer-events-none"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
