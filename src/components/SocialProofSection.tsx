'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Sparkles, Star, ShieldCheck, HeartHandshake, TrendingUp, Users, CheckCircle2 } from 'lucide-react';

const stats = [
  {
    id: 'downloads',
    label: 'Marketplace Downloads',
    value: 15000,
    suffix: '+',
    subtext: 'Active VS Code installations',
    trend: '+24% this week',
    icon: Download,
    accentGradient: 'from-emerald-400 to-teal-500',
    glowColor: 'rgba(16, 185, 129, 0.15)',
    borderColor: 'group-hover:border-emerald-500/50',
    badgeBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  },
  {
    id: 'rating',
    label: 'Marketplace Rating',
    value: 4.9,
    suffix: '★',
    isDecimal: true,
    subtext: 'Out of 5 stars (180+ reviews)',
    trend: 'Top 1% theme category',
    icon: Star,
    accentGradient: 'from-amber-400 to-orange-500',
    glowColor: 'rgba(245, 158, 11, 0.15)',
    borderColor: 'group-hover:border-amber-500/50',
    badgeBg: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  },
  {
    id: 'contrast',
    label: 'WCAG AAA Compliant',
    value: 100,
    suffix: '%',
    subtext: '7:1 contrast ratio guaranteed',
    trend: 'Zero eye-strain verified',
    icon: ShieldCheck,
    accentGradient: 'from-cyan-400 to-blue-500',
    glowColor: 'rgba(6, 182, 212, 0.15)',
    borderColor: 'group-hover:border-cyan-500/50',
    badgeBg: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  },
  {
    id: 'satisfaction',
    label: 'Developer Approval',
    value: 99.4,
    suffix: '%',
    isDecimal: true,
    subtext: 'Based on post-install surveys',
    trend: 'Recommended by staff devs',
    icon: HeartHandshake,
    accentGradient: 'from-purple-400 to-rose-500',
    glowColor: 'rgba(168, 85, 247, 0.15)',
    borderColor: 'group-hover:border-purple-500/50',
    badgeBg: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  },
];

const testimonials = [
  {
    quote:
      "Prestige Dark is the first VS Code theme that actually completely eliminated my eye strain during 12-hour coding sprints. The contrast ratio on semantic tokens is perfection.",
    author: "Elena Rostova",
    role: "Senior Staff Engineer @ Vercel",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    variant: "Prestige OLED",
  },
  {
    quote:
      "The custom status bar swatches and file icon pairings bring an insane level of polish to my workspace. I can't write code without it anymore.",
    author: "Marcus Chen",
    role: "Core Contributor @ React",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    variant: "Midnight Slate",
  },
  {
    quote:
      "28 precision dark variants mean I can switch themes based on ambient room light. The attention to typography and subtle token dimming is unmatched.",
    author: "Sarah Jenkins",
    role: "Lead UI Architect @ Stripe",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80",
    variant: "Obsidian Charcoal",
  },
];

function AnimatedCounter({ value, suffix, isDecimal }: { value: number; suffix: string; isDecimal?: boolean }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 1800;
    const steps = 50;
    const increment = value / steps;
    const stepTime = duration / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value]);

  return (
    <span>
      {isDecimal ? displayValue.toFixed(1) : Math.floor(displayValue).toLocaleString()}
      {suffix}
    </span>
  );
}

export default function SocialProofSection() {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  return (
    <div className="mx-auto max-w-6xl px-6">
      {/* High-Impact Modern Stats HUD Dashboard */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-16">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className={`group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0B0C10]/90 p-7 backdrop-blur-2xl transition-all duration-500 hover:-translate-y-1.5 ${stat.borderColor} shadow-2xl overflow-hidden`}
          >
            {/* Top Glowing Mesh Background */}
            <div
              className="absolute -top-16 -right-16 h-44 w-44 rounded-full blur-3xl pointer-events-none transition-opacity duration-500 opacity-40 group-hover:opacity-100"
              style={{ background: stat.glowColor }}
            />

            {/* Header / Icon & Badge */}
            <div className="relative z-10 flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-md shadow-inner text-white transition-transform group-hover:scale-110">
                  <stat.icon size={20} />
                </div>
              </div>
              <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10.5px] font-mono font-medium ${stat.badgeBg}`}>
                <TrendingUp size={10} />
                {stat.trend}
              </span>
            </div>

            {/* Counter Big Display */}
            <div className="relative z-10 mb-4">
              <div className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-extrabold tracking-tight text-white mb-1">
                <span className={`bg-clip-text text-transparent bg-gradient-to-r ${stat.accentGradient}`}>
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} isDecimal={stat.isDecimal} />
                </span>
              </div>
              <h3 className="text-sm font-semibold text-white/90">{stat.label}</h3>
            </div>

            {/* Footer Subtext */}
            <div className="relative z-10 pt-4 border-t border-white/5 flex items-center gap-1.5 text-xs text-white/45">
              <CheckCircle2 size={12} className="text-white/30 shrink-0" />
              {stat.subtext}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Testimonials Showcase Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#0B0C0E]/90 p-8 sm:p-12 backdrop-blur-2xl shadow-2xl"
      >
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <Sparkles size={160} className="text-white" />
        </div>

        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs text-amber-300">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            Loved by Developers Worldwide
          </div>

          <motion.blockquote
            key={activeTestimonial}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
            className="text-lg sm:text-2xl font-medium leading-relaxed text-white/90 font-[family-name:var(--font-display)] mb-8"
          >
            “{testimonials[activeTestimonial].quote}”
          </motion.blockquote>

          <div className="flex flex-col items-center justify-center gap-3">
            <div className="flex items-center gap-3">
              <img
                src={testimonials[activeTestimonial].avatar}
                alt={testimonials[activeTestimonial].author}
                className="h-12 w-12 rounded-full border-2 border-white/20 object-cover shadow-md"
              />
              <div className="text-left">
                <h4 className="text-sm font-semibold text-white">{testimonials[activeTestimonial].author}</h4>
                <p className="text-xs text-white/50">{testimonials[activeTestimonial].role}</p>
              </div>
            </div>

            <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-mono text-white/60">
              Preset: {testimonials[activeTestimonial].variant}
            </span>
          </div>

          {/* Testimonial Selectors */}
          <div className="mt-8 flex justify-center gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveTestimonial(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  activeTestimonial === index ? 'w-8 bg-white' : 'w-2 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
