"use client";

import { motion } from "framer-motion";
import {
  FileCode2,
  FileJson2,
  FileText,
  Braces,
  Cog,
  Search,
  GitBranch,
  Files,
} from "lucide-react";
import { useState } from "react";

const FILE_TYPES = [
  { ext: ".ts", label: "TypeScript", icon: FileCode2 },
  { ext: ".tsx", label: "React", icon: FileCode2 },
  { ext: ".py", label: "Python", icon: FileCode2 },
  { ext: ".rs", label: "Rust", icon: FileCode2 },
  { ext: ".json", label: "JSON", icon: FileJson2 },
  { ext: ".md", label: "Markdown", icon: FileText },
];

const UI_ICONS = [
  { label: "Explorer", icon: Files },
  { label: "Search", icon: Search },
  { label: "Source Control", icon: GitBranch },
  { label: "Settings", icon: Cog },
  { label: "Braces", icon: Braces },
];

export default function IconShowcase() {
  const [solid, setSolid] = useState(false);

  return (
    <div className="mx-auto max-w-4xl px-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {/* file icon sets */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl">
          <p className="mb-1 text-sm font-medium text-white/85">
            Color-matched file icons
          </p>
          <p className="mb-5 text-[13px] text-white/45">
            10 icon sets tuned to every variant&apos;s palette.
          </p>
          <div className="grid grid-cols-3 gap-3">
            {FILE_TYPES.map(({ ext, label, icon: Icon }) => (
              <div
                key={ext}
                className="flex flex-col items-center gap-2 rounded-lg border border-white/5 bg-white/[0.02] py-4 transition-colors hover:border-white/15 hover:bg-white/[0.05]"
              >
                <Icon size={20} strokeWidth={1.6} className="text-[#80CBC4]" />
                <span className="font-[family-name:var(--font-mono)] text-[11px] text-white/70">
                  {ext}
                </span>
                <span className="text-[9.5px] text-white/30">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* product icon themes */}
        <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 backdrop-blur-xl">
          <div className="mb-5 flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-white/85">
                Product icon themes
              </p>
              <p className="text-[13px] text-white/45">
                Switch the entire UI between outline and solid.
              </p>
            </div>
            <div className="flex shrink-0 rounded-full border border-white/10 bg-black/30 p-1 text-[11px]">
              <button
                onClick={() => setSolid(false)}
                className={`rounded-full px-3 py-1 transition-colors ${
                  !solid ? "bg-white/10 text-white" : "text-white/40"
                }`}
              >
                Outline
              </button>
              <button
                onClick={() => setSolid(true)}
                className={`rounded-full px-3 py-1 transition-colors ${
                  solid ? "bg-white/10 text-white" : "text-white/40"
                }`}
              >
                Solid
              </button>
            </div>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {UI_ICONS.map(({ label, icon: Icon }) => (
              <div
                key={label}
                className="flex flex-col items-center gap-2 rounded-lg border border-white/5 bg-white/[0.02] py-4"
              >
                <motion.span
                  animate={{ scale: solid ? 1.05 : 1 }}
                  transition={{ duration: 0.25 }}
                >
                  <Icon
                    size={18}
                    strokeWidth={solid ? 0 : 1.6}
                    fill={solid ? "#82AAFF" : "none"}
                    className={solid ? "text-[#82AAFF]" : "text-white/70"}
                  />
                </motion.span>
                <span className="text-center text-[9px] leading-tight text-white/30">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
