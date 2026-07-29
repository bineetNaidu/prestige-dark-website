'use client';

import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const features = [
  {
    id: 'variants',
    span: 'col-span-12 md:col-span-6 lg:col-span-4 row-span-2',
    badge: '28 Variants',
    title: '28 Precision Dark Themes',
    description:
      'Hand-crafted dark palettes ranging from pitch-black obsidian to warm slate, charcoal, pine, and midnight navy—never harsh, engineered for marathon 8+ hour coding sessions without eye strain.',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(249,115,22,0.45)]',
    borderColor: 'border-orange-500/30 hover:border-orange-400/70',
    topRightFlare: 'rgba(249, 115, 22, 0.7)',
    bottomLeftFlare: 'rgba(234, 88, 12, 0.5)',
    particleColor: '#f97316',
    isVerticalTall: true,
  },
  {
    id: 'accents',
    span: 'col-span-12 md:col-span-6 lg:col-span-8',
    badge: '14 Swatches',
    title: 'Dynamic Status Bar Accent Controls',
    description:
      'Customize activity badges, focus borders, line highlights, and cursor accents on the fly with 14 curated color swatches (Acid Lime, Bright Teal, Tomato, Cyan, Purple, White, and more).',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(56,189,248,0.45)]',
    borderColor: 'border-cyan-500/30 hover:border-cyan-400/70',
    topRightFlare: 'rgba(56, 189, 248, 0.7)',
    bottomLeftFlare: 'rgba(14, 165, 233, 0.5)',
    particleColor: '#38bdf8',
  },
  {
    id: 'icons',
    span: 'col-span-12 md:col-span-6 lg:col-span-4',
    badge: '10 Sets',
    title: 'Matched File Icons',
    description:
      '10 dedicated file icon sets color-matched to each theme variant for effortless file tree scanning.',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(52,211,153,0.45)]',
    borderColor: 'border-emerald-500/30 hover:border-emerald-400/70',
    topRightFlare: 'rgba(52, 211, 153, 0.7)',
    bottomLeftFlare: 'rgba(16, 185, 129, 0.5)',
    particleColor: '#34d399',
  },
  {
    id: 'dual-icons',
    span: 'col-span-12 md:col-span-6 lg:col-span-4',
    badge: 'Outline & Solid',
    title: 'Dual Product Icons',
    description:
      'Switch between ultra-sleek 1px wireframe outline icons and bold high-visibility filled icons across your activity bar.',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(244,63,94,0.45)]',
    borderColor: 'border-rose-500/30 hover:border-rose-400/70',
    topRightFlare: 'rgba(244, 63, 94, 0.7)',
    bottomLeftFlare: 'rgba(225, 29, 72, 0.5)',
    particleColor: '#f43f5e',
  },
  {
    id: 'syntax',
    span: 'col-span-12 lg:col-span-12',
    badge: 'Zero Fluff Syntax Rules',
    title: 'Semantic Token Highlighting & Zero Fluff Rules',
    description:
      'Distinct syntax colors for functions, keywords, types, variables, and string escapes. Code comments are dimmed intentionally to keep your focus sharp on execution logic across JS/TS, Python, C++, Rust, Go, HTML/CSS, and YAML.',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(168,85,247,0.45)]',
    borderColor: 'border-purple-500/30 hover:border-purple-400/70',
    topRightFlare: 'rgba(168, 85, 247, 0.7)',
    bottomLeftFlare: 'rgba(147, 51, 234, 0.5)',
    particleColor: '#a855f7',
    isFullWidth: true,
  },
];

function TiltCard({ item }: { item: (typeof features)[0] }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 250, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 250, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

  const layer1X = useTransform(mouseXSpring, [-0.5, 0.5], ['-12px', '12px']);
  const layer1Y = useTransform(mouseYSpring, [-0.5, 0.5], ['-12px', '12px']);

  const layer2X = useTransform(mouseXSpring, [-0.5, 0.5], ['-24px', '24px']);
  const layer2Y = useTransform(mouseYSpring, [-0.5, 0.5], ['-24px', '24px']);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className={`group relative ${item.span} [perspective:1000px]`}>
      {/* External Top-Right Light Flare */}
      <div
        className="absolute -top-12 -right-12 h-64 w-64 rounded-full blur-3xl pointer-events-none transition-all duration-500 opacity-70 group-hover:opacity-100 group-hover:scale-125 z-0"
        style={{
          background: `radial-gradient(circle, ${item.topRightFlare} 0%, rgba(0,0,0,0) 70%)`,
        }}
      />

      {/* External Bottom-Left Light Flare */}
      <div
        className="absolute -bottom-12 -left-12 h-64 w-64 rounded-full blur-3xl pointer-events-none transition-all duration-500 opacity-60 group-hover:opacity-90 group-hover:scale-125 z-0"
        style={{
          background: `radial-gradient(circle, ${item.bottomLeftFlare} 0%, rgba(0,0,0,0) 70%)`,
        }}
      />

      {/* 3D Spatial Tilt Container */}
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className={`relative z-10 flex flex-col justify-between h-full ${
          item.isVerticalTall
            ? 'min-h-[460px]'
            : item.isFullWidth
            ? 'min-h-[220px]'
            : 'min-h-[250px]'
        } rounded-[28px] border bg-[#0A0A0E]/90 p-8 backdrop-blur-2xl transition-shadow duration-500 ${item.borderColor} ${item.glowColor}`}
      >
        {/* Fine Dithered Grain Matrix Overlay inside Card */}
        <div
          className="absolute inset-0 pointer-events-none rounded-[28px] opacity-[0.06] mix-blend-overlay"
          style={{
            backgroundImage: `radial-gradient(${item.particleColor} 1px, transparent 1px)`,
            backgroundSize: '12px 12px',
          }}
        />

        {/* Floating 3D Dust & Dithered Light Specs inside Parallax */}
        <motion.div
          style={{ x: layer2X, y: layer2Y, translateZ: '50px' }}
          className="absolute inset-0 pointer-events-none overflow-hidden rounded-[28px]"
        >
          <div
            className="absolute top-4 right-8 h-1.5 w-1.5 rounded-full animate-pulse opacity-80"
            style={{ backgroundColor: item.particleColor }}
          />
          <div
            className="absolute bottom-8 right-16 h-2 w-2 rounded-full animate-ping opacity-50"
            style={{ backgroundColor: item.particleColor }}
          />
          <div
            className="absolute top-1/2 left-8 h-1 w-1 rounded-full opacity-60"
            style={{ backgroundColor: item.particleColor }}
          />
          <div
            className="absolute bottom-12 left-1/3 h-1.5 w-1.5 rounded-full opacity-70"
            style={{ backgroundColor: item.particleColor }}
          />
        </motion.div>

        {/* Parallax Layer 1: Badge */}
        <motion.div
          style={{ x: layer1X, y: layer1Y, translateZ: '30px' }}
          className="relative z-10 mb-6 flex items-center justify-between"
        >
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-mono font-medium text-white/80 uppercase tracking-wider backdrop-blur-md shadow-sm">
            {item.badge}
          </span>
          <span className="font-mono text-[10px] text-white/40">prestigedark.com</span>
        </motion.div>

        {/* Parallax Layer 2: Content */}
        <motion.div style={{ translateZ: '40px' }} className="relative z-10">
          <h3 className={`font-[family-name:var(--font-display)] ${item.isFullWidth ? 'text-2xl sm:text-3xl' : 'text-2xl'} font-bold tracking-tight text-white mb-3 leading-snug`}>
            {item.title}
          </h3>

          <p className="text-xs leading-relaxed text-white/70">
            {item.description}
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function FeatureSection() {
  return (
    <div className="relative mx-auto max-w-6xl px-4 py-8">
      {/* Background Dither Noise Matrix Grid */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`,
          backgroundSize: '16px 16px',
        }}
      />

      <div className="grid grid-cols-12 gap-6">
        {features.map((item) => (
          <TiltCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
