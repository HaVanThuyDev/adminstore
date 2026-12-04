import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

export interface SoftwarePreviewCardProps {
  type: 'ecommerce' | 'residence' | 'business' | 'sales' | 'hrm' | 'finance';
  previewImage?: string;
  name?: string;
  className?: string;
}

const softwareMeta: Record<
  string,
  {
    fallbackImage: string;
    urlPath: string;
    tag: string;
    accentGlow: string;
  }
> = {
  ecommerce: {
    fallbackImage: '/products/product-1.jpg',
    urlPath: 'app.2ht.vn/ecommerce-hub',
    tag: 'E-Commerce Omnichannel',
    accentGlow: 'from-[#6CE5FF]/20 to-sky-500/10',
  },
  residence: {
    fallbackImage: '/products/product-2.jpg',
    urlPath: 'app.2ht.vn/smart-residence',
    tag: 'Smart Resident Portal',
    accentGlow: 'from-[#6CE5FF]/20 to-blue-500/10',
  },
  business: {
    fallbackImage: '/products/product-3.jpg',
    urlPath: 'app.2ht.vn/erp-matrix',
    tag: 'Enterprise ERP & BPM',
    accentGlow: 'from-sky-400/20 to-indigo-500/10',
  },
  sales: {
    fallbackImage: '/products/product-4.jpg',
    urlPath: 'app.2ht.vn/sales-pipeline',
    tag: 'Sales & CRM 360°',
    accentGlow: 'from-cyan-400/20 to-teal-500/10',
  },
  hrm: {
    fallbackImage: '/products/product-5.jpg',
    urlPath: 'app.2ht.vn/hrm-attendance',
    tag: 'Smart HRM & Payroll',
    accentGlow: 'from-emerald-400/20 to-cyan-500/10',
  },
  finance: {
    fallbackImage: '/products/product-6.jpg',
    urlPath: 'app.2ht.vn/finance-radar',
    tag: 'Cashflow Radar & Fiscal',
    accentGlow: 'from-[#6CE5FF]/20 to-emerald-500/10',
  },
};

export const SoftwarePreviewCard: React.FC<SoftwarePreviewCardProps> = ({
  type,
  previewImage,
  name,
  className = '',
}) => {
  const meta = softwareMeta[type] || softwareMeta.ecommerce;
  const imageSource = previewImage || meta.fallbackImage;
  const [imgSrc, setImgSrc] = useState(imageSource);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setImgSrc(previewImage || meta.fallbackImage);
    setHasError(false);
  }, [previewImage, meta.fallbackImage]);

  return (
    <div
      className={`w-full rounded-xl overflow-hidden border border-white/[0.1] bg-[#08080C] shadow-2xl flex flex-col relative group/preview transition-all duration-300 hover:border-[#6CE5FF]/35 ${className}`}
    >
      <div className="relative h-72 sm:h-80 w-full overflow-hidden bg-black">
        <img
          src={imgSrc}
          alt={name || meta.tag}
          onError={() => {
            if (!hasError) {
              setHasError(true);
              setImgSrc(meta.fallbackImage);
            }
          }}
          className="w-full h-full object-cover object-[50%_42%] opacity-95 group-hover/preview:opacity-100 transition-all duration-700 ease-out group-hover/preview:scale-[1.04]"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#08080C]/80 via-transparent to-transparent pointer-events-none" />

        <div
          className={`absolute inset-0 bg-gradient-to-tr ${meta.accentGlow} opacity-0 group-hover/preview:opacity-100 transition-opacity duration-500 pointer-events-none`}
        />

        <div className="absolute bottom-2.5 left-2.5 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/80 backdrop-blur-md border border-white/[0.14]">
          <Sparkles className="w-3 h-3 text-[#6CE5FF] shrink-0" />
          <span className="text-[10px] font-medium text-zinc-200 tracking-wide">
            {previewImage && name ? name : meta.tag}
          </span>
        </div>
      </div>
    </div>
  );
};
