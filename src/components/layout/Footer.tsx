import React from 'react';
import { Link } from 'react-router-dom';
import { useSettings } from '../../store/settingsContext';
import { BrandLogoT } from '../common/BrandLogoT';
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ShieldCheck,
  Github,
  Linkedin,
  Facebook,
  Youtube,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { settings } = useSettings();

  return (
    <footer className="relative bg-[#05060A]/90 backdrop-blur-xl border-t border-white/[0.08] mt-16 overflow-hidden text-zinc-400">
      {/* Subtle cyan ambient refraction bleed */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at top, rgba(56, 189, 248, 0.08) 0%, transparent 70%)',
          filter: 'blur(24px)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/[0.08]">
          {/* Brand Info (4 cols) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5 group">
              <BrandLogoT className="w-9 h-9 transition-transform duration-300 group-hover:scale-105" />
              <span className="text-sm font-semibold tracking-[0.18em] text-white">
                2HT TECHNOLOGY
              </span>
            </Link>

            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              “{settings.slogan}” — {settings.mainMessage}
            </p>

            <div className="flex items-center gap-2.5 pt-2">
              {[
                { href: settings.socialLinks.facebook, icon: Facebook, label: 'Facebook' },
                { href: settings.socialLinks.linkedin, icon: Linkedin, label: 'LinkedIn' },
                { href: settings.socialLinks.github, icon: Github, label: 'GitHub' },
                { href: settings.socialLinks.youtube, icon: Youtube, label: 'YouTube' },
              ].map((s) => {
                const Icon = s.icon;
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 rounded-full bg-[#111116] border border-white/[0.12] flex items-center justify-center text-zinc-400 hover:text-black hover:bg-white hover:border-white transition-all"
                    aria-label={s.label}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 text-xs text-[#6CE5FF] bg-[#6CE5FF]/10 border border-[#6CE5FF]/25 px-3 py-1.5 rounded-full font-medium">
                <ShieldCheck className="w-3.5 h-3.5" /> Kiến trúc phần mềm độc quyền bởi Hà Thượng Thủy
              </span>
            </div>
          </div>

          {/* Column 2: Explore (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Khám phá
            </h4>
            <ul className="space-y-2.5 text-sm text-zinc-400">
              <li>
                <Link to="/solutions" className="hover:text-white transition-colors">
                  Giải pháp số hóa
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors">
                  Dịch vụ phần mềm
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-white transition-colors">
                  Dự án tiêu biểu
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-white transition-colors">
                  Góc nhìn công nghệ
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors">
                  Về 2HT Technology
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact info (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Thông tin liên hệ
            </h4>
            <ul className="space-y-3 text-xs text-zinc-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#6CE5FF] flex-shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#6CE5FF] flex-shrink-0" />
                <a href={`mailto:${settings.contactEmail}`} className="hover:text-white transition-colors">
                  {settings.contactEmail}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#6CE5FF] flex-shrink-0" />
                <span className="font-semibold text-white">{settings.hotline}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#6CE5FF] flex-shrink-0" />
                <span>{settings.workingHours}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Payment & Bank Icons Only (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-xs font-semibold text-white uppercase tracking-wider mb-4">
              Hình thức thanh toán
            </h4>
            <div className="grid grid-cols-4 gap-2.5 max-w-[240px]">
              {/* Vietcombank */}
              <div
                title="Vietcombank"
                aria-label="Vietcombank"
                className="h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-emerald-400/50 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 36 24" className="w-7 h-5">
                  <path d="M18 3 L30 12 L18 21 L6 12 Z" fill="#007A3E" />
                  <path d="M18 7 L25 12 L18 17 L11 12 Z" fill="#84CC16" />
                  <circle cx="18" cy="12" r="2.3" fill="#FFFFFF" />
                </svg>
              </div>

              {/* Techcombank */}
              <div
                title="Techcombank"
                aria-label="Techcombank"
                className="h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-rose-400/50 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 36 24" className="w-7 h-5">
                  <polygon points="13,4 20,11 13,18 6,11" fill="#E11D48" />
                  <polygon points="23,6 30,13 23,20 16,13" fill="#FB7185" fillOpacity="0.9" />
                  <polygon points="18,9 21,12 18,15 15,12" fill="#FFFFFF" />
                </svg>
              </div>

              {/* MB Bank */}
              <div
                title="MB Bank"
                aria-label="MB Bank"
                className="h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-blue-400/50 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 36 24" className="w-7 h-5">
                  <rect x="5" y="4" width="26" height="16" rx="4" fill="#1D4ED8" />
                  <polygon points="18,6 19.8,10.2 24.4,10.5 20.8,13.4 22,18 18,15.5 14,18 15.2,13.4 11.6,10.5 16.2,10.2" fill="#EF4444" />
                </svg>
              </div>

              {/* VietQR */}
              <div
                title="VietQR"
                aria-label="VietQR"
                className="h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-[#6CE5FF]/50 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 32 24" className="w-6 h-5">
                  <rect x="6" y="3" width="8" height="8" rx="1.5" fill="none" stroke="#EF4444" strokeWidth="2" />
                  <rect x="9" y="6" width="2" height="2" fill="#EF4444" />
                  <rect x="18" y="3" width="8" height="8" rx="1.5" fill="none" stroke="#38BDF8" strokeWidth="2" />
                  <rect x="21" y="6" width="2" height="2" fill="#38BDF8" />
                  <rect x="6" y="13" width="8" height="8" rx="1.5" fill="none" stroke="#38BDF8" strokeWidth="2" />
                  <rect x="9" y="16" width="2" height="2" fill="#38BDF8" />
                  <rect x="18" y="13" width="3.5" height="3.5" fill="#FFFFFF" />
                  <rect x="22.5" y="17.5" width="3.5" height="3.5" fill="#EF4444" />
                </svg>
              </div>

              {/* VNPay */}
              <div
                title="VNPay"
                aria-label="VNPay"
                className="h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-sky-400/50 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 36 24" className="w-7 h-5">
                  <path d="M5 7 L11 18 L17 7 L14 7 L11 13 L8 7 Z" fill="#EF4444" />
                  <path d="M18 7 L24 18 L30 7 L27 7 L24 13 L21 7 Z" fill="#0EA5E9" />
                </svg>
              </div>

              {/* MoMo */}
              <div
                title="MoMo"
                aria-label="MoMo"
                className="h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-pink-400/50 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 32 24" className="w-6 h-5">
                  <rect x="6" y="2" width="20" height="20" rx="5" fill="#A50064" />
                  <circle cx="12.5" cy="9" r="2.2" fill="#FFFFFF" />
                  <circle cx="19.5" cy="9" r="2.2" fill="#FFFFFF" />
                  <circle cx="12.5" cy="15.5" r="2.2" fill="#FFFFFF" />
                  <circle cx="19.5" cy="15.5" r="2.2" fill="#FFFFFF" />
                </svg>
              </div>

              {/* VISA */}
              <div
                title="Visa"
                aria-label="Visa"
                className="h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-blue-400/50 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 40 24" className="w-8 h-5">
                  <rect x="3" y="4" width="34" height="16" rx="3" fill="#1A1F71" />
                  <rect x="3" y="4" width="34" height="3" rx="1" fill="#F7B600" />
                  <path d="M12 16 L14.5 9 H16.5 L14 16 Z M18.5 9 L17 16 H15.2 L16.7 9 Z M23 9 C21.2 9 20 9.9 20 11.2 C20 13.3 22.8 13.2 22.8 14.3 C22.8 14.7 22.2 14.9 21.4 14.9 C20.6 14.9 20 14.7 19.5 14.4 L19.1 15.8 C19.8 16.1 20.6 16.2 21.5 16.2 C23.5 16.2 24.8 15.3 24.8 13.9 C24.8 11.9 22 11.9 22 10.9 C22 10.5 22.5 10.2 23.3 10.2 C23.9 10.2 24.4 10.3 24.8 10.5 L25.2 9.2 C24.6 9 23.8 9 23 9 Z M27 9 L25 16 H26.8 L27.2 14.7 H29.2 L29.5 16 H31.2 L29.7 9 H27 Z M27.7 13.4 L28.4 10.9 L28.9 13.4 Z" fill="#FFFFFF" />
                </svg>
              </div>

              {/* Mastercard */}
              <div
                title="Mastercard"
                aria-label="Mastercard"
                className="h-10 rounded-xl bg-white/[0.06] border border-white/[0.12] hover:border-amber-400/50 flex items-center justify-center transition-all"
              >
                <svg viewBox="0 0 36 24" className="w-7 h-5">
                  <circle cx="14" cy="12" r="7" fill="#EB001B" />
                  <circle cx="22" cy="12" r="7" fill="#F79E1B" fillOpacity="0.9" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-zinc-500">
          <div>{settings.copyrightText}</div>
          <div className="flex items-center gap-6">
            <span className="hover:text-white cursor-pointer transition-colors">Chính sách bảo mật</span>
            <span className="hover:text-white cursor-pointer transition-colors">Điều khoản dịch vụ</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
