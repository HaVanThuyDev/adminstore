import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { productService } from '../../services/productService';
import { Product } from '../../types/product';
import { Button } from '../../components/common/Button';
import { Badge } from '../../components/common/Badge';
import { SoftwarePreviewCard } from '../../components/mockups/SoftwarePreviewCard';
import { LiveProductDemoModal } from '../../components/mockups/LiveProductDemoModal';
import { 
  RotateCcw, 
  Play, 
  ArrowRight, 
  ChevronRight,
  PackageOpen,
  Sparkles
} from 'lucide-react';

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState<string>(searchParams.get('category') || 'all');
  const [demoOnly, setDemoOnly] = useState<boolean>(searchParams.get('demo') === 'true');

  const [selectedDemoProduct, setSelectedDemoProduct] = useState<Product | null>(null);

  const [allProducts, setAllProducts] = useState<Product[]>(() => productService.getPublished());

  useEffect(() => {
    setSearchTerm(searchParams.get('q') || '');
    setSelectedCategory(searchParams.get('category') || 'all');
    setDemoOnly(searchParams.get('demo') === 'true');
  }, [searchParams]);

  useEffect(() => {
    productService.fetchAll().then((products) => {
      if (Array.isArray(products) && products.length > 0) {
        setAllProducts(products.filter((p) => p.isPublished));
      }
    });
  }, []);

  const filteredProducts = useMemo(() => {
    return allProducts.filter((product) => {
      // Category filter
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }

      // Demo filter
      if (demoOnly && !product.hasLiveDemo) {
        return false;
      }

      // Search filter
      if (searchTerm.trim()) {
        const query = searchTerm.toLowerCase();
        const matchesName = product.name.toLowerCase().includes(query);
        const matchesDesc = product.description.toLowerCase().includes(query);
        const matchesTech = product.techStack.some((t) => t.toLowerCase().includes(query));
        if (!matchesName && !matchesDesc && !matchesTech) return false;
      }

      return true;
    });
  }, [allProducts, selectedCategory, demoOnly, searchTerm]);

  const handleResetFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setDemoOnly(false);
    setSearchParams({});
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-white">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-zinc-500">
        <Link to="/" className="hover:text-[#6CE5FF] transition-colors">
          Trang chủ
        </Link>
        <ChevronRight className="w-3.5 h-3.5 text-zinc-600" />
        <span className="text-zinc-200 font-medium">Sản phẩm phần mềm</span>
      </div>

      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#6CE5FF]/10 border border-[#6CE5FF]/25 text-xs font-semibold text-[#6CE5FF] uppercase mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#6CE5FF]" /> Danh mục giải pháp
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight">
          Hệ sinh thái sản phẩm công nghệ 2HT
        </h1>
        <p className="text-zinc-400 text-sm sm:text-base mt-2 max-w-2xl leading-relaxed">
          Tất cả sản phẩm đều được phát triển bài bản, bảo mật cao và sẵn sàng thử nghiệm trực tiếp trên môi trường demo.
        </p>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between gap-4 text-xs text-zinc-500">
        <span>
          Hiển thị <strong className="text-white">{filteredProducts.length}</strong> sản phẩm phù hợp
        </span>
        {(searchTerm || selectedCategory !== 'all' || demoOnly) && (
          <button
            onClick={handleResetFilters}
            className="text-xs text-zinc-400 hover:text-[#6CE5FF] flex items-center gap-1 hover:underline"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Hiển thị tất cả
          </button>
        )}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="rounded-2xl refraction-card p-12 text-center space-y-4">
          <div className="w-16 h-16 rounded-full bg-white/[0.04] flex items-center justify-center text-zinc-400 mx-auto border border-white/[0.1]">
            <PackageOpen className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-semibold text-white">Không tìm thấy sản phẩm phù hợp</h3>
          <p className="text-xs text-zinc-400 max-w-md mx-auto">
            Không có giải pháp nào khớp với bộ lọc tìm kiếm hiện tại. Hãy thử thay đổi từ khóa hoặc thiết lập lại bộ lọc.
          </p>
          <Button size="sm" variant="outline" onClick={handleResetFilters}>
            Đặt lại tất cả bộ lọc
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="rounded-[24px] refraction-card refraction-sheen hover:-translate-y-1 flex flex-col overflow-hidden group"
            >
              {/* Product Preview Mockup Header */}
              <div className="p-3.5 bg-black/50 border-b border-white/[0.08]">
                <SoftwarePreviewCard
                  type={product.mockupType}
                  previewImage={product.previewImage}
                  name={product.name}
                />
              </div>

              {/* Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-semibold text-[#6CE5FF] uppercase tracking-wider">
                      {product.categoryName}
                    </span>
                    {product.featuredBadge && (
                      <Badge variant={product.badgeVariant || 'primary'} size="sm">
                        {product.featuredBadge}
                      </Badge>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold text-white group-hover:text-[#6CE5FF] transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs font-medium text-zinc-400 mt-1 line-clamp-1">
                    {product.tagline}
                  </p>

                  <p className="text-sm text-zinc-400 mt-3 line-clamp-2 leading-relaxed">
                    {product.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {product.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-white/[0.04] text-zinc-300 border border-white/[0.08]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer and Actions */}
                <div className="pt-4 border-t border-white/[0.08]">
                  <div className="flex items-baseline justify-between mb-4">
                    <span className="text-xs text-zinc-500">Giá đề xuất demo:</span>
                    <span className="text-base font-bold text-white">
                      {Number(product.basePrice) > 0
                        ? `${Math.round(Number(product.basePrice)).toLocaleString('vi-VN')} đ`
                        : 'Liên hệ báo giá'}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedDemoProduct(product)}
                      icon={<Play className="w-3.5 h-3.5 text-[#6CE5FF]" />}
                    >
                      Dùng thử
                    </Button>

                    <Button
                      size="sm"
                      variant="primary"
                      onClick={() => navigate(`/products/${product.slug}`)}
                      icon={<ArrowRight className="w-3.5 h-3.5" />}
                      iconPosition="right"
                    >
                      Chi tiết
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Live Demo Modal */}
      <LiveProductDemoModal
        product={selectedDemoProduct}
        isOpen={!!selectedDemoProduct}
        onClose={() => setSelectedDemoProduct(null)}
      />
    </div>
  );
};
