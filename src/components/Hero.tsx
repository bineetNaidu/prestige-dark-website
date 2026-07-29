"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";
import { useRef, useState } from "react";
import KineticShaderCanvas from "./KineticShaderCanvas";

function GithubMark({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 .5C5.73.5.98 5.24.98 11.5c0 5 3.24 9.24 7.74 10.74.57.1.78-.25.78-.55 0-.27-.01-1.16-.02-2.1-3.15.68-3.81-1.34-3.81-1.34-.52-1.31-1.26-1.66-1.26-1.66-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.01 1.73 2.65 1.23 3.3.94.1-.73.4-1.23.72-1.51-2.51-.29-5.15-1.26-5.15-5.6 0-1.24.44-2.24 1.17-3.03-.12-.29-.51-1.46.11-3.05 0 0 .96-.31 3.15 1.16.91-.25 1.89-.38 2.86-.39.97 0 1.95.13 2.86.39 2.18-1.47 3.15-1.16 3.15-1.16.62 1.59.23 2.76.11 3.05.73.8 1.17 1.8 1.17 3.03 0 4.35-2.64 5.31-5.16 5.59.41.35.77 1.04.77 2.11 0 1.52-.01 2.75-.01 3.12 0 .3.2.66.79.55A10.52 10.52 0 0 0 23.02 11.5C23.02 5.24 18.27.5 12 .5z" />
    </svg>
  );
}

function VSCodeMark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
      <path
        d="M17.5 2.5L8.5 10.8 3.6 7l-1.6 1 5 4-5 4 1.6 1 4.9-3.8 9 8.3 4.5-2.2V4.7L17.5 2.5zm0 4.3v10.4L10.9 12l6.6-5.2z"
        fill="currentColor"
      />
    </svg>
  );
}

function MagneticButton({
  children,
  className,
  href,
  primary,
  external,
}: {
  children: React.ReactNode;
  className?: string;
  href?: string;
  primary?: boolean;
  external?: boolean;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  return (
    <motion.a
      ref={ref}
      href={href ?? "#"}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onMouseMove={(e) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
        const y = (e.clientY - rect.top - rect.height / 2) * 0.4;
        setPos({ x, y });
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 150, damping: 12, mass: 0.4 }}
      className={className}
    >
      {primary && (
        <span
          className="pointer-events-none absolute inset-0 rounded-full opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-70"
          style={{
            background:
              "radial-gradient(circle, rgba(128,203,196,0.55), transparent 70%)",
          }}
        />
      )}
      {children}
    </motion.a>
  );
}

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-28 pb-10 sm:px-10 sm:pt-36">
      {/* WebGL Kinetic Fluid Shader Canvas Background */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-70">
        <KineticShaderCanvas colorScheme="purple" />
      </div>

      {/* mesh gradient glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[8%] top-[4%] h-72 w-72 rounded-full bg-emerald-500/20 blur-[110px]" />
        <div className="absolute right-[6%] top-[18%] h-80 w-80 rounded-full bg-cyan-500/[0.15] blur-[130px]" />
        <div className="absolute left-[38%] top-[32%] h-96 w-96 rounded-full bg-violet-500/[0.12] blur-[140px]" />
      </div>

      <div className="mx-auto max-w-5xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs text-white/70 backdrop-blur-xl"
        >
          <span className="text-[#80CBC4]">
            <VSCodeMark />
          </span>
          v1.0.0 Release — Marketplace Launch Coming Soon
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-[family-name:var(--font-display)] text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl"
        >
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage:
                "linear-gradient(180deg, #F5F7F8 0%, #C7CDD3 55%, #8A939C 100%)",
            }}
          >
            Darkness, Refined.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-6 max-w-2xl text-balance text-base leading-relaxed text-white/60 sm:text-lg"
        >
          A handcrafted suite of 28 dark color variants, matching file icon
          sets, and status bar accent tools — engineered for high-focus
          coding.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <MagneticButton
            primary
            href="#install"
            className="group relative inline-flex items-center gap-2 rounded-full bg-[#E4E7EB] px-6 py-3 text-sm font-medium text-[#0A0B0E] shadow-[0_0_0_1px_rgba(255,255,255,0.1)] transition-transform"
          >
            <Download size={16} strokeWidth={2.2} />
            Download .vsix (v1.0.0)
          </MagneticButton>
          <MagneticButton
            href="https://github.com"
            external
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-white/80 backdrop-blur-xl transition-colors hover:border-white/25 hover:text-white"
          >
            <GithubMark size={16} />
            View Source / GitHub
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  );
}
