import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useCart } from '../../store/cartContext';
import { productService } from '../../services/productService';
import { Product } from '../../types/product';
import { SearchModal } from '../common/SearchModal';
import { BrandLogoT } from '../common/BrandLogoT';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  ShoppingBag,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const dropdownTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const { totalItems } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setProductsDropdownOpen(false);
  }, [location.pathname]);

  const handleMouseEnterProducts = () => {
    if (dropdownTimeoutRef.current) {
      clearTimeout(dropdownTimeoutRef.current);
    }
    setProductsDropdownOpen(true);
  };

  const handleMouseLeaveProducts = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setProductsDropdownOpen(false);
    }, 180);
  };

  const navLinks = [
    { label: 'Trang chủ', href: '/' },
    { label: 'Sản phẩm', href: '/products', isDropdown: true },
    { label: 'Giải pháp', href: '/solutions' },
    { label: 'Dự án', href: '/projects' },
    { label: 'Blog', href: '/blog' },
    { label: 'Giới thiệu', href: '/about' },
    { label: 'Liên hệ', href: '/contact' },
  ];

  const [products, setProducts] = useState<Product[]>(() => productService.getPublished().slice(0, 6));

  useEffect(() => {
    productService.fetchAll().then((all) => {
      if (Array.isArray(all) && all.length > 0) {
        setProducts(all.filter((p) => p.isPublished).slice(0, 6));
      }
    });

    const handleStorage = () => {
      setProducts(productService.getPublished().slice(0, 6));
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] flex flex-col items-center pointer-events-none">
        {/* Main Navigation Bar */}
        <div
          className={`pointer-events-auto relative z-50 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isScrolled && !productsDropdownOpen
              ? 'mt-3 sm:mt-4 w-[95%] max-w-6xl rounded-full bg-[#0B0D14]/90 backdrop-blur-2xl shadow-[0_20px_60px_-15px_rgba(0,0,0,0.95)] px-4 sm:px-6 py-2.5 border-beam-container'
              : 'w-full rounded-none bg-[#06070B]/90 backdrop-blur-2xl border-b border-white/[0.06] px-4 sm:px-8 lg:px-12 py-3.5'
          }`}
        >
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="flex items-center justify-between gap-4">
              {/* Left: Transparent VinFast-style Sculpted 3D T Logo */}
              <Link to="/" className="flex items-center gap-2 flex-shrink-0 group">
                <BrandLogoT className="w-8 h-8 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-[13px] font-semibold tracking-[0.18em] text-white/95 group-hover:text-[#6CE5FF] transition-colors hidden sm:inline">
                  2HT
                </span>
              </Link>

              {/* Center: Desktop Navigation Links */}
              <nav className="hidden lg:flex items-center gap-2 xl:gap-5 flex-shrink-0">
                {navLinks.map((link) => {
                  const active = isActive(link.href);

                  if (link.isDropdown) {
                    return (
                      <div
                        key={link.href}
                        onMouseEnter={handleMouseEnterProducts}
                        onMouseLeave={handleMouseLeaveProducts}
                      >
                        <Link
                          to={link.href}
                          className={`px-2.5 py-1.5 rounded-full text-[13px] font-normal whitespace-nowrap transition-colors flex items-center gap-1 ${
                            active || productsDropdownOpen
                              ? 'text-white font-medium'
                              : 'text-zinc-400 hover:text-white'
                          }`}
                        >
                          <span>{link.label}</span>
                          <ChevronDown
                            className={`w-3.5 h-3.5 transition-transform duration-200 ${
                              productsDropdownOpen ? 'rotate-180 text-[#6CE5FF]' : 'text-zinc-500'
                            }`}
                          />
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <Link
                      key={link.href}
                      to={link.href}
                      className={`px-2.5 py-1.5 rounded-full text-[13px] font-normal whitespace-nowrap transition-colors ${
                        active ? 'text-white font-medium' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              {/* Right: Compact Pill Controls */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => setSearchModalOpen(true)}
                  className="p-2 rounded-full bg-[#141416] border border-white/[0.12] text-zinc-400 hover:text-white hover:border-white/30 transition-all"
                  aria-label="Tìm kiếm"
                  title="Tìm kiếm (Ctrl+K)"
                >
                  <Search className="w-3.5 h-3.5" />
                </button>

                {totalItems > 0 && (
                  <button
                    onClick={() => navigate('/cart')}
                    className="relative p-2 rounded-full bg-[#141416] border border-white/[0.12] text-zinc-300 hover:text-white hover:border-[#6CE5FF]/40 transition-all"
                    aria-label="Giỏ hàng"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#6CE5FF] text-black text-[10px] font-bold flex items-center justify-center">
                      {totalItems}
                    </span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="hidden sm:inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[13px] font-medium refraction-nav-pill"
                >
                  Tư vấn
                </button>

                {/* Mobile Hamburger */}
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-2 rounded-full bg-[#141416] border border-white/[0.14] text-zinc-300 hover:text-white lg:hidden"
                  aria-label="Toggle navigation menu"
                >
                  {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Apple-style Full-Width Top-Down Products Mega Menu (Image 5) */}
        <AnimatePresence>
          {productsDropdownOpen && (
            <>
              {/* Subtle Backdrop Blur below Mega Menu */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                onClick={() => setProductsDropdownOpen(false)}
                className="pointer-events-auto fixed inset-0 top-[60px] bg-black/55 backdrop-blur-sm z-30 hidden lg:block"
              />

              {/* Full-width Drop-Down Panel */}
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                onMouseEnter={handleMouseEnterProducts}
                onMouseLeave={handleMouseLeaveProducts}
                className="pointer-events-auto hidden lg:block w-full bg-[#0B0D14]/96 backdrop-blur-2xl border-b border-white/[0.08] shadow-[0_32px_90px_-15px_rgba(0,0,0,0.95)] z-40"
              >
                <div className="max-w-5xl mx-auto px-8 py-10 grid grid-cols-12 gap-10">
                  {/* Column 1: Primary Product Links (Large bold Apple-style list) */}
                  <div className="col-span-5 space-y-3">
                    <div className="text-[11px] text-zinc-500 font-medium">
                      Khám phá Sản phẩm
                    </div>
                    <ul className="space-y-2">
                      <li>
                        <Link
                          to="/products"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="text-xl sm:text-2xl font-semibold tracking-tight text-white hover:text-[#6CE5FF] transition-colors block"
                        >
                          Khám phá Tất cả Sản phẩm
                        </Link>
                      </li>
                      {products.map((p) => (
                        <li key={p.id}>
                          <Link
                            to={`/products/${p.slug}`}
                            onClick={() => setProductsDropdownOpen(false)}
                            className="text-lg sm:text-[21px] font-semibold tracking-tight text-zinc-200 hover:text-[#6CE5FF] transition-colors block"
                          >
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-2 space-y-1.5">
                      <Link
                        to="/solutions"
                        onClick={() => setProductsDropdownOpen(false)}
                        className="block text-xs text-zinc-400 hover:text-white transition-colors"
                      >
                        So sánh giải pháp theo ngành
                      </Link>
                      <Link
                        to="/services"
                        onClick={() => setProductsDropdownOpen(false)}
                        className="block text-xs text-zinc-400 hover:text-white transition-colors"
                      >
                        Dịch vụ phát triển phần mềm riêng
                      </Link>
                    </div>
                  </div>

                  {/* Column 2: Purchase & Solutions */}
                  <div className="col-span-3 space-y-3">
                    <div className="text-[11px] text-zinc-500 font-medium">
                      Triển khai & Đặt hàng
                    </div>
                    <ul className="space-y-2.5 text-xs font-medium text-zinc-300">
                      <li>
                        <Link
                          to="/products"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="hover:text-white transition-colors block"
                        >
                          Bảng giá giải pháp
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/cart"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="hover:text-white transition-colors block"
                        >
                          Giỏ hàng Demo
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/checkout"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="hover:text-white transition-colors block"
                        >
                          Thanh toán Demo
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/contact"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="hover:text-white transition-colors block"
                        >
                          Tư vấn lộ trình
                        </Link>
                      </li>
                    </ul>
                  </div>

                  {/* Column 3: Learn More */}
                  <div className="col-span-4 space-y-3">
                    <div className="text-[11px] text-zinc-500 font-medium">
                      Tìm hiểu thêm về 2HT
                    </div>
                    <ul className="space-y-2.5 text-xs font-medium text-zinc-300">
                      <li>
                        <Link
                          to="/projects"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="hover:text-white transition-colors block"
                        >
                          Dự án triển khai tiêu biểu
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/solutions"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="hover:text-white transition-colors block"
                        >
                          Kiến trúc Microservices & Cloud
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/blog"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="hover:text-white transition-colors block"
                        >
                          Góc nhìn công nghệ (Blog)
                        </Link>
                      </li>
                      <li>
                        <Link
                          to="/about"
                          onClick={() => setProductsDropdownOpen(false)}
                          className="hover:text-white transition-colors block"
                        >
                          Về 2HT Technology
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className={`pointer-events-auto lg:hidden bg-[#0A0A0E]/95 backdrop-blur-2xl border border-white/[0.12] px-4 py-5 shadow-2xl ${
                isScrolled ? 'w-[95%] max-w-6xl mt-2 rounded-2xl' : 'w-full border-b'
              }`}
            >
              <div className="space-y-1 mb-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className={`block px-3.5 py-2.5 rounded-xl text-xs font-medium ${
                      isActive(link.href)
                        ? 'bg-white/[0.08] text-white border border-white/15'
                        : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="pt-3 border-t border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => navigate('/contact')}
                  className="w-full py-2.5 rounded-full text-xs font-medium refraction-pill-btn"
                >
                  Tư vấn ngay
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={searchModalOpen} onClose={() => setSearchModalOpen(false)} />
    </>
  );
};
