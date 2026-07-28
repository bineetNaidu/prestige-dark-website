"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Download, Terminal, Command } from "lucide-react";
import { useState } from "react";

const TABS = [
  { id: "vsix", label: "Download VSIX", icon: Download },
  { id: "cli", label: "CLI Install", icon: Terminal },
  { id: "palette", label: "Command Palette", icon: Command },
] as const;

export default function InstallSection() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("cli");
  const [copied, setCopied] = useState(false);

  const command = "code --install-extension prestige-dark-1.0.0.vsix";

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(command);
    } catch {
      // clipboard unavailable — no-op
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div id="install" className="mx-auto max-w-4xl px-6">
      <div className="rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-xl">
        <div className="flex gap-1 border-b border-white/10 p-2">
          {TABS.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className="relative flex flex-1 items-center justify-center gap-2 rounded-lg px-3 py-2.5 text-[13px] font-medium text-white/60 transition-colors sm:flex-initial sm:px-4"
              >
                {active && (
                  <motion.span
                    layoutId="install-tab"
                    className="absolute inset-0 rounded-lg bg-white/[0.06]"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                <span
                  className={`relative flex items-center gap-2 ${
                    active ? "text-white" : ""
                  }`}
                >
                  <t.icon size={14} />
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="min-h-[180px] p-6 sm:p-8">
          <AnimatePresence mode="wait">
            {tab === "vsix" && (
              <motion.div
                key="vsix"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <p className="text-[15px] font-medium text-white/90">
                    prestige-dark-1.0.0.vsix
                  </p>
                  <p className="mt-1 text-[13px] text-white/45">
                    Grab the package and install it manually from the Extensions view.
                  </p>
                </div>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E4E7EB] px-5 py-2.5 text-[13px] font-medium text-[#0A0B0E] transition-transform hover:scale-[1.03]"
                >
                  <Download size={14} />
                  Download .vsix
                </a>
              </motion.div>
            )}

            {tab === "cli" && (
              <motion.div
                key="cli"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <p className="mb-3 text-[13px] text-white/45">
                  Install from the terminal in one line.
                </p>
                <div className="flex items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0B0C0E] px-4 py-3">
                  <code className="overflow-x-auto whitespace-nowrap font-[family-name:var(--font-mono)] text-[12.5px] text-[#A3E635] scrollbar-none">
                    {command}
                  </code>
                  <button
                    onClick={copy}
                    className="flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11.5px] text-white/70 transition-colors hover:text-white"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="check"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                          className="flex items-center gap-1.5 text-[#A3E635]"
                        >
                          <Check size={13} /> Copied
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ scale: 0.6, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.6, opacity: 0 }}
                          className="flex items-center gap-1.5"
                        >
                          <Copy size={13} /> Copy
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </motion.div>
            )}

            {tab === "palette" && (
              <motion.div
                key="palette"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <p className="mb-3 text-[13px] text-white/45">
                  Switch variants on the fly without leaving your editor.
                </p>
                <div className="flex flex-wrap items-center gap-2 rounded-lg border border-white/10 bg-[#0B0C0E] px-4 py-3 font-[family-name:var(--font-mono)] text-[12.5px]">
                  <kbd className="rounded border border-white/15 bg-white/[0.06] px-2 py-1 text-white/80">
                    Cmd
                  </kbd>
                  <span className="text-white/30">+</span>
                  <kbd className="rounded border border-white/15 bg-white/[0.06] px-2 py-1 text-white/80">
                    Shift
                  </kbd>
                  <span className="text-white/30">+</span>
                  <kbd className="rounded border border-white/15 bg-white/[0.06] px-2 py-1 text-white/80">
                    P
                  </kbd>
                  <span className="mx-1 text-white/30">→</span>
                  <span className="text-[#89DDFF]">
                    Prestige Dark: Switch Theme Variant
                  </span>
                </div>
                <p className="mt-3 text-[12px] text-white/35">
                  Lazy-loaded, so it never slows down your editor&apos;s startup.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
