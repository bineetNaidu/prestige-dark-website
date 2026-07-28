'use client';

const features = [
  {
    id: 'variants',
    span: 'col-span-12 lg:col-span-4',
    badge: '28 Variants',
    title: '28 Precision Dark Themes',
    description:
      'Hand-crafted dark palettes ranging from pitch-black obsidian to warm slate—never harsh, engineered for 8+ hour coding sessions.',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(249,115,22,0.45)]',
    borderColor: 'border-orange-500/30 hover:border-orange-400/70',
    topRightFlare: 'rgba(249, 115, 22, 0.7)',
    bottomLeftFlare: 'rgba(234, 88, 12, 0.5)',
  },
  {
    id: 'accents',
    span: 'col-span-12 lg:col-span-4',
    badge: '14 Swatches',
    title: 'Dynamic Accent Controls',
    description:
      'Customize activity badges, focus borders, line highlights, and cursor accents on the fly with 14 curated color swatches.',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(56,189,248,0.45)]',
    borderColor: 'border-cyan-500/30 hover:border-cyan-400/70',
    topRightFlare: 'rgba(56, 189, 248, 0.7)',
    bottomLeftFlare: 'rgba(14, 165, 233, 0.5)',
  },
  {
    id: 'icons',
    span: 'col-span-12 lg:col-span-4',
    badge: '10 Sets',
    title: 'Matched File Icons',
    description:
      '10 dedicated file icon sets color-matched to each theme variant for effortless file tree scanning.',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(52,211,153,0.45)]',
    borderColor: 'border-emerald-500/30 hover:border-emerald-400/70',
    topRightFlare: 'rgba(52, 211, 153, 0.7)',
    bottomLeftFlare: 'rgba(16, 185, 129, 0.5)',
  },
  {
    id: 'dual-icons',
    span: 'col-span-12 lg:col-span-6',
    badge: 'Outline & Solid',
    title: 'Dual Product Icons',
    description:
      'Switch between ultra-sleek 1px wireframe outline icons and bold high-visibility filled icons across your activity bar.',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(244,63,94,0.45)]',
    borderColor: 'border-rose-500/30 hover:border-rose-400/70',
    topRightFlare: 'rgba(244, 63, 94, 0.7)',
    bottomLeftFlare: 'rgba(225, 29, 72, 0.5)',
  },
  {
    id: 'syntax',
    span: 'col-span-12 lg:col-span-6',
    badge: 'Zero Fluff',
    title: 'Semantic Token Highlighting',
    description:
      'Context-aware syntax colors with intentionally dimmed code comments to keep your focus sharp on execution logic.',
    glowColor: 'shadow-[0_0_50px_-10px_rgba(168,85,247,0.45)]',
    borderColor: 'border-purple-500/30 hover:border-purple-400/70',
    topRightFlare: 'rgba(168, 85, 247, 0.7)',
    bottomLeftFlare: 'rgba(147, 51, 234, 0.5)',
  },
];

export default function FeatureSection() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid grid-cols-12 gap-6">
        {features.map((item) => {
          return (
            <div key={item.id} className={`group relative ${item.span}`}>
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

              {/* Main Glass Card (overflow-hidden removed so external flares project outside) */}
              <div
                className={`relative z-10 flex flex-col justify-between min-h-[260px] rounded-[28px] border bg-[#0A0A0E]/90 p-8 backdrop-blur-2xl transition-all duration-500 ${item.borderColor} ${item.glowColor}`}
              >
                <div className="mb-6 flex items-center justify-between">
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-mono font-medium text-white/80 uppercase tracking-wider backdrop-blur-md">
                    {item.badge}
                  </span>
                  <span className="font-mono text-[10px] text-white/40">prestigedark.com</span>
                </div>

                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold tracking-tight text-white mb-3 leading-snug">
                  {item.title}
                </h3>

                <p className="text-xs leading-relaxed text-white/70">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
