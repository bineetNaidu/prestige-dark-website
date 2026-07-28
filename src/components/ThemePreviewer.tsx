"use client";

import { motion } from "framer-motion";
import {
  ChevronDown,
  ChevronRight,
  Contrast,
  FileJson,
  FileText,
  FolderOpen,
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
  [{ text: "// theme.config.ts", type: "comment" }],
  [{ text: "import", type: "keyword" }, { text: " { defineTheme } ", type: "plain" }, { text: "from", type: "keyword" }, { text: " \"prestige\"", type: "string" }, { text: ";", type: "plain" }],
  [{ text: "", type: "plain" }],
  [{ text: "export", type: "keyword" }, { text: " ", type: "plain" }, { text: "const", type: "keyword" }, { text: " theme = ", type: "plain" }, { text: "defineTheme", type: "function" }, { text: "({", type: "plain" }],
  [{ text: "  name", type: "variable" }, { text: ": ", type: "plain" }, { text: "\"Prestige Dark\"", type: "string" }, { text: ",", type: "plain" }],
  [{ text: "  contrast", type: "variable" }, { text: ": ", type: "plain" }, { text: "0.94", type: "number" }, { text: ",", type: "plain" }],
  [{ text: "  focusRing", type: "variable" }, { text: ": ", type: "plain" }, { text: "true", type: "keyword" }, { text: ",", type: "plain" }],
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
  const borderColor = highContrast ? "#333333" : "rgba(255,255,255,0.07)";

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
    <div className="mx-auto max-w-4xl px-6">
      {/* variant chips */}
      <div className="mb-5 flex flex-wrap items-center justify-center gap-2">
        {VARIANT_ORDER.map((key) => {
          const active = key === variantKey;
          return (
            <button
              key={key}
              onClick={() => setVariantKey(key)}
              className="relative rounded-full px-4 py-1.5 text-xs font-medium text-white/70 transition-colors hover:text-white"
            >
              {active && (
                <motion.span
                  layoutId="variant-pill"
                  className="absolute inset-0 rounded-full border border-white/15 bg-white/[0.06]"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
              <span className="relative flex items-center gap-1.5">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: PRESTIGE_VARIANTS[key].accent }}
                />
                {PRESTIGE_VARIANTS[key].name}
              </span>
            </button>
          );
        })}

        <div className="mx-1 h-4 w-px bg-white/10" />

        <button
          onClick={() => setHighContrast((v) => !v)}
          className={`flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
            highContrast
              ? "border-white/40 bg-white text-black"
              : "border-white/15 bg-white/[0.03] text-white/70 hover:text-white"
          }`}
        >
          <Contrast size={13} />
          High Contrast
        </button>
      </div>

      {/* editor window */}
      <motion.div
        layout
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="overflow-hidden rounded-xl border shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
        style={{ borderColor: "rgba(255,255,255,0.08)" }}
      >
        {/* title bar */}
        <div
          className="flex items-center gap-2 px-4 py-2.5"
          style={{ backgroundColor: sidebarBg, transition: "background-color 0.4s" }}
        >
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
          </div>
          <span className="ml-3 font-[family-name:var(--font-mono)] text-[11px] text-white/40">
            PrestigeTheme.tsx — prestige-dark
          </span>
        </div>

        <div className="flex" style={{ minHeight: 340 }}>
          {/* sidebar */}
          <div
            className="hidden w-44 shrink-0 border-r py-3 sm:block"
            style={{
              backgroundColor: sidebarBg,
              borderColor,
              transition: "background-color 0.4s",
            }}
          >
            <div className="mb-2 flex items-center gap-1 px-3 text-[10px] font-semibold uppercase tracking-wider text-white/40">
              <ChevronDown size={12} /> Prestige-Dark
            </div>
            {FILES.map((f) => (
              <div
                key={f.name}
                className="flex items-center gap-1.5 px-3 py-1 text-[12px] text-white/70 hover:bg-white/[0.04]"
                style={{ paddingLeft: 12 + f.depth * 14 }}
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

          {/* code editor */}
          <div
            className="flex-1 overflow-hidden"
            style={{ backgroundColor: bg, transition: "background-color 0.4s" }}
          >
            {/* tab */}
            <div
              className="flex border-b"
              style={{ borderColor }}
            >
              <div
                className="relative flex items-center gap-2 px-4 py-2 text-[12px]"
                style={{ backgroundColor: highContrast ? "#000" : bg }}
              >
                <FileIcon type="tsx" />
                <span className="font-[family-name:var(--font-mono)] text-white/80">
                  PrestigeTheme.tsx
                </span>
                <motion.span
                  layout
                  className="absolute bottom-0 left-0 right-0 h-[2px]"
                  style={{ backgroundColor: variant.accent }}
                  transition={{ duration: 0.35 }}
                />
              </div>
            </div>

            <div className="overflow-x-auto px-4 py-3 font-[family-name:var(--font-mono)] text-[12.5px] leading-[1.9] scrollbar-none">
              {CODE_LINES.map((line, i) => (
                <div key={i} className="flex whitespace-pre">
                  <span className="mr-4 inline-block w-4 select-none text-right text-white/20">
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

        {/* status bar */}
        <div
          className="flex items-center justify-between px-4 py-1.5 text-[10.5px] text-white/60"
          style={{ backgroundColor: statusBg, transition: "background-color 0.4s" }}
        >
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1">
              <ChevronRight size={11} /> main
            </span>
            <span>TypeScript React</span>
          </div>
          <div className="flex items-center gap-3">
            <span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: variant.accent }}
            />
            <span>Ln 10, Col 3</span>
            <span>Prestige Dark — {variant.name}</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
