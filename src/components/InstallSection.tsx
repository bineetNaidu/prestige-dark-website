'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, Download, Terminal, Command, CheckCircle2, ExternalLink, ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import { useState } from 'react';

const TABS = [
  { id: 'cli', label: 'One-Line CLI', badge: 'Fastest', icon: Terminal, color: '#10B981', gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent' },
  { id: 'vsix', label: 'VSIX Package', badge: 'Offline', icon: Download, color: '#06B6D4', gradient: 'from-cyan-500/20 via-blue-500/10 to-transparent' },
  { id: 'palette', label: 'Command Palette', badge: 'In-Editor', icon: Command, color: '#A855F7', gradient: 'from-purple-500/20 via-fuchsia-500/10 to-transparent' },
] as const;

export default function InstallSection() {
  const [tab, setTab] = useState<(typeof TABS)[number]['id']>('cli');
  const [copiedCli, setCopiedCli] = useState(false);
  const [copiedVsix, setCopiedVsix] = useState(false);

  const cliCommand = 'code --install-extension prestige-dark-1.0.0.vsix';
  const vsixCommand = 'code --install-extension ./prestige-dark-1.0.0.vsix';

  const currentTab = TABS.find((t) => t.id === tab) || TABS[0];

  const copyCli = async () => {
    try {
      await navigator.clipboard.writeText(cliCommand);
    } catch {
      // fallback
    }
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 1800);
  };

  const copyVsix = async () => {
    try {
      await navigator.clipboard.writeText(vsixCommand);
    } catch {
      // fallback
    }
    setCopiedVsix(true);
    setTimeout(() => setCopiedVsix(false), 1800);
  };

  return (
    <div id="install" className="mx-auto max-w-5xl px-6">
      {/* iOS Liquid Glass Container Frame */}
      <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/[0.05] backdrop-blur-3xl saturate-200 shadow-[0_16px_60px_0_rgba(0,0,0,0.7),inset_0_1px_1px_0_rgba(255,255,255,0.35),inset_0_-1px_1px_0_rgba(255,255,255,0.1)]">
        
        {/* Dynamic Electric Mesh Glow */}
        <div
          className={`pointer-events-none absolute -top-32 -left-32 h-96 w-[120%] rounded-full bg-gradient-to-r ${currentTab.gradient} blur-[90px] transition-all duration-700 opacity-80`}
        />

        {/* Top Window Chrome Bar (iOS Terminal Style) */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4 bg-white/[0.04] relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500/80 hover:bg-rose-500 transition-colors shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80 hover:bg-amber-500 transition-colors shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80 hover:bg-emerald-500 transition-colors shadow-sm" />
            </div>
            <div className="h-4 w-[1px] bg-white/15 mx-1" />
            <span className="font-mono text-xs text-white/50 flex items-center gap-2">
              <Terminal size={13} className="text-[#10B981]" />
              <span className="text-white/90 font-medium">zsh</span> — prestige-dark-installer ~ 80x24
            </span>
          </div>

          {/* Supported IDE Badges */}
          <div className="hidden sm:flex items-center gap-2 font-mono text-[11px] text-white/50">
            <span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-0.5 shadow-sm">VS Code</span>
            <span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-0.5 shadow-sm">Cursor</span>
            <span className="rounded-md border border-white/15 bg-white/10 px-2.5 py-0.5 shadow-sm">Windsurf</span>
          </div>
        </div>

        {/* iOS Liquid Segmented Tab Bar */}
        <div className="flex border-b border-white/10 p-2 sm:p-3 bg-white/[0.02] relative z-10">
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="relative flex flex-1 items-center justify-center gap-2.5 rounded-2xl px-4 py-3.5 text-xs sm:text-sm font-semibold transition-all duration-300"
              >
                {active && (
                  <motion.span
                    layoutId="install-ios-tab-pill"
                    className="absolute inset-0 rounded-2xl border border-white/30 bg-white/20 shadow-[0_4px_12px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.4)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span
                  className={`relative z-10 flex items-center gap-2 ${
                    active ? 'text-white' : 'text-white/50 hover:text-white/80'
                  }`}
                >
                  <t.icon size={16} style={{ color: active ? t.color : undefined }} />
                  {t.label}
                  <span
                    className="hidden sm:inline-block rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold border backdrop-blur-md shadow-sm"
                    style={{
                      borderColor: active ? `${t.color}50` : 'rgba(255,255,255,0.15)',
                      backgroundColor: active ? `${t.color}25` : 'rgba(255,255,255,0.06)',
                      color: active ? '#FFFFFF' : 'rgba(255,255,255,0.5)',
                    }}
                  >
                    {t.badge}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Content Display Panel */}
        <div className="min-h-[240px] p-6 sm:p-10 relative z-10">
          <AnimatePresence mode="wait">
            {tab === 'cli' && (
              <motion.div
                key="cli"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Terminal size={18} className="text-[#10B981]" />
                      Terminal One-Line Installation
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-white/60">
                      Copy & paste into any terminal prompt (macOS, Linux, Windows Terminal, or VS Code command prompt).
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-emerald-500/40 bg-emerald-500/20 px-3.5 py-1 font-mono text-[11px] font-bold text-emerald-300 backdrop-blur-md shadow-sm">
                    <CheckCircle2 size={12} /> Auto-activates
                  </span>
                </div>

                {/* iOS Glass Shell Console */}
                <div className="relative rounded-2xl border border-emerald-500/40 bg-black/40 p-5 sm:p-6 font-mono text-xs sm:text-sm shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)] flex flex-col gap-4">
                  
                  {/* Console History Lines */}
                  <div className="space-y-1.5 text-xs text-white/50 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="text-[#10B981]">➜</span>
                      <span className="text-cyan-400">~</span>
                      <span>prestige-dark-installer --check-env</span>
                    </div>
                    <div className="text-emerald-400/90 font-medium">✔ Environment ready: VS Code / Cursor detected</div>
                  </div>

                  {/* Active Prompt Line */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3 overflow-x-auto scrollbar-none">
                      <span className="text-[#10B981] font-bold">➜</span>
                      <span className="text-cyan-400 font-bold">~</span>
                      <code className="whitespace-nowrap text-[#A3E635] font-semibold">{cliCommand}</code>
                      <span className="h-4 w-2 bg-[#A3E635] animate-pulse inline-block" />
                    </div>
                    {/* iOS Glass Copy Button */}
                    <button
                      onClick={copyCli}
                      className="flex shrink-0 items-center justify-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition-all hover:bg-white/20 hover:scale-105 shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.4)]"
                    >
                      {copiedCli ? (
                        <span className="flex items-center gap-1.5 text-[#A3E635]">
                          <Check size={14} /> Copied!
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5">
                          <Copy size={14} /> Copy Command
                        </span>
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/10 text-xs text-white/50 font-mono">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck size={14} className="text-emerald-400" />
                    Verified extension bundle checksum
                  </span>
                  <a
                    href="https://marketplace.visualstudio.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-white/70 hover:text-white transition-colors"
                  >
                    VS Code Marketplace <ExternalLink size={12} />
                  </a>
                </div>
              </motion.div>
            )}

            {tab === 'vsix' && (
              <motion.div
                key="vsix"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-bold text-white flex items-center gap-2">
                      <Download size={18} className="text-cyan-400" />
                      Offline VSIX Package Download
                    </h3>
                    <p className="mt-1 text-xs sm:text-sm text-white/60">
                      Download the standalone `.vsix` bundle for air-gapped systems or manual editor installation.
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 rounded-2xl border border-cyan-500/40 bg-black/40 p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-500/40 bg-cyan-500/20 text-cyan-300 shadow-sm">
                      <Download size={22} />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white font-mono">prestige-dark-1.0.0.vsix</h4>
                      <p className="text-xs text-white/50 mt-0.5">Size: ~1.2 MB • Compatible with VS Code 1.80+, Cursor & Windsurf</p>
                    </div>
                  </div>

                  <a
                    href="#"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-b from-cyan-300 to-cyan-500 px-6 py-3 text-xs sm:text-sm font-extrabold text-black shadow-[0_6px_20px_rgba(6,182,212,0.4),inset_0_1px_1px_rgba(255,255,255,0.8)] transition-transform hover:scale-105"
                  >
                    <Download size={15} />
                    Download Package (.vsix)
                  </a>
                </div>

                <div className="rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 font-mono text-xs flex items-center justify-between gap-2 shadow-sm">
                  <span className="text-white/50">CLI Install command:</span>
                  <div className="flex items-center gap-3">
                    <code className="text-[#A3E635]">{vsixCommand}</code>
                    <button
                      onClick={copyVsix}
                      className="text-white/70 hover:text-white text-[11px] underline"
                    >
                      {copiedVsix ? 'Copied' : 'Copy'}
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {tab === 'palette' && (
              <motion.div
                key="palette"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-6"
              >
                <div>
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Command size={18} className="text-purple-400" />
                    In-Editor Command Palette Switcher
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-white/60">
                    Switch variants and status bar accents on the fly without leaving your code session.
                  </p>
                </div>

                {/* iOS Glass Keyboard Visualizer Card */}
                <div className="flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-purple-500/40 bg-black/40 p-6 text-center shadow-[inset_0_1px_1px_rgba(255,255,255,0.2)]">
                  <div className="flex items-center gap-2">
                    <kbd className="rounded-xl border border-white/30 bg-white/15 px-4 py-2.5 font-mono text-sm font-extrabold text-white shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.5)]">
                      Cmd ⌘
                    </kbd>
                    <span className="text-white/40 font-bold">+</span>
                    <kbd className="rounded-xl border border-white/30 bg-white/15 px-4 py-2.5 font-mono text-sm font-extrabold text-white shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.5)]">
                      Shift ⇧
                    </kbd>
                    <span className="text-white/40 font-bold">+</span>
                    <kbd className="rounded-xl border border-white/30 bg-white/15 px-4 py-2.5 font-mono text-sm font-extrabold text-white shadow-[0_4px_12px_rgba(0,0,0,0.2),inset_0_1px_1px_rgba(255,255,255,0.5)]">
                      P
                    </kbd>
                  </div>
                  <ArrowRight size={16} className="text-purple-400" />
                  <div className="rounded-xl border border-purple-500/50 bg-purple-500/25 px-4 py-2.5 font-mono text-xs text-purple-200 font-bold shadow-inner">
                    Prestige Dark: Switch Variant
                  </div>
                </div>

                <p className="text-center text-xs text-white/50 font-mono flex items-center justify-center gap-1.5">
                  <Zap size={13} className="text-purple-400" />
                  Lazy-loaded variant switcher engine — zero impact on VS Code startup performance.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
