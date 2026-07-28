'use client';

const features = [
  {
    id: 'variants',
    span: 'col-span-12 lg:col-span-4',
    badge: '28 Variants',
    title: '28 Precision Dark Themes',
    description:
      'Hand-crafted dark palettes ranging from pitch-black obsidian to warm slate—never harsh, engineered for 8+ hour coding sessions.',
    glowColor: 'shadow-[0_0_60px_-10px_rgba(234,88,12,0.5)]',
    borderColor: 'border-orange-500/30 hover:border-orange-400/60',
    curtainOverlay: 'bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-amber-500/50 via-orange-600/20 to-transparent',
  },
  {
    id: 'accents',
    span: 'col-span-12 lg:col-span-4',
    badge: '14 Swatches',
    title: 'Dynamic Accent Controls',
    description:
      'Customize activity badges, focus borders, line highlights, and cursor accents on the fly with 14 curated color swatches.',
    glowColor: 'shadow-[0_0_60px_-10px_rgba(37,99,235,0.5)]',
    borderColor: 'border-blue-500/30 hover:border-blue-400/60',
    curtainOverlay: 'bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-blue-500/50 via-cyan-600/20 to-transparent',
  },
  {
    id: 'icons',
    span: 'col-span-12 lg:col-span-4',
    badge: '10 Sets',
    title: 'Matched File Icons',
    description:
      '10 dedicated file icon sets color-matched to each theme variant for effortless file tree scanning.',
    glowColor: 'shadow-[0_0_60px_-10px_rgba(16,185,129,0.5)]',
    borderColor: 'border-emerald-500/30 hover:border-emerald-400/60',
    curtainOverlay: 'bg-[radial-gradient(ellipse_at_bottom,_var(--tw-gradient-stops))] from-emerald-500/50 via-teal-600/20 to-transparent',
  },
  {
    id: 'dual-icons',
    span: 'col-span-12 lg:col-span-6',
    badge: 'Outline & Solid',
    title: 'Dual Product Icons',
    description:
      'Switch between ultra-sleek 1px wireframe outline icons and bold high-visibility filled icons across your activity bar.',
    glowColor: 'shadow-[0_0_60px_-10px_rgba(244,63,94,0.4)]',
    borderColor: 'border-rose-500/30 hover:border-rose-400/60',
    curtainOverlay: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-rose-500/60 via-amber-600/20 to-transparent',
    hasTopFlame: true,
  },
  {
    id: 'syntax',
    span: 'col-span-12 lg:col-span-6',
    badge: 'Zero Fluff',
    title: 'Semantic Token Highlighting',
    description:
      'Context-aware syntax colors with intentionally dimmed code comments to keep your focus sharp on execution logic.',
    glowColor: 'shadow-[0_0_60px_-10px_rgba(168,85,247,0.4)]',
    borderColor: 'border-purple-500/30 hover:border-purple-400/60',
    curtainOverlay: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-500/50 via-indigo-600/20 to-transparent',
    hasTopFlame: true,
  },
];

export default function FeatureSection() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="grid grid-cols-12 gap-6">
        {features.map((item) => {
          return (
            <div
              key={item.id}
              className={`group relative overflow-hidden rounded-[28px] border bg-black p-8 backdrop-blur-2xl transition-all duration-500 ${item.borderColor} ${item.glowColor} ${item.span} flex flex-col justify-between min-h-[260px]`}
            >
              {/* Flame Top Light Beam */}
              {item.hasTopFlame && (
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 h-32 w-48 rounded-full bg-gradient-to-b from-orange-400 via-rose-500 to-transparent blur-2xl opacity-70 pointer-events-none group-hover:opacity-100 transition-opacity" />
              )}

              {/* Liquid Aurora Ambient Backdrop */}
              <div className={`absolute inset-0 ${item.curtainOverlay} opacity-80 pointer-events-none transition-opacity duration-500 group-hover:opacity-100`} />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />

              {/* Content */}
              <div className="relative z-10">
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
