import React, { useId } from 'react';

interface BrandLogoTProps {
  className?: string;
  glow?: boolean;
}

/**
 * Transparent 3D sculpted "T" emblem inspired by VinFast's aerodynamic folded-chrome aesthetic.
 */
export const BrandLogoT: React.FC<BrandLogoTProps> = ({
  className = 'w-9 h-9',
  glow = true,
}) => {
  const uid = useId().replace(/:/g, '');
  const gradLit = `${uid}-lit`;
  const gradMid = `${uid}-mid`;
  const gradDark = `${uid}-dark`;
  const gradRim = `${uid}-rim`;

  return (
    <svg
      viewBox="0 0 120 110"
      className={`${className} overflow-visible select-none`}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={
        glow
          ? { filter: 'drop-shadow(0 0 18px rgba(108, 229, 255, 0.38))' }
          : undefined
      }
    >
      <defs>
        {/* Bright top/left chrome-ice highlight */}
        <linearGradient id={gradLit} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="48%" stopColor="#E0F7FF" />
          <stop offset="100%" stopColor="#6CE5FF" />
        </linearGradient>

        {/* Metallic sky-cyan midtone */}
        <linearGradient id={gradMid} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#93E8FF" />
          <stop offset="55%" stopColor="#38BDF8" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>

        {/* Deep cobalt-steel shaded facet for 3D folded depth */}
        <linearGradient id={gradDark} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0EA5E9" />
          <stop offset="55%" stopColor="#0369A1" />
          <stop offset="100%" stopColor="#0A192F" />
        </linearGradient>

        {/* Specular chrome rim outline */}
        <linearGradient id={gradRim} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#6CE5FF" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#0284C7" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      {/* Left Aerodynamic Wing (top bevel + shaded lower bevel) */}
      <polygon
        points="8,18 54,18 60,26 16,26"
        fill={`url(#${gradLit})`}
      />
      <polygon
        points="16,26 60,26 52,36 24,36"
        fill={`url(#${gradMid})`}
      />

      {/* Right Aerodynamic Wing (top bevel + shaded lower bevel) */}
      <polygon
        points="112,18 66,18 60,26 104,26"
        fill={`url(#${gradMid})`}
      />
      <polygon
        points="104,26 60,26 68,36 96,36"
        fill={`url(#${gradDark})`}
      />

      {/* Center Folded Crest Notch */}
      <polygon
        points="48,14 60,26 72,14 65,28 60,34 55,28"
        fill={`url(#${gradLit})`}
      />

      {/* Vertical Sculpted Blade Stem — Left Lit Chrome Facet */}
      <polygon
        points="51,33 60,26 60,100 53,84"
        fill={`url(#${gradLit})`}
      />

      {/* Vertical Sculpted Blade Stem — Right Shaded Metallic Facet */}
      <polygon
        points="69,33 60,26 60,100 67,84"
        fill={`url(#${gradDark})`}
      />

      {/* Crisp Outer Specular Rim */}
      <path
        d="M8,18 L54,18 L48,14 L60,26 L72,14 L66,18 L112,18 L96,36 L68,36 L67,84 L60,100 L53,84 L52,36 L24,36 Z"
        stroke={`url(#${gradRim})`}
        strokeWidth="1.2"
        strokeLinejoin="round"
        fill="none"
      />

      {/* Center Razor Spine Highlight */}
      <line
        x1="60"
        y1="26"
        x2="60"
        y2="98"
        stroke="#FFFFFF"
        strokeOpacity="0.85"
        strokeWidth="1.1"
      />
    </svg>
  );
};
