"use client";

import { motion } from "framer-motion";
import { Check, Palette } from "lucide-react";
import { useState } from "react";
import { ACCENT_SWATCHES } from "@/lib/themes";

export default function AccentPicker() {
  const [active, setActive] = useState(0);
  const accent = ACCENT_SWATCHES[active];

  return (
    <div className="mx-auto max-w-4xl px-6">
      <div className="overflow-hidden rounded-xl border border-white/10 bg-white/[0.02] backdrop-blur-xl">
        <div className="grid gap-0 sm:grid-cols-[1.1fr_1fr]">
          {/* live preview strip */}
          <div className="border-b border-white/10 p-6 sm:border-b-0 sm:border-r">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-white/40">
              Live preview
            </p>

            {/* fake tab row */}
            <div className="mb-3 flex gap-1 rounded-t-lg border border-b-0 border-white/10 bg-[#121316] p-1.5">
              <div className="relative rounded px-3 py-1.5 text-[11px] text-white/80">
                <motion.span
                  layout
                  animate={{ backgroundColor: accent.hex }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-0 left-1 right-1 h-[2px] rounded-full"
                />
                editor.tsx
              </div>
              <div className="rounded px-3 py-1.5 text-[11px] text-white/40">
                utils.ts
              </div>
            </div>

            {/* fake code lines with active line indicator */}
            <div className="space-y-1.5 rounded-b-lg border border-t-0 border-white/10 bg-[#0F1013] p-3 font-[family-name:var(--font-mono)] text-[11.5px]">
              <div className="rounded px-2 py-1 text-white/30">
                const buildTheme = () =&gt; {"{"}
              </div>
              <motion.div
                animate={{ backgroundColor: `${accent.hex}1A` }}
                transition={{ duration: 0.3 }}
                className="relative flex items-center rounded px-2 py-1 text-white/80"
              >
                <motion.span
                  layout
                  animate={{ backgroundColor: accent.hex }}
                  transition={{ duration: 0.3 }}
                  className="absolute left-0 top-0 h-full w-[2px]"
                />
                &nbsp;&nbsp;return applyAccent(color);
              </motion.div>
              <div className="rounded px-2 py-1 text-white/30">{"}"}</div>
            </div>

            {/* fake status bar */}
            <motion.div
              animate={{ backgroundColor: accent.hex }}
              transition={{ duration: 0.3 }}
              className="mt-3 flex items-center justify-between rounded px-3 py-1.5 text-[10.5px] font-medium text-black/80"
            >
              <span className="flex items-center gap-1">
                <Palette size={11} /> Accent Color Picker
              </span>
              <span>{accent.name}</span>
            </motion.div>
          </div>

          {/* swatches */}
          <div className="p-6">
            <p className="mb-4 font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-wider text-white/40">
              $(symbol-color) Accent Color Picker
            </p>
            <div className="grid grid-cols-4 gap-3 sm:grid-cols-4">
              {ACCENT_SWATCHES.map((swatch, i) => (
                <button
                  key={swatch.name}
                  onClick={() => setActive(i)}
                  className="group flex flex-col items-center gap-2"
                  aria-label={`Set accent to ${swatch.name}`}
                >
                  <motion.span
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.94 }}
                    className="relative flex h-10 w-10 items-center justify-center rounded-full border border-white/10"
                    style={{ backgroundColor: swatch.hex }}
                  >
                    {active === i && (
                      <motion.span
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute inset-0 flex items-center justify-center rounded-full ring-2 ring-white/70 ring-offset-2 ring-offset-[#0A0B0E]"
                      >
                        <Check size={14} className="text-black/70" />
                      </motion.span>
                    )}
                  </motion.span>
                  <span className="text-center text-[10.5px] leading-tight text-white/50 group-hover:text-white/80">
                    {swatch.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
