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
    fallbackImage:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    urlPath: 'app.2ht.vn/ecommerce-hub',
    tag: 'E-Commerce Omnichannel',
    accentGlow: 'from-[#6CE5FF]/20 to-sky-500/10',
  },
  residence: {
    fallbackImage:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80',
    urlPath: 'app.2ht.vn/smart-residence',
    tag: 'Smart Resident Portal',
    accentGlow: 'from-[#6CE5FF]/20 to-blue-500/10',
  },
  business: {
    fallbackImage:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    urlPath: 'app.2ht.vn/erp-matrix',
    tag: 'Enterprise ERP & BPM',
    accentGlow: 'from-sky-400/20 to-indigo-500/10',
  },
  sales: {
    fallbackImage:
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80',
    urlPath: 'app.2ht.vn/sales-pipeline',
    tag: 'Sales & CRM 360°',
    accentGlow: 'from-cyan-400/20 to-teal-500/10',
  },
  hrm: {
    fallbackImage:
      'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80',
    urlPath: 'app.2ht.vn/hrm-attendance',
    tag: 'Smart HRM & Payroll',
    accentGlow: 'from-emerald-400/20 to-cyan-500/10',
  },
  finance: {
    fallbackImage:
      'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80',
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
      <div className="relative h-48 w-full overflow-hidden bg-black">
        <img
          src={imgSrc}
          alt={name || meta.tag}
          onError={() => {
            if (!hasError) {
              setHasError(true);
              setImgSrc(meta.fallbackImage);
            }
          }}
          className="w-full h-full object-cover object-top opacity-85 group-hover/preview:opacity-100 transition-all duration-700 ease-out group-hover/preview:scale-105"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#08080C] via-black/25 to-transparent pointer-events-none" />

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
