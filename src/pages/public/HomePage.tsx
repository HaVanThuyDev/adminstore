import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { productService } from '../../services/productService';
import { EcosystemHeroVisual } from '../../components/mockups/EcosystemHeroVisual';
import { TechGlobeOrbit } from '../../components/mockups/TechGlobeOrbit';
import { LiveProductDemoModal } from '../../components/mockups/LiveProductDemoModal';
import { Product } from '../../types/product';
import {
  ArrowRight,
  Sparkles,
  Play,
  Layers,
  Cpu,
  ShieldCheck,
  BarChart,
  Globe,
  Terminal,
  ShoppingBag,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState<Product[]>(() => productService.getPublished().slice(0, 6));

  useEffect(() => {
    productService.fetchAll().then((all) => {
      if (Array.isArray(all) && all.length > 0) {
        setProducts(all.filter((p) => p.isPublished).slice(0, 6));
      }
    });
  }, []);

  const [selectedDemoProduct, setSelectedDemoProduct] = useState<Product | null>(null);
  const [activeProductIdx, setActiveProductIdx] = useState<number>(1);
  const [isProductsPaused, setIsProductsPaused] = useState(false);

  // Continuously glide active center product every 2.8s unless hovered/interacted
  useEffect(() => {
    if (isProductsPaused || products.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveProductIdx((prev) => (prev + 1) % products.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, [isProductsPaused, products.length]);

  const stepProduct = (dir: -1 | 1) => {
    if (products.length === 0) return;
    setActiveProductIdx((prev) => (prev + dir + products.length) % products.length);
  };

  // Fallback tech preview images per product type
  const fallbackPreviewMap: Record<string, string> = {
    ecommerce:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    residence:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    business:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    sales:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    hrm:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    finance:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
  };

  const categories = [
    {
      id: 'website',
      name: 'Website Doanh nghiệp',
      count: 'Cao cấp',
      icon: Globe,
      color: '#6CE5FF',
      border: 'rgba(108, 229, 255, 0.55)',
      glow: 'rgba(108, 229, 255, 0.42)',
      iconActive: 'bg-[#6CE5FF]/20 border-[#6CE5FF]/60 text-[#6CE5FF] shadow-[0_0_26px_-2px_rgba(108,229,255,0.65)]',
      titleActive: 'text-[#6CE5FF]',
    },
    {
      id: 'management',
      name: 'Phần mềm Quản lý',
      count: 'ERP & BQL',
      icon: Layers,
      color: '#818CF8',
      border: 'rgba(129, 140, 248, 0.55)',
      glow: 'rgba(129, 140, 248, 0.42)',
      iconActive: 'bg-indigo-500/25 border-indigo-400/60 text-indigo-300 shadow-[0_0_26px_-2px_rgba(129,140,248,0.65)]',
      titleActive: 'text-indigo-300',
    },
    {
      id: 'ecommerce',
      name: 'Thương mại Điện tử',
      count: 'Omnichannel',
      icon: ShoppingBag,
      color: '#FB7185',
      border: 'rgba(251, 113, 133, 0.55)',
      glow: 'rgba(251, 113, 133, 0.42)',
      iconActive: 'bg-rose-500/25 border-rose-400/60 text-rose-300 shadow-[0_0_26px_-2px_rgba(251,113,133,0.65)]',
      titleActive: 'text-rose-300',
    },
    {
      id: 'finance',
      name: 'Tài chính & Dòng tiền',
      count: 'Cashflow Radar',
      icon: BarChart,
      color: '#34D399',
      border: 'rgba(52, 211, 153, 0.55)',
      glow: 'rgba(52, 211, 153, 0.42)',
      iconActive: 'bg-emerald-500/25 border-emerald-400/60 text-emerald-300 shadow-[0_0_26px_-2px_rgba(52,211,153,0.65)]',
      titleActive: 'text-emerald-300',
    },
    {
      id: 'hrm',
      name: 'Nhân sự & Chấm công',
      count: 'FaceID GPS',
      icon: Cpu,
      color: '#FBBF24',
      border: 'rgba(251, 191, 36, 0.55)',
      glow: 'rgba(251, 191, 36, 0.42)',
      iconActive: 'bg-amber-500/25 border-amber-400/60 text-amber-300 shadow-[0_0_26px_-2px_rgba(251,191,36,0.65)]',
      titleActive: 'text-amber-300',
    },
    {
      id: 'custom',
      name: 'May đo theo yêu cầu',
      count: 'Bespoke Software',
      icon: Terminal,
      color: '#C084FC',
      border: 'rgba(192, 132, 252, 0.55)',
      glow: 'rgba(192, 132, 252, 0.42)',
      iconActive: 'bg-purple-500/25 border-purple-400/60 text-purple-300 shadow-[0_0_26px_-2px_rgba(192,132,252,0.65)]',
      titleActive: 'text-purple-300',
    },
  ];

  const steps = [
    { number: '01', title: 'Tiếp nhận & Khảo sát', desc: 'Lắng nghe bài toán doanh nghiệp, đánh giá hiện trạng nghiệp vụ và xác định mục tiêu số hóa.' },
    { number: '02', title: 'Phân tích & Lộ trình', desc: 'Lập bản đặc tả yêu cầu kỹ thuật (BRD), kiến trúc giải pháp và dự toán chi phí minh bạch.' },
    { number: '03', title: 'Thiết kế UI/UX Chuẩn mực', desc: 'Xây dựng wireframe, prototype tương tác cao cấp theo nhận diện thương hiệu độc quyền.' },
    { number: '04', title: 'Phát triển & Tích hợp', desc: 'Lập trình mã sạch với React, Spring Boot, tối ưu bảo mật và kết nối API hệ thống.' },
    { number: '05', title: 'Kiểm thử & Triển khai', desc: 'Kiểm thử tải, bảo mật đa tầng, đóng gói Docker và bàn giao hạ tầng thực tế.' },
    { number: '06', title: 'Bảo trì & Nâng cấp 24/7', desc: 'Đồng hành hỗ trợ kỹ thuật trọn đời, định kỳ tối ưu hiệu năng và cập nhật công nghệ mới.' },
  ];

  const coreTechIcons = [
    {
      name: 'React & TypeScript',
      colorClass: 'text-[#6CE5FF]',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="12" rx="10" ry="4.2" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="10" ry="4.2" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.5" fill="currentColor" />
        </svg>
      ),
    },
    {
      name: 'Spring Boot (Java)',
      colorClass: 'text-emerald-400',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 3v7" />
          <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
        </svg>
      ),
    },
    {
      name: 'Node.js & NestJS',
      colorClass: 'text-green-400',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <path d="M12 2L3.5 7v10L12 22l8.5-5V7L12 2z" />
          <path d="M12 22V12" />
          <path d="M20.5 7L12 12 3.5 7" />
        </svg>
      ),
    },
    {
      name: 'Docker & Kubernetes',
      colorClass: 'text-sky-400',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round">
          <rect x="3" y="11" width="4" height="4" rx="0.6" />
          <rect x="8.5" y="11" width="4" height="4" rx="0.6" />
          <rect x="14" y="11" width="4" height="4" rx="0.6" />
          <rect x="8.5" y="5.5" width="4" height="4" rx="0.6" />
          <rect x="14" y="5.5" width="4" height="4" rx="0.6" />
          <path d="M2 16.5h17.5c1.5 0 2.5-1.2 2.5-2.5" />
        </svg>
      ),
    },
    {
      name: 'MySQL & PostgreSQL',
      colorClass: 'text-indigo-400',
      svg: (
        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <ellipse cx="12" cy="5.5" rx="8.5" ry="3" />
          <path d="M20.5 12c0 1.66-3.8 3-8.5 3s-8.5-1.34-8.5-3" />
          <path d="M3.5 5.5v13c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3v-13" />
        </svg>
      ),
    },
  ];

  return (
    <div className="text-white space-y-24 sm:space-y-32 overflow-hidden">
      {/* 1. HERO SECTION — Centered Minimalist Form + 3D Refractive Glass Stage */}
      <section className="relative pt-3 sm:pt-5 pb-6 sm:pb-10 font-hero">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            {/* Core Tech Icon Strip above Hero Intro (icon-only, no text labels) */}
            <div className="flex items-center justify-center gap-2.5 mb-4">
              {coreTechIcons.map((tech) => (
                <div
                  key={tech.name}
                  title={tech.name}
                  aria-label={tech.name}
                  className={`group relative w-9 h-9 rounded-full bg-[#0C0C11] border border-white/[0.12] hover:border-[#6CE5FF]/50 hover:bg-[#14141C] hover:shadow-[0_0_20px_-4px_rgba(108,229,255,0.45)] flex items-center justify-center ${tech.colorClass} transition-all duration-300 cursor-default`}
                >
                  <span className="group-hover:scale-110 transition-transform">{tech.svg}</span>
                  <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-[#111116]/95 border border-white/15 text-[10px] font-medium text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-lg">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>

            <h1
              className="font-semibold text-white leading-[1.12] tracking-[-0.03em]"
              style={{
                fontSize: 'clamp(2.15rem, 4.6vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              Kiến tạo giải pháp số.
            </h1>

            <p className="mt-3 text-sm sm:text-base text-zinc-400 max-w-lg leading-relaxed">
              Hệ sinh thái phần mềm tinh gọn giúp doanh nghiệp vận hành thông minh hơn và tăng tốc chuyển đổi số.
            </p>

            {/* Centered Pill CTA matching @hours "See plans" interaction */}
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="px-6 py-2.5 rounded-full text-[13px] sm:text-sm font-medium refraction-pill-btn inline-flex items-center gap-2 active:scale-[0.98]"
              >
                <span>Khám phá sản phẩm</span>
              </button>

              <button
                type="button"
                onClick={() => navigate('/contact')}
                className="px-5 py-2.5 rounded-full text-[13px] sm:text-sm font-normal text-zinc-400 hover:text-white transition-colors inline-flex items-center gap-1.5"
              >
                <span>Trao đổi với chuyên gia</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>

          {/* 3D Refractive Glass Showcase Stage */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="w-full mt-3 sm:mt-4"
          >
            <EcosystemHeroVisual />
          </motion.div>
        </div>
      </section>

      {/* 2. PRODUCT CATEGORIES SECTION — Circular Orbit Around 3D Tech Network Globe */}
      <section className="relative border-y border-white/[0.07] bg-[#090B12]/60 backdrop-blur-md py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-6">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#6CE5FF]">
              Mạng lưới giải pháp 2HT
            </span>
            <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mt-2">
              Hệ sinh thái xoay quanh lõi công nghệ số
            </h2>
          </div>

          <TechGlobeOrbit
            categories={categories}
            onSelectCategory={(id) => navigate(`/products?category=${id}`)}
          />
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS SECTION — Image 2 Style Stem/Disc Center-Focus Carousel */}
      <section
        className="relative"
        onMouseEnter={() => setIsProductsPaused(true)}
        onMouseLeave={() => setIsProductsPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Centered Top Header (matching THE CATALOG / Hear what's possible.) */}
          <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.12] text-[10px] font-medium uppercase tracking-[0.22em] text-zinc-400">
              Hệ sinh thái sản phẩm
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-tight text-white leading-tight">
              Khám phá giải pháp thực tế.
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed max-w-md mx-auto">
              Các nền tảng phần mềm đã tối ưu sẵn cho doanh nghiệp. Nhấn nút Play để trải nghiệm trực tiếp từng hệ thống.
            </p>
          </div>

          {/* Center-Focused Carousel with Edge Peeking & Floating < > Controls */}
          <div className="relative flex items-center justify-center">
            {/* Soft outer dark vignette fading the peeking edge cards */}
            <div className="pointer-events-none hidden sm:block absolute inset-y-0 left-0 w-24 lg:w-36 bg-gradient-to-r from-[#06070B] via-[#06070B]/75 to-transparent z-20" />
            <div className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-24 lg:w-36 bg-gradient-to-l from-[#06070B] via-[#06070B]/75 to-transparent z-20" />

            {/* Left Floating Arrow */}
            <button
              type="button"
              onClick={() => stepProduct(-1)}
              aria-label="Sản phẩm trước"
              className="absolute left-2 sm:left-6 lg:left-10 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#14161E]/90 border border-white/[0.16] hover:bg-white hover:text-black text-zinc-300 flex items-center justify-center backdrop-blur-md transition-all shadow-lg active:scale-95"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Right Floating Arrow */}
            <button
              type="button"
              onClick={() => stepProduct(1)}
              aria-label="Sản phẩm tiếp theo"
              className="absolute right-2 sm:right-6 lg:right-10 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-[#14161E]/90 border border-white/[0.16] hover:bg-white hover:text-black text-zinc-300 flex items-center justify-center backdrop-blur-md transition-all shadow-lg active:scale-95"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Stable-keyed Sliding Stage: cards smoothly glide between slots on every step */}
            <div className="relative w-full h-[465px] sm:h-[495px] flex items-center justify-center overflow-hidden">
              {products.map((product, idx) => {
                const len = products.length;
                let offset = idx - activeProductIdx;
                if (offset > len / 2) offset -= len;
                if (offset < -len / 2) offset += len;

                const isCenter = offset === 0;
                const isSide = Math.abs(offset) === 1;
                const isEdge = Math.abs(offset) === 2;
                const isHidden = Math.abs(offset) > 2 || (len % 2 === 0 && offset === len / 2);

                const tags = (product.techStack || ['SaaS', 'Cloud']).slice(0, 2);
                const imgSource =
                  product.previewImage ||
                  fallbackPreviewMap[product.mockupType] ||
                  fallbackPreviewMap.ecommerce;

                const translateX = offset * 370;

                return (
                  <motion.div
                    key={product.id}
                    initial={false}
                    animate={{
                      x: translateX,
                      y: isCenter ? -6 : 0,
                      scale: isCenter ? 1.03 : isSide ? 0.94 : 0.86,
                      opacity: isHidden ? 0 : isCenter ? 1 : isEdge ? 0.3 : 0.72,
                    }}
                    whileHover={isHidden ? undefined : { y: -12, scale: isCenter ? 1.05 : 0.98 }}
                    transition={{
                      x: { type: 'spring', stiffness: 170, damping: 24 },
                      scale: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                      opacity: { duration: 0.35 },
                      y: { duration: 0.35 },
                    }}
                    onClick={() => {
                      if (isCenter) {
                        navigate(`/products/${product.slug}`);
                      } else {
                        setActiveProductIdx(idx);
                      }
                    }}
                    style={{
                      zIndex: isCenter ? 25 : isSide ? 15 : isEdge ? 5 : 0,
                      pointerEvents: isHidden ? 'none' : 'auto',
                    }}
                    className={`absolute w-[310px] sm:w-[350px] rounded-[24px] p-4 flex flex-col justify-between cursor-pointer select-none refraction-sheen overflow-hidden transition-colors duration-300 ${
                      isCenter
                        ? 'bg-[#111420] border border-[#6CE5FF]/35 shadow-[0_24px_75px_-12px_rgba(0,0,0,0.92),0_0_48px_-14px_rgba(108,229,255,0.28)]'
                        : 'bg-[#0C0E14] border border-white/[0.08] hover:border-white/[0.18]'
                    }`}
                  >
                    {/* Top Product Header */}
                    <div className="mb-3">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#6CE5FF] truncate block">
                        {product.featuredBadge || product.categoryName}
                      </span>
                    </div>

                    {/* High-Tech Software Screenshot Viewport (expanded tall viewport) */}
                    <div className="relative h-[300px] sm:h-[335px] w-full rounded-2xl overflow-hidden border border-white/[0.1] bg-[#06070B] group/view">
                      <img
                        src={imgSource}
                        alt={product.name}
                        onError={(e) => {
                          e.currentTarget.src =
                            fallbackPreviewMap[product.mockupType] || fallbackPreviewMap.ecommerce;
                        }}
                        className={`w-full h-full object-cover object-top transition-transform duration-700 ${
                          isCenter ? 'animate-tech-pan opacity-95' : 'opacity-75 group-hover/view:scale-105'
                        }`}
                      />

                      {/* Tech Dark Gradient Overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#080A10] via-transparent to-black/20 pointer-events-none" />

                      {/* Holographic Laser Cyan Scanline Sweep on active center card */}
                      {isCenter && (
                        <div
                          className="animate-tech-scan absolute inset-x-0 top-0 h-16 pointer-events-none"
                          style={{
                            background:
                              'linear-gradient(180deg, transparent 0%, rgba(108, 229, 255, 0.22) 78%, rgba(108, 229, 255, 0.8) 100%)',
                            borderBottom: '1px solid rgba(108, 229, 255, 0.85)',
                          }}
                        />
                      )}

                      {/* Tech Corner HUD Reticles */}
                      <span className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-[#6CE5FF]/60 pointer-events-none" />
                      <span className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-[#6CE5FF]/60 pointer-events-none" />
                      <span className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-[#6CE5FF]/60 pointer-events-none" />
                      <span className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-[#6CE5FF]/60 pointer-events-none" />

                      {/* Interactive Demo Launch Pill inside bottom-left of viewport */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedDemoProduct(product);
                        }}
                        className="absolute bottom-2.5 left-2.5 z-10 px-3 py-1 rounded-full bg-black/80 border border-white/20 hover:bg-white hover:text-black backdrop-blur-md text-[10px] font-medium text-white flex items-center gap-1.5 transition-all"
                      >
                        <Play className="w-2.5 h-2.5 text-[#6CE5FF] fill-current" />
                        <span>Dùng thử</span>
                      </button>

                      <span className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/75 border border-white/10 text-[9px] font-mono text-zinc-400">
                        v2.6
                      </span>
                    </div>

                    {/* Bottom Footer Row: Tech Pills & Arrow (without price or SLA bar) */}
                    <div className="mt-3 pt-3 border-t border-white/[0.06] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full border border-white/[0.12] bg-white/[0.03] text-[9px] font-mono uppercase tracking-wider text-zinc-400"
                          >
                            {tag.split(' ')[0]}
                          </span>
                        ))}
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          isCenter
                            ? 'bg-white text-black'
                            : 'bg-white/[0.06] text-zinc-400 group-hover:bg-white group-hover:text-black'
                        }`}
                      >
                        <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Bottom Callout Box (matching "Try it yourself" in Image 2) */}
          <div className="mt-8 flex items-center justify-center gap-6">
            {/* Subtle Left Decorative Wireframe Motif */}
            <div className="hidden lg:flex items-center gap-1 opacity-15 pointer-events-none">
              <svg viewBox="0 0 120 70" className="w-28 h-16 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="1">
                <polygon points="10,10 55,35 10,60" />
                <polygon points="55,10 100,35 55,60" />
              </svg>
            </div>

            <div className="w-full max-w-xl rounded-2xl bg-[#0C0E14]/90 border border-white/[0.09] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
              <div className="space-y-1">
                <h3 className="text-sm sm:text-base font-semibold text-white">
                  Trải nghiệm toàn bộ hệ sinh thái
                </h3>
                <p className="text-xs text-zinc-400 leading-relaxed max-w-xs">
                  Khám phá đầy đủ 6+ giải pháp phần mềm hoặc đặt lịch tư vấn triển khai riêng cho doanh nghiệp.
                </p>
              </div>

              <button
                type="button"
                onClick={() => navigate('/products')}
                className="shrink-0 px-5 py-2.5 rounded-full bg-white text-black hover:bg-[#6CE5FF] text-xs font-semibold transition-all shadow-md active:scale-95"
              >
                Xem toàn bộ
              </button>
            </div>

            {/* Subtle Right Decorative Wireframe Motif */}
            <div className="hidden lg:flex items-center gap-1 opacity-15 pointer-events-none">
              <svg viewBox="0 0 120 70" className="w-28 h-16 text-zinc-400" fill="none" stroke="currentColor" strokeWidth="1">
                <polygon points="110,10 65,35 110,60" />
                <polygon points="65,10 20,35 65,60" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* 5. WHY CHOOSE 2HT SECTION */}
      <section className="relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6CE5FF]/10 border border-[#6CE5FF]/25 text-[11px] font-semibold text-[#6CE5FF] uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" /> Năng lực vượt trội
              </div>
              <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white leading-tight">
                Tại sao doanh nghiệp chọn hợp tác cùng 2HT?
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Chúng tôi không cung cấp những template dựng sẵn đại trà. Mỗi sản phẩm phần mềm của 2HT là sự kết tinh giữa năng lực phân tích nghiệp vụ thực chiến và kiến trúc công nghệ hiện đại.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/about')}
                  className="px-6 py-2.5 rounded-full text-sm font-medium refraction-pill-btn inline-flex items-center gap-2"
                >
                  <span>Tìm hiểu thêm</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                {
                  title: 'Phát triển theo nhu cầu thực tế',
                  desc: 'Bám sát luồng vận hành thực tiễn của doanh nghiệp Việt Nam, không nhồi nhét tính năng thừa.',
                  icon: Layers,
                },
                {
                  title: 'Giao diện tinh gọn & Tối ưu UI/UX',
                  desc: 'Thiết kế trực quan, giảm thiểu số bước thao tác của người dùng và tăng tốc năng suất làm việc.',
                  icon: Sparkles,
                },
                {
                  title: 'Kiến trúc mở rộng Microservices',
                  desc: 'Dễ dàng tích hợp thêm module mới, kết nối sàn TMĐT, cổng thanh toán hoặc hệ thống thứ ba qua API.',
                  icon: Cpu,
                },
                {
                  title: 'Bảo mật đa tầng & Mã nguồn tự chủ',
                  desc: 'Kiểm soát tuyệt đối mã nguồn, tuân thủ tiêu chuẩn an toàn thông tin và sao lưu tự động.',
                  icon: ShieldCheck,
                },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <div key={i} className="p-6 rounded-2xl refraction-card space-y-3 group">
                    <div className="w-10 h-10 rounded-xl bg-[#6CE5FF]/10 text-[#6CE5FF] border border-[#6CE5FF]/25 flex items-center justify-center group-hover:shadow-[0_0_20px_-4px_rgba(108,229,255,0.45)] transition-all">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-semibold text-white">{item.title}</h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. WORKING PROCESS SECTION */}
      <section className="relative border-y border-white/[0.07] bg-[#090B12]/60 backdrop-blur-md py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl">
            <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#6CE5FF]">
              Quy trình chuẩn hóa
            </span>
            <h2 className="text-3xl font-semibold tracking-tight text-white mt-2">
              Từ ý tưởng đến vận hành ổn định
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {steps.map((s) => (
              <div
                key={s.number}
                className="p-6 rounded-2xl refraction-card space-y-3 relative overflow-hidden group"
              >
                <div className="text-2xl font-bold text-zinc-700 group-hover:text-[#6CE5FF] transition-colors font-mono">
                  {s.number}
                </div>
                <h3 className="text-base font-semibold text-white">{s.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA SECTION — Obsidian Tile with Cyan Floor Refraction */}
      <section className="relative pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="obsidian-tile rounded-[32px] p-10 sm:p-16 text-center relative overflow-hidden">
            <div
              className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[75%] h-36 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at bottom, rgba(108, 229, 255, 0.22) 0%, rgba(2, 132, 199, 0.08) 45%, transparent 75%)',
                filter: 'blur(22px)',
              }}
            />

            <div className="relative z-10 max-w-2xl mx-auto space-y-6">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-white/[0.06] border border-white/[0.12] text-[11px] font-semibold text-[#6CE5FF] uppercase tracking-wider">
                Bắt đầu dự án cùng chúng tôi
              </span>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-white leading-tight">
                Sẵn sàng nâng cấp hệ thống của bạn?
              </h2>

              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
                Đội ngũ kỹ sư và chuyên gia giải pháp của 2HT luôn sẵn sàng tư vấn kiến trúc phần mềm tối ưu nhất cho bài toán của bạn.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3.5 pt-2">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="px-7 py-3 rounded-full text-sm font-medium refraction-pill-btn inline-flex items-center gap-2"
                >
                  <span>Bắt đầu dự án ngay</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => navigate('/products')}
                  className="px-6 py-3 rounded-full text-sm font-normal text-zinc-400 hover:text-white border border-white/[0.1] hover:border-white/25 transition-all"
                >
                  Khám phá sản phẩm
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <LiveProductDemoModal
        product={selectedDemoProduct}
        isOpen={!!selectedDemoProduct}
        onClose={() => setSelectedDemoProduct(null)}
      />
    </div>
  );
};
