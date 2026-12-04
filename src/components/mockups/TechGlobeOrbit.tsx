import React, { useEffect, useRef, useState } from 'react';
import { LucideIcon } from 'lucide-react';

export interface OrbitCategoryItem {
  id: string;
  name: string;
  count: string;
  icon: LucideIcon;
  color: string;
  border: string;
  glow: string;
  iconActive: string;
  titleActive: string;
}

interface TechGlobeOrbitProps {
  categories: OrbitCategoryItem[];
  onSelectCategory: (id: string) => void;
}

interface GlobePoint {
  x: number;
  y: number;
  z: number;
  isHub: boolean;
  pulseOffset: number;
}

export const TechGlobeOrbit: React.FC<TechGlobeOrbitProps> = ({
  categories,
  onSelectCategory,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [stageWidth, setStageWidth] = useState<number>(1020);
  const [orbitAngle, setOrbitAngle] = useState<number>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const update = () => {
      setStageWidth(el.getBoundingClientRect().width);
    };
    update();

    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Continuous smooth 3D orbital rotation around the globe equator
  useEffect(() => {
    let rafId: number;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (hoveredIdx === null) {
        setOrbitAngle((prev) => (prev + dt * 0.45) % (Math.PI * 2));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hoveredIdx]);

  // Real-time 3D Tech Network Globe on Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 340;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const numPoints = 190;
    const points: GlobePoint[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < numPoints; i++) {
      const y = 1 - (i / (numPoints - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      points.push({
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
        isHub: i % 10 === 0,
        pulseOffset: i * 0.65,
      });
    }

    const hubIndices = points
      .map((p, idx) => (p.isHub ? idx : -1))
      .filter((idx) => idx !== -1);

    const links: Array<[number, number]> = [];
    for (let i = 0; i < hubIndices.length; i++) {
      for (let j = i + 1; j < hubIndices.length; j++) {
        const a = points[hubIndices[i]];
        const b = points[hubIndices[j]];
        const dist = Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z);
        if (dist < 1.1) {
          links.push([hubIndices[i], hubIndices[j]]);
        }
      }
    }

    let rafId: number;
    const startTime = performance.now();

    const render = (now: number) => {
      const t = (now - startTime) / 1000;
      const rotY = t * 0.5;
      const tiltX = 0.25;

      const cx = size / 2;
      const cy = size / 2;
      const R = 112;

      ctx.clearRect(0, 0, size, size);

      // Outer atmospheric cyan glow halo
      const haloGrad = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R * 1.44);
      haloGrad.addColorStop(0, 'rgba(108, 229, 255, 0.20)');
      haloGrad.addColorStop(0.55, 'rgba(2, 132, 199, 0.08)');
      haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = haloGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.44, 0, Math.PI * 2);
      ctx.fill();

      // Solid opaque sphere base so back-half orbiting items are properly occluded behind the globe
      ctx.fillStyle = '#03060C';
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Lit obsidian gradient shading on the sphere
      const bodyGrad = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.35, R * 0.1, cx, cy, R);
      bodyGrad.addColorStop(0, 'rgba(20, 44, 72, 0.92)');
      bodyGrad.addColorStop(0.55, 'rgba(6, 12, 22, 0.96)');
      bodyGrad.addColorStop(1, 'rgba(2, 4, 8, 1)');
      ctx.fillStyle = bodyGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();

      // Specular rim border
      const rimGrad = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R);
      rimGrad.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
      rimGrad.addColorStop(0.35, 'rgba(108, 229, 255, 0.5)');
      rimGrad.addColorStop(1, 'rgba(2, 132, 199, 0.12)');
      ctx.strokeStyle = rimGrad;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.stroke();

      const project = (px: number, py: number, pz: number) => {
        const x1 = px * Math.cos(rotY) - pz * Math.sin(rotY);
        const z1 = px * Math.sin(rotY) + pz * Math.cos(rotY);
        const y2 = py * Math.cos(tiltX) - z1 * Math.sin(tiltX);
        const z2 = py * Math.sin(tiltX) + z1 * Math.cos(tiltX);
        return {
          sx: cx + x1 * R,
          sy: cy + y2 * R,
          z: z2,
        };
      };

      // Wireframe latitude & longitude mesh
      ctx.lineWidth = 0.75;
      for (let lat = -60; lat <= 60; lat += 30) {
        const phi = (lat * Math.PI) / 180;
        const ry = Math.sin(phi);
        const rCircle = Math.cos(phi);
        ctx.beginPath();
        let started = false;
        for (let seg = 0; seg <= 48; seg++) {
          const theta = (seg / 48) * Math.PI * 2;
          const p = project(Math.cos(theta) * rCircle, ry, Math.sin(theta) * rCircle);
          if (p.z > -0.15) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy);
              started = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = 'rgba(108, 229, 255, 0.18)';
        ctx.stroke();
      }

      for (let lon = 0; lon < 180; lon += 30) {
        const theta = (lon * Math.PI) / 180;
        ctx.beginPath();
        let started = false;
        for (let seg = 0; seg <= 48; seg++) {
          const phi = (seg / 48) * Math.PI * 2;
          const p = project(
            Math.cos(phi) * Math.cos(theta),
            Math.sin(phi),
            Math.cos(phi) * Math.sin(theta)
          );
          if (p.z > -0.15) {
            if (!started) {
              ctx.moveTo(p.sx, p.sy);
              started = true;
            } else {
              ctx.lineTo(p.sx, p.sy);
            }
          } else {
            started = false;
          }
        }
        ctx.strokeStyle = 'rgba(108, 229, 255, 0.15)';
        ctx.stroke();
      }

      const projected = points.map((pt) => ({
        ...pt,
        ...project(pt.x, pt.y, pt.z),
      }));

      // Tech network mesh links + traveling data pulses
      links.forEach(([iA, iB], linkIdx) => {
        const a = projected[iA];
        const b = projected[iB];
        if (a.z < -0.2 && b.z < -0.2) return;

        const alpha = Math.max(0.08, Math.min(0.6, ((a.z + b.z) * 0.5 + 0.5) * 0.52));
        ctx.strokeStyle = `rgba(108, 229, 255, ${alpha.toFixed(2)})`;
        ctx.lineWidth = 1.05;
        ctx.beginPath();
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
        ctx.stroke();

        const progress = (t * 0.65 + linkIdx * 0.21) % 1;
        const px = a.sx + (b.sx - a.sx) * progress;
        const py = a.sy + (b.sy - a.sy) * progress;
        const pz = a.z + (b.z - a.z) * progress;
        if (pz > -0.1) {
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(px, py, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      // Sphere nodes
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const p of sorted) {
        const depth = (p.z + 1) / 2;
        const alpha = 0.14 + depth * 0.86;

        if (p.isHub && p.z > -0.05) {
          const pulse = 0.5 + 0.5 * Math.sin(t * 3.2 + p.pulseOffset);
          ctx.fillStyle = `rgba(108, 229, 255, ${(0.28 * depth * pulse).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 5 + pulse * 3, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 2.2, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(108, 229, 255, ${(alpha * 0.7).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, 0.9 + depth * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // Saturn-ring 3D horizontal perspective orbit matching the user's sketch:
  // Wide rx around the globe equator, shallow ry so items pass behind (shrinking) & in front (growing + glowing at center)
  const isCompact = stageWidth < 640;
  const rx = isCompact
    ? Math.min(165, Math.max(130, stageWidth * 0.42))
    : Math.min(430, Math.max(250, stageWidth * 0.40));
  const ry = isCompact ? 34 : Math.min(72, Math.max(48, rx * 0.165));
  const stageHeight = isCompact ? 310 : 410;
  const cx = stageWidth / 2;
  const cy = stageHeight / 2;

  // Compute orbital coordinates and find which item is closest to the front-center point (sin(theta) -> +1)
  let frontMostIndex = 0;
  let maxDepth = -Infinity;

  const positions = categories.map((_, idx) => {
    const theta = orbitAngle + (idx * Math.PI * 2) / categories.length + Math.PI / 2;
    const x = Math.cos(theta) * rx;
    const y = Math.sin(theta) * ry;
    const depth = Math.sin(theta); // -1 (back behind globe) .. +1 (front center)
    if (depth > maxDepth) {
      maxDepth = depth;
      frontMostIndex = idx;
    }
    return { x, y, depth };
  });

  const activeIndex = hoveredIdx !== null ? hoveredIdx : frontMostIndex;
  const activeCategory = categories[activeIndex];

  return (
    <div
      ref={stageRef}
      style={{ height: stageHeight }}
      className="relative w-full max-w-6xl mx-auto flex items-center justify-center select-none"
    >
      {/* BACK HALF of Saturn Orbital Ring (passes BEHIND the globe, zIndex: 10) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-10 overflow-visible"
        aria-hidden="true"
      >
        <path
          d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 1 ${cx + rx} ${cy}`}
          fill="none"
          stroke="rgba(108, 229, 255, 0.16)"
          strokeWidth="1.2"
          strokeDasharray="5 5"
        />
      </svg>

      {/* CENTER: Spinning 3D Tech Network Globe (zIndex: 20, occludes back-half items!) */}
      <div className="relative z-20 flex items-center justify-center pointer-events-none">
        <canvas
          ref={canvasRef}
          className={isCompact ? 'w-[170px] h-[170px]' : 'w-[260px] h-[260px] md:w-[290px] md:h-[290px]'}
        />
      </div>

      {/* FRONT HALF of Saturn Orbital Ring (passes IN FRONT OF the globe, zIndex: 25) */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-[25] overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="front-ring-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(108, 229, 255, 0.18)" />
            <stop offset="50%" stopColor={activeCategory.color} stopOpacity="0.85" />
            <stop offset="100%" stopColor="rgba(108, 229, 255, 0.18)" />
          </linearGradient>
        </defs>
        <path
          d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`}
          fill="none"
          stroke="url(#front-ring-glow)"
          strokeWidth="1.8"
        />
      </svg>

      {/* 6 Orbiting Items: shrink behind globe (z < 20), grow & illuminate brightly at front center (z > 25) */}
      {categories.map((cat, idx) => {
        const Icon = cat.icon;
        const pos = positions[idx];
        const depthNorm = (pos.depth + 1) / 2; // 0 (back) .. 1 (front center)
        const isInFront = pos.depth >= 0;

        // Smooth scale curve: shrinks to 0.56 behind the globe, grows to 1.22 at front center
        const baseScale = 0.56 + Math.pow(depthNorm, 1.35) * 0.66;
        const isLit = idx === activeIndex && (hoveredIdx !== null || pos.depth > 0.65);
        const scale = hoveredIdx === idx ? 1.24 : baseScale;

        // Opacity dims smoothly in the back half so it feels tucked behind the sphere
        const opacity = hoveredIdx === idx ? 1 : isInFront ? 0.68 + pos.depth * 0.32 : 0.22 + depthNorm * 0.42;

        // Real 3D Z-layering relative to globe (globe is zIndex 20)
        const zIndex = hoveredIdx === idx ? 50 : isInFront ? Math.round(28 + pos.depth * 20) : Math.round(6 + depthNorm * 10);

        return (
          <div
            key={cat.id}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            onClick={() => onSelectCategory(cat.id)}
            style={{
              left: `calc(50% + ${pos.x.toFixed(1)}px)`,
              top: `calc(50% + ${pos.y.toFixed(1)}px)`,
              transform: `translate(-50%, -50%) scale(${scale.toFixed(3)})`,
              opacity,
              zIndex,
            }}
            className="absolute flex flex-col items-center cursor-pointer group transition-[box-shadow,filter] duration-200"
          >
            {/* Glowing Icon / Node Box */}
            <div
              style={
                {
                  '--cat-color': cat.color,
                  '--cat-border': cat.border,
                  '--cat-glow': cat.glow,
                  boxShadow: isLit
                    ? `0 0 36px -2px ${cat.glow}, inset 0 1px 0 rgba(255,255,255,0.4)`
                    : undefined,
                } as React.CSSProperties
              }
              className={`category-beam-card ${isLit ? 'is-lit' : ''} ${
                isCompact
                  ? 'w-12 h-12 rounded-xl'
                  : 'w-14 h-14 sm:w-16 sm:h-16 rounded-2xl'
              } flex items-center justify-center backdrop-blur-xl transition-colors duration-300`}
            >
              {/* Soft radial inner illumination when at front center */}
              <div
                className="absolute inset-0 rounded-[inherit] pointer-events-none transition-opacity duration-300"
                style={{
                  opacity: isLit ? 1 : 0,
                  background: `radial-gradient(circle at 50% 40%, ${cat.glow.replace('0.42', '0.32')} 0%, transparent 75%)`,
                }}
              />

              <div
                className="relative z-10 flex items-center justify-center transition-transform duration-300"
                style={{ color: isLit ? cat.color : '#A1A1AA' }}
              >
                <Icon className={isCompact ? 'w-5 h-5' : 'w-6 h-6'} />
              </div>
            </div>

            {/* Label pill (brightens when passing through the front-center spotlight) */}
            <div
              className="mt-2 px-3 py-1 rounded-full bg-black/90 border backdrop-blur-md whitespace-nowrap transition-all duration-300"
              style={{
                borderColor: isLit ? cat.border : 'rgba(255,255,255,0.08)',
                boxShadow: isLit ? `0 0 18px -4px ${cat.glow}` : 'none',
              }}
            >
              <span
                className="text-[10px] sm:text-xs font-semibold transition-colors duration-300"
                style={{ color: isLit ? cat.color : '#94A3B8' }}
              >
                {cat.name}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
