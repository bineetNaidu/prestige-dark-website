'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Star, ShieldCheck, HeartHandshake, CheckCircle2, Pin, Bookmark, ArrowRight, Feather } from 'lucide-react';

const statsNotes = [
  {
    id: 'stat1',
    label: 'Marketplace Downloads',
    display: '15,000+',
    subtext: 'Active VS Code installations',
    color: '#10B981',
    bg: 'bg-[#06291E] border-emerald-500/40 text-emerald-300',
    rotation: -2,
    icon: Download,
  },
  {
    id: 'stat2',
    label: 'Marketplace Rating',
    display: '4.9★',
    subtext: 'Out of 5 stars (180+ reviews)',
    color: '#F59E0B',
    bg: 'bg-[#291B06] border-amber-500/40 text-amber-300',
    rotation: 3,
    icon: Star,
  },
  {
    id: 'stat3',
    label: 'WCAG AAA Compliant',
    display: '100%',
    subtext: '7:1 contrast ratio guaranteed',
    color: '#06B6D4',
    bg: 'bg-[#062429] border-cyan-500/40 text-cyan-300',
    rotation: -1,
    icon: ShieldCheck,
  },
  {
    id: 'stat4',
    label: 'Developer Approval',
    display: '99.4%',
    subtext: 'Based on post-install surveys',
    color: '#A855F7',
    bg: 'bg-[#1D0629] border-purple-500/40 text-purple-300',
    rotation: 2,
    icon: HeartHandshake,
  },
];

const notepadPages = [
  {
    id: 1,
    title: 'Developer Field Note #01',
    author: 'Elena Rostova',
    role: 'Senior Staff Engineer @ Vercel',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    preset: 'Prestige OLED',
    noteBg: 'bg-[#0A1612] border-emerald-500/50',
    tapeBg: 'bg-[#10B981] text-black',
    accentColor: '#10B981',
    stampText: 'VERIFIED BY VERCEL ENG',
    stampBorder: 'border-emerald-400 text-emerald-400 bg-[#10B981]/15',
    noteRotate: '-rotate-1',
    content:
      'Prestige Dark is the first VS Code theme that actually completely eliminated my eye strain during 12-hour coding sprints. The contrast ratio on semantic tokens is perfection.',
  },
  {
    id: 2,
    title: 'Developer Field Note #02',
    author: 'Marcus Chen',
    role: 'Core Contributor @ React',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    preset: 'Midnight Slate',
    noteBg: 'bg-[#08151A] border-cyan-500/50',
    tapeBg: 'bg-[#06B6D4] text-black',
    accentColor: '#06B6D4',
    stampText: 'REACT CORE APPROVED',
    stampBorder: 'border-cyan-400 text-cyan-400 bg-[#06B6D4]/15',
    noteRotate: 'rotate-2',
    content:
      'The custom status bar swatches and file icon pairings bring an insane level of polish to my workspace. I can\'t write code without it anymore.',
  },
  {
    id: 3,
    title: 'Developer Field Note #03',
    author: 'Sarah Jenkins',
    role: 'Lead UI Architect @ Stripe',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    preset: 'Obsidian Charcoal',
    noteBg: 'bg-[#140A1A] border-purple-500/50',
    tapeBg: 'bg-[#A855F7] text-black',
    accentColor: '#A855F7',
    stampText: 'STRIPE UI REVIEWED',
    stampBorder: 'border-purple-400 text-purple-400 bg-[#A855F7]/15',
    noteRotate: '-rotate-2',
    content:
      '28 precision dark variants mean I can switch themes based on ambient room light. The attention to typography and subtle token dimming is unmatched.',
  },
];

export default function SocialProofSection() {
  const [currentPage, setCurrentPage] = useState(0);

  const flipNotepad = () => {
    setCurrentPage((prev) => (prev === notepadPages.length - 1 ? 0 : prev + 1));
  };

  const page = notepadPages[currentPage];

  return (
    <div className="mx-auto max-w-6xl px-6">
      
      {/* SECTION 1: Staggered Entrance Push-Pin Sticky Notes */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-20">
        {statsNotes.map((note, index) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, y: 30, rotate: 0 }}
            whileInView={{ opacity: 1, y: 0, rotate: note.rotation }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{
              type: 'spring',
              stiffness: 300,
              damping: 22,
              delay: index * 0.08,
            }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 20 }}
            className={`relative p-6 rounded-2xl border shadow-2xl transition-shadow duration-300 ${note.bg}`}
          >
            {/* Push Pin */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-white/70 drop-shadow-md">
              <Pin size={20} className="fill-current" />
            </div>

            <div className="flex items-center justify-between mb-4">
              <span className="font-mono text-[10px] uppercase tracking-wider font-bold opacity-80">
                {note.label}
              </span>
              <note.icon size={18} />
            </div>

            <div className="font-[family-name:var(--font-display)] text-4xl font-black mb-2">
              {note.display}
            </div>

            <div className="font-mono text-xs font-medium opacity-85 flex items-center gap-1.5">
              <CheckCircle2 size={12} />
              {note.subtext}
            </div>
          </motion.div>
        ))}
      </div>

      {/* SECTION 2: Solid Dark Engineering Field Journal Pad */}
      <div className="relative mx-auto max-w-4xl">
        
        {/* Top Metallic Spiral Binder Rings */}
        <div className="relative z-30 flex justify-center gap-3 -mb-4">
          {[...Array(12)].map((_, i) => (
            <div
              key={i}
              className="h-8 w-3 rounded-full bg-gradient-to-r from-zinc-700 via-zinc-400 to-zinc-800 border border-black/80 shadow-lg"
            />
          ))}
        </div>

        {/* Outer Dark Solid Leather Notepad Case */}
        <div className="relative rounded-3xl border border-white/20 bg-[#0B0C10] p-6 sm:p-12 shadow-[0_30px_100px_-20px_rgba(0,0,0,1)] overflow-hidden">
          
          {/* Page Tabs Header */}
          <div className="flex items-center justify-between border-b border-white/10 pb-6 mb-8 relative z-10">
            <div className="flex items-center gap-3">
              <Bookmark size={18} className="text-[#80CBC4]" />
              <span className="font-mono text-xs text-white uppercase tracking-widest font-extrabold">
                ENGINEER FIELD LOGS
              </span>
            </div>

            {/* Tab Selectors */}
            <div className="flex items-center gap-2">
              {notepadPages.map((p, idx) => (
                <button
                  key={p.id}
                  onClick={() => setCurrentPage(idx)}
                  className={`rounded-full px-3.5 py-1 font-mono text-[11px] font-bold border transition-all ${
                    currentPage === idx
                      ? 'border-[#80CBC4] bg-[#80CBC4] text-black shadow-lg'
                      : 'border-white/15 bg-white/[0.05] text-white/50 hover:text-white'
                  }`}
                >
                  Log #{p.id}
                </button>
              ))}
            </div>
          </div>

          {/* Flip Card Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={page.id}
              initial={{ rotateX: -60, opacity: 0, scale: 0.95 }}
              animate={{ rotateX: 0, opacity: 1, scale: 1 }}
              exit={{ rotateX: 60, opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 space-y-6"
            >
              {/* Solid Rich Dark Note Sheet attached with High-Contrast Tape */}
              <div
                className={`relative p-8 sm:p-10 rounded-2xl border shadow-2xl transition-transform duration-300 hover:rotate-0 ${page.noteBg} ${page.noteRotate}`}
              >
                {/* High Contrast Washi Tape Strip */}
                <div
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-6 py-1 rounded-md font-mono text-[11px] tracking-wider font-extrabold shadow-lg ${page.tapeBg}`}
                >
                  {page.title}
                </div>

                {/* Hand-Stamped Solid Approval Badge */}
                <div
                  className={`absolute top-6 right-6 border-2 border-dashed px-3 py-1 rounded-lg font-mono text-[10px] font-extrabold tracking-widest rotate-6 shadow-md ${page.stampBorder}`}
                >
                  {page.stampText}
                </div>

                <div className="flex items-start gap-4 mb-6 pt-2">
                  <Feather size={24} className="text-white/40 shrink-0 mt-1" />
                  <p className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold leading-relaxed text-white">
                    “{page.content}”
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-6">
                  <div className="flex items-center gap-4">
                    <img
                      src={page.avatar}
                      alt={page.author}
                      className="h-12 w-12 rounded-full border-2 border-white/30 object-cover shadow-xl"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white flex items-center gap-2">
                        {page.author}
                      </h4>
                      <p className="text-xs text-white/60 font-medium">{page.role}</p>
                    </div>
                  </div>

                  <span
                    className="rounded-full border px-3.5 py-1 font-mono text-xs font-bold self-start sm:self-auto"
                    style={{
                      borderColor: page.accentColor,
                      backgroundColor: `${page.accentColor}25`,
                      color: '#FFFFFF',
                    }}
                  >
                    Preset: {page.preset}
                  </span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Flip Action Bar */}
          <div className="relative z-10 flex items-center justify-between pt-8 border-t border-white/10 mt-8">
            <span className="font-mono text-xs text-white/50 font-medium hidden sm:inline-block">
              Click &quot;Flip Log&quot; or select tabs above to browse field entries
            </span>

            <button
              onClick={flipNotepad}
              className="ml-auto flex items-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs font-black text-black shadow-2xl transition-all hover:scale-105"
            >
              Flip Log <ArrowRight size={14} />
            </button>
          </div>

        </div>

      </div>

    </div>
  );
}
