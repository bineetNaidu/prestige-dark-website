'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Copy, Check, Terminal } from 'lucide-react';

const faqs = [
  {
    num: '01',
    category: 'Installation & Setup',
    question: 'How do I install Prestige Dark in VS Code, Cursor, or Windsurf?',
    answer:
      'Search "Prestige Dark" directly in the extension marketplace or execute the quick terminal command below. Full manual `.vsix` package loading is also supported.',
    snippet: 'code --install-extension prestige-dark-1.0.0.vsix',
    tag: 'Quick Setup',
    accentColor: '#10B981',
    auroraGradient: 'from-emerald-500/20 via-teal-500/10 to-transparent',
    borderGlow: 'border-emerald-500/50 shadow-[0_0_40px_-10px_rgba(16,185,129,0.35)]',
  },
  {
    num: '02',
    category: 'Typography & Ligatures',
    question: 'Which font pairs best with Prestige Dark?',
    answer:
      'Engineered specifically for JetBrains Mono, Fira Code, SF Mono, and Berkeley Mono. Features dedicated cursive italic token overrides for operators, keywords, and function arguments.',
    snippet: '"editor.fontFamily": "\'JetBrains Mono\', \'Fira Code\', monospace"',
    tag: 'Typography',
    accentColor: '#06B6D4',
    auroraGradient: 'from-cyan-500/20 via-sky-500/10 to-transparent',
    borderGlow: 'border-cyan-500/50 shadow-[0_0_40px_-10px_rgba(6,182,212,0.35)]',
  },
  {
    num: '03',
    category: 'Status Bar & Variants',
    question: 'How do I switch theme variants & status bar accents?',
    answer:
      'Press `Cmd+Shift+P` (macOS) or `Ctrl+Shift+P` (Windows/Linux) and trigger "Prestige Dark: Select Accent Color" or "Prestige Dark: Switch Variant". Changes apply instantly without editor restarts.',
    snippet: 'Cmd + Shift + P  →  "Prestige Dark: Switch Variant"',
    tag: 'Command Palette',
    accentColor: '#A855F7',
    auroraGradient: 'from-purple-500/20 via-fuchsia-500/10 to-transparent',
    borderGlow: 'border-purple-500/50 shadow-[0_0_40px_-10px_rgba(168,85,247,0.35)]',
  },
  {
    num: '04',
    category: 'Accessibility & Ergonomics',
    question: 'Is Prestige Dark WCAG AAA contrast compliant?',
    answer:
      'Yes. Every single one of the 28 variants undergoes automated contrast validation to ensure 7:1+ contrast on core code tokens and 4.5:1+ on interface elements for zero eye fatigue.',
    snippet: 'Audit Passed: 7.2:1 (Token Core) | 4.8:1 (UI Baseline)',
    tag: 'WCAG AAA',
    accentColor: '#F59E0B',
    auroraGradient: 'from-amber-500/20 via-orange-500/10 to-transparent',
    borderGlow: 'border-amber-500/50 shadow-[0_0_40px_-10px_rgba(245,158,11,0.35)]',
  },
  {
    num: '05',
    category: 'Customization & Overrides',
    question: 'Can I customize token colors or add custom CSS rules?',
    answer:
      'Fully customizable. Prestige Dark natively supports your `settings.json` `editor.tokenColorCustomizations` and `workbench.colorCustomizations` without breaking layout rules.',
    snippet: '"workbench.colorCustomizations": { "statusBar.background": "#0B0C10" }',
    tag: 'Fully Customizable',
    accentColor: '#F43F5E',
    auroraGradient: 'from-rose-500/20 via-pink-500/10 to-transparent',
    borderGlow: 'border-rose-500/50 shadow-[0_0_40px_-10px_rgba(244,63,94,0.35)]',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleCopy = async (text: string, index: number) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // fallback
    }
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1800);
  };

  return (
    <div id="faq" className="mx-auto max-w-5xl px-6">
      <div className="divide-y divide-white/10 rounded-3xl border border-white/10 bg-[#0B0C10]/95 backdrop-blur-2xl shadow-[0_0_90px_-20px_rgba(0,0,0,0.85)] overflow-hidden">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          const isHovered = hoveredIndex === index;
          const isCopied = copiedIndex === index;

          return (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className={`relative transition-all duration-500 overflow-hidden ${
                isOpen ? 'bg-[#0E0F14]' : isHovered ? 'bg-white/[0.01]' : 'bg-transparent'
              }`}
            >
              {/* Lightweight CSS Aurora Glow Mesh Layer (Zero GPU overhead, GPU accelerated via transform) */}
              {isOpen && (
                <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
                  <div
                    className={`absolute -top-24 -left-24 h-80 w-[120%] rounded-full bg-gradient-to-r ${faq.auroraGradient} blur-3xl opacity-70 will-change-transform animate-pulse`}
                  />
                </div>
              )}

              {/* Electric Left Neon Indicator Bar */}
              <div
                className="absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-300 pointer-events-none z-10"
                style={{
                  backgroundColor: isOpen || isHovered ? faq.accentColor : 'transparent',
                  boxShadow: isOpen ? `0 0 30px 2px ${faq.accentColor}` : 'none',
                }}
              />

              <button
                onClick={() => setOpenIndex(isOpen ? null : index)}
                className="relative z-10 flex w-full items-center justify-between gap-6 px-6 sm:px-10 py-7 text-left group"
              >
                <div className="flex items-center gap-6 sm:gap-10">
                  {/* Oversized Awwwards Index Number */}
                  <span
                    className="font-[family-name:var(--font-display)] text-xl sm:text-2xl font-bold font-mono transition-colors duration-300"
                    style={{
                      color: isOpen || isHovered ? faq.accentColor : 'rgba(255, 255, 255, 0.25)',
                    }}
                  >
                    {faq.num}
                  </span>

                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/40">
                        {faq.category}
                      </span>
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[10px] font-mono border backdrop-blur-md"
                        style={{
                          borderColor: `${faq.accentColor}40`,
                          backgroundColor: `${faq.accentColor}18`,
                          color: faq.accentColor,
                        }}
                      >
                        {faq.tag}
                      </span>
                    </div>
                    <h3 className="font-[family-name:var(--font-display)] text-lg sm:text-2xl font-bold tracking-tight text-white/90 group-hover:text-white transition-colors">
                      {faq.question}
                    </h3>
                  </div>
                </div>

                {/* Minimalist Awwwards Arrow Switcher */}
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 transition-all duration-300 group-hover:border-white/30"
                  style={{
                    backgroundColor: isOpen ? faq.accentColor : 'rgba(255, 255, 255, 0.03)',
                    color: isOpen ? '#000000' : '#FFFFFF',
                    boxShadow: isOpen ? `0 0 20px ${faq.accentColor}80` : 'none',
                  }}
                >
                  <motion.div
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ArrowUpRight size={20} />
                  </motion.div>
                </div>
              </button>

              {/* Expandable Content Block */}
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <div className="relative z-10 px-6 sm:px-10 pb-8 pt-1 pl-[4.5rem] sm:pl-[6.5rem]">
                      <div className={`rounded-2xl border bg-[#060709]/95 p-6 sm:p-8 backdrop-blur-2xl relative overflow-hidden transition-all duration-300 ${faq.borderGlow}`}>
                        {/* Radial Flare */}
                        <div
                          className="absolute -top-12 -right-12 h-44 w-44 rounded-full blur-3xl pointer-events-none opacity-40 animate-pulse"
                          style={{ background: faq.accentColor }}
                        />

                        <p className="text-base sm:text-lg leading-relaxed text-white/90 font-normal mb-6 relative z-10">
                          {faq.answer}
                        </p>

                        {/* Interactive Executable Snippet Bar */}
                        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0A0B0E] p-4 font-mono text-xs shadow-inner">
                          <div className="flex items-center gap-2 overflow-x-auto text-[#A3E635] scrollbar-none">
                            <Terminal size={14} className="text-white/40 shrink-0" />
                            <code className="whitespace-nowrap">{faq.snippet}</code>
                          </div>
                          <button
                            onClick={() => handleCopy(faq.snippet, index)}
                            className="flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.05] px-3 py-1.5 text-[11px] font-medium text-white/80 hover:text-white hover:border-white/20 transition-all self-start sm:self-auto"
                          >
                            {isCopied ? (
                              <span className="flex items-center gap-1 text-[#A3E635]">
                                <Check size={13} /> Copied
                              </span>
                            ) : (
                              <span className="flex items-center gap-1">
                                <Copy size={13} /> Copy Command
                              </span>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
}
