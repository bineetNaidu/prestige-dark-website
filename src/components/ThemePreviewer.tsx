"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  Contrast,
  FileJson,
  FileText,
  FolderOpen,
  Maximize2,
  Minimize2,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import { PRESTIGE_VARIANTS, VariantKey } from "@/lib/themes";

const VARIANT_ORDER: VariantKey[] = [
  "anthracite",
  "carbon",
  "ocean",
  "deepforest",
  "palenight",
  "volt",
];

type TokenType =
  | "keyword"
  | "string"
  | "function"
  | "number"
  | "variable"
  | "comment"
  | "plain";
type Token = { text: string; type: TokenType };

const CODE_LINES: Token[][] = [
  [{ text: "// theme.config.ts — iOS Liquid Glass Engine", type: "comment" }],
  [{ text: "import", type: "keyword" }, { text: " { defineTheme } ", type: "plain" }, { text: "from", type: "keyword" }, { text: " \"prestige\"", type: "string" }, { text: ";", type: "plain" }],
  [{ text: "", type: "plain" }],
  [{ text: "export", type: "keyword" }, { text: " ", type: "plain" }, { text: "const", type: "keyword" }, { text: " theme = ", type: "plain" }, { text: "defineTheme", type: "function" }, { text: "({", type: "plain" }],
  [{ text: "  name", type: "variable" }, { text: ": ", type: "plain" }, { text: "\"Prestige Dark\"", type: "string" }, { text: ",", type: "plain" }],
  [{ text: "  contrast", type: "variable" }, { text: ": ", type: "plain" }, { text: "0.94", type: "number" }, { text: ",", type: "plain" }],
  [{ text: "  liquidGlass", type: "variable" }, { text: ": ", type: "plain" }, { text: "true", type: "keyword" }, { text: ",", type: "plain" }],
  [{ text: "});", type: "plain" }],
  [{ text: "", type: "plain" }],
  [{ text: "function", type: "keyword" }, { text: " ", type: "plain" }, { text: "applyAccent", type: "function" }, { text: "(color: ", type: "plain" }, { text: "string", type: "keyword" }, { text: ") {", type: "plain" }],
  [{ text: "  return", type: "keyword" }, { text: " theme.", type: "plain" }, { text: "withAccent", type: "function" }, { text: "(color);", type: "plain" }],
  [{ text: "}", type: "plain" }],
];

const FILES = [
  { name: "src", type: "folder", depth: 0, open: true },
  { name: "components", type: "folder", depth: 1, open: true },
  { name: "editor.tsx", type: "tsx", depth: 2 },
  { name: "sidebar.tsx", type: "tsx", depth: 2 },
  { name: "theme.config.ts", type: "ts", depth: 0 },
  { name: "package.json", type: "json", depth: 0 },
] as const;

function FileIcon({ type }: { type: string }) {
  if (type === "folder")
    return <FolderOpen size={14} className="shrink-0 text-[#82AAFF]" />;
  if (type === "json")
    return <FileJson size={14} className="shrink-0 text-[#F78C6C]" />;
  return <FileText size={14} className="shrink-0 text-[#89DDFF]" />;
}

export default function ThemePreviewer() {
  const [variantKey, setVariantKey] = useState<VariantKey>("anthracite");
  const [highContrast, setHighContrast] = useState(false);

  const variant = useMemo(() => PRESTIGE_VARIANTS[variantKey], [variantKey]);

  const bg = highContrast ? "#000000" : variant.bg;
  const sidebarBg = highContrast ? "#000000" : variant.sidebar;
  const statusBg = highContrast ? "#000000" : variant.statusBar;

  const tokenColor = (type: TokenType) => {
    switch (type) {
      case "keyword":
        return variant.keyword;
      case "string":
        return variant.string;
      case "function":
        return variant.function;
      case "number":
        return variant.number;
      case "variable":
        return variant.variable;
      case "comment":
        return variant.comment;
      default:
        return variant.variable;
    }
  };

  return (
    <div className="mx-auto max-w-5xl px-6">
      {/* iOS Liquid Glass Variant Picker Segmented Control */}
      <div className="mb-8 flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.06] p-2 backdrop-blur-3xl saturate-200 shadow-[0_8px_32px_0_rgba(0,0,0,0.37),inset_0_1px_1px_0_rgba(255,255,255,0.35)] max-w-fit mx-auto">
        {VARIANT_ORDER.map((key) => {
          const active = key === variantKey;
          return (
            <button
              key={key}
              onClick={() => setVariantKey(key)}
              className="relative rounded-full px-4 py-2 text-xs font-semibold text-white/70 transition-colors hover:text-white"
            >
              {active && (
                <motion.span
                  layoutId="variant-liquid-pill"
                  className="absolute inset-0 rounded-full border border-white/30 bg-white/20 shadow-[0_4px_12px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.4)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <span
                  className="h-2.5 w-2.5 rounded-full shadow-sm"
                  style={{ backgroundColor: PRESTIGE_VARIANTS[key].accent }}
                />
                {PRESTIGE_VARIANTS[key].name}
              </span>
            </button>
          );
        })}

        <div className="mx-1 h-5 w-px bg-white/15" />

        <button
          onClick={() => setHighContrast((v) => !v)}
          className={`relative z-10 flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all ${
            highContrast
              ? "bg-white text-black shadow-lg"
              : "border border-white/15 bg-white/[0.04] text-white/80 hover:text-white"
          }`}
        >
          <Contrast size={13} />
          High Contrast
        </button>
      </div>

      {/* iOS Liquid Glass IDE Mockup Window */}
      <motion.div
        layout
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-3xl border border-white/20 bg-white/[0.04] backdrop-blur-3xl saturate-200 shadow-[0_20px_80px_0_rgba(0,0,0,0.8),inset_0_1px_1px_0_rgba(255,255,255,0.35)]"
      >
        {/* Ambient Specular Glass Light Stream */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/10 via-transparent to-white/5 opacity-70" />

        {/* Title Bar */}
        <div
          className="flex items-center justify-between px-5 py-3 border-b border-white/10 relative z-10"
          style={{ backgroundColor: sidebarBg, transition: "background-color 0.4s" }}
        >
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57] shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-[#FEBC2E] shadow-sm" />
              <span className="h-3 w-3 rounded-full bg-[#28C840] shadow-sm" />
            </div>
            <span className="ml-2 font-[family-name:var(--font-mono)] text-xs text-white/50 flex items-center gap-1.5">
              <Sparkles size={12} className="text-[#80CBC4]" />
              PrestigeTheme.tsx — prestige-dark
            </span>
          </div>

          <div className="flex items-center gap-2 text-white/40">
            <Minimize2 size={13} />
            <Maximize2 size={13} />
          </div>
        </div>

        <div className="flex relative z-10" style={{ minHeight: 360 }}>
          {/* Sidebar */}
          <div
            className="hidden w-48 shrink-0 border-r py-3 sm:block"
            style={{
              backgroundColor: sidebarBg,
              borderColor: "rgba(255,255,255,0.08)",
              transition: "background-color 0.4s",
            }}
          >
            <div className="mb-2 flex items-center gap-1.5 px-4 text-[10px] font-semibold uppercase tracking-wider text-white/40 font-mono">
              <ChevronDown size={12} /> Prestige-Dark
            </div>
            {FILES.map((f) => (
              <div
                key={f.name}
                className="flex items-center gap-2 px-4 py-1.5 text-[12px] text-white/70 hover:bg-white/[0.05] transition-colors"
                style={{ paddingLeft: 14 + f.depth * 14 }}
              >
                {f.type === "folder" ? (
                  <ChevronDown size={11} className="shrink-0 text-white/30" />
                ) : (
                  <span className="w-[11px] shrink-0" />
                )}
                <FileIcon type={f.type} />
                <span
                  className="truncate font-[family-name:var(--font-mono)]"
                  style={{
                    color: f.name === "theme.config.ts" ? variant.accent : undefined,
                  }}
                >
                  {f.name}
                </span>
              </div>
            ))}
          </div>

          {/* Code Editor */}
          <div
            className="flex-1 overflow-hidden relative"
            style={{ backgroundColor: bg, transition: "background-color 0.4s" }}
          >
            {/* Interactive Code Line Shimmer Wave on Variant Key Switch */}
            <AnimatePresence mode="wait">
              <motion.div
                key={variantKey}
                initial={{ x: "-100%", opacity: 0.6 }}
                animate={{ x: "200%", opacity: 0 }}
                transition={{ duration: 0.8, ease: "easeInOut" }}
                className="pointer-events-none absolute inset-y-0 w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent z-20"
              />
            </AnimatePresence>

            {/* Tab */}
            <div
              className="flex border-b border-white/10"
            >
              <div
                className="relative flex items-center gap-2 px-5 py-2.5 text-[12px] font-mono"
                style={{ backgroundColor: highContrast ? "#000" : bg }}
              >
                <FileIcon type="tsx" />
                <span className="text-white/90 font-medium">
                  PrestigeTheme.tsx
                </span>
                <motion.span
                  layout
                  className="absolute bottom-0 left-0 right-0 h-[2px] rounded-full"
                  style={{ backgroundColor: variant.accent }}
                  transition={{ duration: 0.35 }}
                />
              </div>
            </div>

            <div className="overflow-x-auto px-5 py-4 font-[family-name:var(--font-mono)] text-[13px] leading-[1.9] scrollbar-none">
              {CODE_LINES.map((line, i) => (
                <div key={i} className="flex whitespace-pre">
                  <span className="mr-5 inline-block w-4 select-none text-right text-white/25">
                    {i + 1}
                  </span>
                  {line.length === 0 || (line.length === 1 && line[0].text === "") ? (
                    <span>&nbsp;</span>
                  ) : (
                    line.map((tok, j) => (
                      <motion.span
                        key={j}
                        animate={{ color: tokenColor(tok.type) }}
                        transition={{ duration: 0.4 }}
                      >
                        {tok.text}
                      </motion.span>
                    ))
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Status Bar */}
        <div
          className="flex items-center justify-between px-5 py-2 text-[11px] text-white/60 font-mono border-t border-white/10 relative z-10"
          style={{ backgroundColor: statusBg, transition: "background-color 0.4s" }}
        >
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-white/80">
              <ChevronRight size={12} /> main
            </span>
            <span>TypeScript React</span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 rounded-full shadow-sm"
              style={{ backgroundColor: variant.accent }}
            />
            <span>Ln 10, Col 3</span>
            <span className="text-white/80">Prestige Dark — {variant.name}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
