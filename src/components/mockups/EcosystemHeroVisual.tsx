import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { BrandLogoT } from '../common/BrandLogoT';

interface FloatingMark {
  id: string;
  label: string;
  xIndex: number; // 0..9 left-to-right order for light wave timing
  positionClass: string;
  sizeClass: string;
  rotateClass: string;
  depthOffset: { x: number; y: number };
  renderPaths: (litId: string, rimId: string, backId: string) => React.ReactNode;
}

const MARKS: FloatingMark[] = [
  // Left cluster (outer to inner)
  {
    id: 'kubernetes',
    label: 'Kubernetes',
    xIndex: 0,
    positionClass: 'left-[2%] sm:left-[4%] md:left-[6%] bottom-[12%] sm:bottom-[14%]',
    sizeClass: 'w-14 h-14 sm:w-20 sm:h-20 md:w-24 md:h-24',
    rotateClass: '-rotate-[10deg]',
    depthOffset: { x: 4, y: 5 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        {/* 3D Extrusion */}
        <g transform="translate(3.5, 4.5)">
          <polygon
            points="50,8 84,25 92,61 69,90 31,90 8,61 16,25"
            fill={`url(#${backId})`}
          />
        </g>
        {/* Heptagon + Helm Wheel */}
        <polygon
          points="50,8 84,25 92,61 69,90 31,90 8,61 16,25"
          fill={`url(#${litId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="50" cy="52" r="20" fill="none" stroke={`url(#${rimId})`} strokeWidth="3.2" />
        <circle cx="50" cy="52" r="6" fill={`url(#${backId})`} stroke={`url(#${rimId})`} strokeWidth="1.5" />
        <path
          d="M50,22 L50,35 M73,34 L63,42 M79,59 L66,56 M63,79 L57,67 M37,79 L43,67 M21,59 L34,56 M27,34 L37,42"
          stroke={`url(#${rimId})`}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'docker',
    label: 'Docker',
    xIndex: 1,
    positionClass: 'left-[9%] sm:left-[11%] md:left-[13%] top-[16%] sm:top-[18%]',
    sizeClass: 'w-14 h-12 sm:w-16 sm:h-14 md:w-20 md:h-16',
    rotateClass: 'rotate-[6deg]',
    depthOffset: { x: 3.5, y: 4 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 110 90" className="w-full h-full overflow-visible">
        <path
          d="M12 48 L84 48 C90 48 96 42 98 35 C92 33 88 36 86 40 L82 40 L82 48 M12 48 C12 68 28 80 52 80 C74 80 90 66 94 48 Z M24 34 H36 V44 H24 Z M39 34 H51 V44 H39 Z M54 34 H66 V44 H54 Z M39 21 H51 V31 H39 Z M54 21 H66 V31 H54 Z"
          transform="translate(3.5, 4)"
          fill={`url(#${backId})`}
        />
        <path
          d="M12 48 L84 48 C90 48 96 42 98 35 C92 33 88 36 86 40 L82 40 L82 48 M12 48 C12 68 28 80 52 80 C74 80 90 66 94 48 Z M24 34 H36 V44 H24 Z M39 34 H51 V44 H39 Z M54 34 H66 V44 H54 Z M39 21 H51 V31 H39 Z M54 21 H66 V31 H54 Z"
          fill={`url(#${litId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'python',
    label: 'Python',
    xIndex: 2,
    positionClass: 'left-[16%] sm:left-[18%] md:left-[20%] top-[27%] sm:top-[25%]',
    sizeClass: 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20',
    rotateClass: 'rotate-[10deg]',
    depthOffset: { x: 3.5, y: 4.5 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        {/* Top-left & Bottom-right Python halves */}
        <path
          d="M49 12 C32 12 33 20 33 20 L33 28 L50 28 L50 31 L25 31 C25 31 14 30 14 48 C14 66 24 65 24 65 L31 65 L31 55 C31 55 30 45 41 45 L59 45 C59 45 68 45 68 35 L68 21 C68 21 69 12 49 12 Z M51 88 C68 88 67 80 67 80 L67 72 L50 72 L50 69 L75 69 C75 69 86 70 86 52 C86 34 76 35 76 35 L69 35 L69 45 C69 45 70 55 59 55 L41 55 C41 55 32 55 32 65 L32 79 C32 79 31 88 51 88 Z"
          transform="translate(3.5, 4.5)"
          fill={`url(#${backId})`}
        />
        <path
          d="M49 12 C32 12 33 20 33 20 L33 28 L50 28 L50 31 L25 31 C25 31 14 30 14 48 C14 66 24 65 24 65 L31 65 L31 55 C31 55 30 45 41 45 L59 45 C59 45 68 45 68 35 L68 21 C68 21 69 12 49 12 Z M51 88 C68 88 67 80 67 80 L67 72 L50 72 L50 69 L75 69 C75 69 86 70 86 52 C86 34 76 35 76 35 L69 35 L69 45 C69 45 70 55 59 55 L41 55 C41 55 32 55 32 65 L32 79 C32 79 31 88 51 88 Z"
          fill={`url(#${litId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="40" cy="20" r="2.8" fill={`url(#${backId})`} />
        <circle cx="60" cy="80" r="2.8" fill={`url(#${backId})`} />
      </svg>
    ),
  },
  {
    id: 'react',
    label: 'React & TypeScript',
    xIndex: 3,
    positionClass: 'left-[18%] sm:left-[21%] md:left-[23%] bottom-[6%] sm:bottom-[8%]',
    sizeClass: 'w-16 h-14 sm:w-24 sm:h-20 md:w-28 md:h-24',
    rotateClass: '-rotate-[8deg]',
    depthOffset: { x: 3, y: 4 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 110 100" className="w-full h-full overflow-visible">
        <g transform="translate(3.5, 4)">
          <ellipse cx="55" cy="50" rx="44" ry="17" fill="none" stroke={`url(#${backId})`} strokeWidth="5.5" />
          <ellipse cx="55" cy="50" rx="44" ry="17" transform="rotate(60 55 50)" fill="none" stroke={`url(#${backId})`} strokeWidth="5.5" />
          <ellipse cx="55" cy="50" rx="44" ry="17" transform="rotate(120 55 50)" fill="none" stroke={`url(#${backId})`} strokeWidth="5.5" />
          <circle cx="55" cy="50" r="8" fill={`url(#${backId})`} />
        </g>
        <ellipse cx="55" cy="50" rx="44" ry="17" fill="none" stroke={`url(#${litId})`} strokeWidth="5" />
        <ellipse cx="55" cy="50" rx="44" ry="17" transform="rotate(60 55 50)" fill="none" stroke={`url(#${litId})`} strokeWidth="5" />
        <ellipse cx="55" cy="50" rx="44" ry="17" transform="rotate(120 55 50)" fill="none" stroke={`url(#${litId})`} strokeWidth="5" />
        <ellipse cx="55" cy="50" rx="44" ry="17" fill="none" stroke={`url(#${rimId})`} strokeWidth="1.3" />
        <ellipse cx="55" cy="50" rx="44" ry="17" transform="rotate(60 55 50)" fill="none" stroke={`url(#${rimId})`} strokeWidth="1.3" />
        <ellipse cx="55" cy="50" rx="44" ry="17" transform="rotate(120 55 50)" fill="none" stroke={`url(#${rimId})`} strokeWidth="1.3" />
        <circle cx="55" cy="50" r="7.5" fill={`url(#${litId})`} stroke={`url(#${rimId})`} strokeWidth="1.4" />
      </svg>
    ),
  },
  {
    id: 'database',
    label: 'Database (MySQL / PostgreSQL)',
    xIndex: 4,
    positionClass: 'left-[28%] sm:left-[30%] md:left-[32%] top-[4%] sm:top-[6%]',
    sizeClass: 'w-12 h-14 sm:w-14 sm:h-16 md:w-16 md:h-20',
    rotateClass: '-rotate-[12deg]',
    depthOffset: { x: 3, y: 3.5 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 100 110" className="w-full h-full overflow-visible">
        <path
          d="M16 24 C16 14 84 14 84 24 L84 86 C84 96 16 96 16 86 Z"
          transform="translate(3, 4)"
          fill={`url(#${backId})`}
        />
        <path
          d="M16 24 C16 14 84 14 84 24 L84 86 C84 96 16 96 16 86 Z"
          fill={`url(#${litId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.8"
        />
        <ellipse cx="50" cy="24" rx="34" ry="9" fill={`url(#${litId})`} stroke={`url(#${rimId})`} strokeWidth="1.8" />
        <path d="M16 45 C16 54 84 54 84 45" fill="none" stroke={`url(#${rimId})`} strokeWidth="1.8" />
        <path d="M16 66 C16 75 84 75 84 66" fill="none" stroke={`url(#${rimId})`} strokeWidth="1.8" />
      </svg>
    ),
  },

  // Right cluster (inner to outer)
  {
    id: 'redhat',
    label: 'Red Hat Enterprise',
    xIndex: 5,
    positionClass: 'right-[25%] sm:right-[26%] md:right-[27%] top-[4%] sm:top-[6%]',
    sizeClass: 'w-16 h-12 sm:w-20 sm:h-16 md:w-24 md:h-20',
    rotateClass: '-rotate-[8deg]',
    depthOffset: { x: 3.5, y: 4 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 120 90" className="w-full h-full overflow-visible">
        {/* Red Hat Fedora Silhouette */}
        <path
          d="M28 52 C32 32 42 18 56 20 C62 21 66 25 71 23 C78 20 86 24 89 46 C104 51 112 58 109 66 C104 76 74 78 48 74 C22 70 8 60 12 53 C15 48 22 49 28 52 Z"
          transform="translate(3.5, 4)"
          fill={`url(#${backId})`}
        />
        <path
          d="M28 52 C32 32 42 18 56 20 C62 21 66 25 71 23 C78 20 86 24 89 46 C104 51 112 58 109 66 C104 76 74 78 48 74 C22 70 8 60 12 53 C15 48 22 49 28 52 Z"
          fill={`url(#${litId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.7"
          strokeLinejoin="round"
        />
        {/* Hat Band */}
        <path
          d="M29 49 C46 56 72 56 89 47"
          fill="none"
          stroke={`url(#${rimId})`}
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'security',
    label: 'Zero-Trust Security',
    xIndex: 6,
    positionClass: 'right-[19%] sm:right-[21%] md:right-[22%] bottom-[6%] sm:bottom-[8%]',
    sizeClass: 'w-14 h-16 sm:w-16 sm:h-20 md:w-20 md:h-24',
    rotateClass: 'rotate-[12deg]',
    depthOffset: { x: 4, y: 4.5 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 100 110" className="w-full h-full overflow-visible">
        <path
          d="M50 10 L86 24 V54 C86 76 70 92 50 100 C30 92 14 76 14 54 V24 Z"
          transform="translate(4, 4.5)"
          fill={`url(#${backId})`}
        />
        <path
          d="M50 10 L86 24 V54 C86 76 70 92 50 100 C30 92 14 76 14 54 V24 Z"
          fill={`url(#${litId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Inner Shield Lock / Check Core */}
        <path
          d="M36 53 L46 63 L66 41"
          fill="none"
          stroke={`url(#${rimId})`}
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'microservices',
    label: 'Microservices Mesh',
    xIndex: 7,
    positionClass: 'right-[14%] sm:right-[15%] md:right-[16%] top-[16%] sm:top-[18%]',
    sizeClass: 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20',
    rotateClass: 'rotate-[8deg]',
    depthOffset: { x: 3, y: 4 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        <g transform="translate(3, 4)">
          <polygon points="50,10 66,20 66,38 50,48 34,38 34,20" fill={`url(#${backId})`} />
          <polygon points="26,52 42,62 42,80 26,90 10,80 10,62" fill={`url(#${backId})`} />
          <polygon points="74,52 90,62 90,80 74,90 58,80 58,62" fill={`url(#${backId})`} />
        </g>
        <line x1="50" y1="46" x2="32" y2="60" stroke={`url(#${rimId})`} strokeWidth="2.4" />
        <line x1="50" y1="46" x2="68" y2="60" stroke={`url(#${rimId})`} strokeWidth="2.4" />
        <line x1="42" y1="71" x2="58" y2="71" stroke={`url(#${rimId})`} strokeWidth="2.4" />
        <polygon points="50,10 66,20 66,38 50,48 34,38 34,20" fill={`url(#${litId})`} stroke={`url(#${rimId})`} strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="26,52 42,62 42,80 26,90 10,80 10,62" fill={`url(#${litId})`} stroke={`url(#${rimId})`} strokeWidth="1.6" strokeLinejoin="round" />
        <polygon points="74,52 90,62 90,80 74,90 58,80 58,62" fill={`url(#${litId})`} stroke={`url(#${rimId})`} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'golang',
    label: 'Golang',
    xIndex: 8,
    positionClass: 'right-[4%] sm:right-[6%] md:right-[8%] top-[34%] sm:top-[32%]',
    sizeClass: 'w-20 h-12 sm:w-24 sm:h-16 md:w-28 md:h-20',
    rotateClass: '-rotate-[6deg]',
    depthOffset: { x: 3.5, y: 4 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 140 80" className="w-full h-full overflow-visible">
        {/* Speed lines + bold GO mark */}
        <path
          d="M12 28 H32 M6 40 H28 M14 52 H32 M66 20 C50 20 38 30 38 42 C38 54 48 62 62 62 C74 62 82 54 84 42 H62 V50 H72 C70 53 67 54 62 54 C54 54 49 49 49 41 C49 33 55 28 65 28 C71 28 75 30 78 33 L85 26 C80 22 74 20 66 20 Z M110 20 C96 20 88 29 88 41 C88 53 96 62 110 62 C124 62 132 53 132 41 C132 29 124 20 110 20 Z M110 29 C118 29 121 34 121 41 C121 48 118 53 110 53 C102 53 99 48 99 41 C99 34 102 29 110 29 Z"
          fillRule="evenodd"
          transform="translate(3.5, 4)"
          fill={`url(#${backId})`}
        />
        <path
          d="M66 20 C50 20 38 30 38 42 C38 54 48 62 62 62 C74 62 82 54 84 42 H62 V50 H72 C70 53 67 54 62 54 C54 54 49 49 49 41 C49 33 55 28 65 28 C71 28 75 30 78 33 L85 26 C80 22 74 20 66 20 Z M110 20 C96 20 88 29 88 41 C88 53 96 62 110 62 C124 62 132 53 132 41 C132 29 124 20 110 20 Z M110 29 C118 29 121 34 121 41 C121 48 118 53 110 53 C102 53 99 48 99 41 C99 34 102 29 110 29 Z"
          fillRule="evenodd"
          fill={`url(#${litId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M12 28 H32 M6 40 H28 M14 52 H32"
          stroke={`url(#${rimId})`}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: 'spring-boot',
    label: 'Spring Boot & Java',
    xIndex: 9,
    positionClass: 'right-[5%] sm:right-[7%] md:right-[9%] bottom-[12%] sm:bottom-[14%]',
    sizeClass: 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20',
    rotateClass: 'rotate-[12deg]',
    depthOffset: { x: 3, y: 3.5 },
    renderPaths: (litId, rimId, backId) => (
      <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
        <polygon
          points="50,8 88,29 88,71 50,92 12,71 12,29"
          transform="translate(3, 3.5)"
          fill={`url(#${backId})`}
        />
        <polygon
          points="50,8 88,29 88,71 50,92 12,71 12,29"
          fill={`url(#${litId})`}
          stroke={`url(#${rimId})`}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Power / Spring Leaf Core */}
        <path
          d="M50 28 V48 M64 36 A18 18 0 1 1 36 36"
          fill="none"
          stroke={`url(#${rimId})`}
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

export const EcosystemHeroVisual: React.FC = () => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [wavePhase, setWavePhase] = useState<number>(-0.2);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [pointer, setPointer] = useState<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  // Continuous ~4.8s left-to-right cyan refraction sweep matching the @hours loop
  useEffect(() => {
    let rafId: number;
    const cycleMs = 4800;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = (now - start) % cycleMs;
      // 0..0.18 = dark rim-lit resting phase, 0.18..0.88 = left-to-right light sweep, 0.88..1 = reset fade
      const progress = elapsed / cycleMs;
      setWavePhase(progress);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setPointer({ x, y, active: true });
  };

  const handleMouseLeave = () => {
    setPointer((prev) => ({ ...prev, active: false }));
    setHoveredId(null);
  };

  // Calculate illumination intensity (0..1) for each 3D mark based on wave position or mouse hover
  const getMarkIntensity = (mark: FloatingMark) => {
    if (hoveredId === mark.id) return 1;

    // Sweep window: wave center travels from -0.15 to 1.25 during progress 0.14..0.86
    let waveIntensity = 0;
    if (wavePhase >= 0.12 && wavePhase <= 0.92) {
      const sweepProgress = (wavePhase - 0.12) / 0.80; // 0..1
      const waveCenter = -0.2 + sweepProgress * 1.4; // -0.2..1.2
      const markPos = mark.xIndex / 9; // 0..1
      const dist = Math.abs(waveCenter - markPos);
      // Wide icy-cyan bloom trailing slightly behind the wave front
      const sigma = waveCenter >= markPos ? 0.34 : 0.18;
      waveIntensity = Math.max(0, 1 - dist / sigma);
      // Smooth fade out near end of cycle
      if (wavePhase > 0.82) {
        waveIntensity *= (0.92 - wavePhase) / 0.10;
      }
    }

    // Add interactive cursor proximity boost when hovering the stage
    let pointerBoost = 0;
    if (pointer.active) {
      const markPos = mark.xIndex / 9;
      const distX = Math.abs(pointer.x - markPos);
      pointerBoost = Math.max(0, 1 - distX / 0.28) * 0.75;
    }

    return Math.min(1, Math.max(waveIntensity, pointerBoost));
  };

  const tiltX = pointer.active ? (0.5 - pointer.y) * 5 : 0;
  const tiltY = pointer.active ? (pointer.x - 0.5) * 7 : 0;

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full max-w-[1080px] mx-auto h-[250px] sm:h-[310px] md:h-[340px] select-none flex items-center justify-center perspective-[1200px]"
    >
      {/* Shared SVG Gradient Definitions for Lit vs Dark-Glass Rim Refraction */}
      <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
        <defs>
          {/* Lit icy cyan beveled face */}
          <linearGradient id="cyan-lit-face" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#B8F5FF" />
            <stop offset="35%" stopColor="#6CE5FF" />
            <stop offset="75%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#032C54" />
          </linearGradient>

          {/* Lit bright cyan-white rim */}
          <linearGradient id="cyan-lit-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
            <stop offset="45%" stopColor="#6CE5FF" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.5" />
          </linearGradient>

          {/* Lit 3D extrusion depth */}
          <linearGradient id="cyan-lit-back" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#031930" />
          </linearGradient>

          {/* Dark obsidian resting face */}
          <linearGradient id="obsidian-dark-face" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0C0D12" />
            <stop offset="100%" stopColor="#020204" />
          </linearGradient>

          {/* Razor-thin resting rim highlight (stealth dark glass) */}
          <linearGradient id="obsidian-dark-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
            <stop offset="45%" stopColor="#38BDF8" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#0284C7" stopOpacity="0.06" />
          </linearGradient>

          <linearGradient id="obsidian-dark-back" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06070A" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
        </defs>
      </svg>

      {/* Diffused Ambient Cyan Floor Reflection directly under the cluster */}
      <div
        className="absolute bottom-2 sm:bottom-4 left-1/2 -translate-x-1/2 w-[85%] max-w-[820px] h-20 sm:h-28 rounded-full pointer-events-none transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.24) 0%, rgba(2, 132, 199, 0.12) 45%, rgba(0, 0, 0, 0) 76%)',
          filter: 'blur(22px)',
          opacity: wavePhase >= 0.14 && wavePhase <= 0.88 ? 0.95 : 0.35,
        }}
      />

      {/* Interactive Cursor Light Glow */}
      {pointer.active && (
        <div
          className="absolute w-72 h-72 rounded-full pointer-events-none transition-opacity duration-300"
          style={{
            left: `${pointer.x * 100}%`,
            top: `${pointer.y * 100}%`,
            transform: 'translate(-50%, -50%)',
            background:
              'radial-gradient(circle, rgba(108, 229, 255, 0.16) 0%, rgba(56, 189, 248, 0.05) 45%, transparent 72%)',
            filter: 'blur(18px)',
          }}
        />
      )}

      {/* 3D Tilt Stage Wrapper */}
      <motion.div
        animate={{ rotateX: tiltX, rotateY: tiltY }}
        transition={{ type: 'spring', stiffness: 120, damping: 20, mass: 0.6 }}
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* 10 Floating 3D Refractive Glass Marks */}
        {MARKS.map((mark) => {
          const intensity = getMarkIntensity(mark);
          const isHovered = hoveredId === mark.id;

          return (
            <div
              key={mark.id}
              onMouseEnter={() => setHoveredId(mark.id)}
              onMouseLeave={() => setHoveredId(null)}
              className={`absolute ${mark.positionClass} ${mark.sizeClass} ${mark.rotateClass} cursor-pointer transition-transform duration-500 ease-out z-10`}
              style={{
                transform: `scale(${isHovered ? 1.12 : 1 + intensity * 0.03}) translateY(${-intensity * 4}px)`,
                filter:
                  intensity > 0.15
                    ? `drop-shadow(0 0 ${Math.round(12 + intensity * 18)}px rgba(108, 229, 255, ${(
                        0.28 * intensity
                      ).toFixed(2)}))`
                    : 'none',
              }}
            >
              {/* Resting Dark-Glass Silhouette Layer */}
              <div className="absolute inset-0">
                {mark.renderPaths('obsidian-dark-face', 'obsidian-dark-rim', 'obsidian-dark-back')}
              </div>

              {/* Illuminated Electric Cyan Refraction Layer */}
              <div
                className="absolute inset-0 transition-opacity duration-150"
                style={{ opacity: intensity }}
              >
                {mark.renderPaths('cyan-lit-face', 'cyan-lit-rim', 'cyan-lit-back')}
              </div>

              {/* Minimal Floating Tooltip on Hover */}
              {isHovered && (
                <div className="absolute -top-9 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-full bg-[#111116]/95 border border-white/15 text-[11px] font-medium text-white whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,0.85)] backdrop-blur-md pointer-events-none z-30">
                  {mark.label}
                </div>
              )}
            </div>
          );
        })}

        {/* Centerpiece Obsidian Glass Tile (Stationary anchor with specular corners) */}
        <div className="relative z-20 flex items-center justify-center">
          <div className="obsidian-tile w-36 h-36 sm:w-44 sm:h-44 md:w-52 md:h-52 rounded-[26px] sm:rounded-[32px] flex items-center justify-center overflow-hidden">
            {/* Subtle internal ambient reflection at bottom */}
            <div
              className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse at bottom, rgba(108, 229, 255, 0.12) 0%, transparent 72%)',
              }}
            />

            {/* Sculpted 3D VinFast-style "T" Emblem inside Centerpiece Obsidian Tile */}
            <div className="relative z-10 flex items-center justify-center">
              <BrandLogoT className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32" />
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
