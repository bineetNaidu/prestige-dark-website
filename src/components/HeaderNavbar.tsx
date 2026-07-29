'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

const navItems = [
  { name: 'Preview', href: '#preview' },
  { name: 'Features', href: '#features' },
  { name: 'Proof', href: '#social-proof' },
  { name: 'Install', href: '#install' },
  { name: 'FAQ', href: '#faq' },
];

export default function HeaderNavbar() {
  const [activeSection, setActiveSection] = useState('preview');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 flex justify-center px-4 transition-all duration-500 ${
        scrolled ? 'pt-3' : 'pt-5'
      }`}
    >
      {/* Scroll-Driven Magnetic Liquid Glass Container */}
      <motion.nav
        animate={{
          scale: scrolled ? 0.96 : 1,
          y: scrolled ? 2 : 0,
        }}
        transition={{ type: 'spring', stiffness: 350, damping: 25 }}
        className="relative flex items-center gap-2 sm:gap-3 rounded-full border border-white/20 bg-white/[0.06] p-1.5 backdrop-blur-3xl saturate-200 shadow-[0_8px_32px_0_rgba(0,0,0,0.37),inset_0_1px_1px_0_rgba(255,255,255,0.35),inset_0_-1px_1px_0_rgba(255,255,255,0.1)] transition-colors duration-300 hover:border-white/30"
      >
        {/* Specular Inner Glint Light Stream */}
        <div className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 via-transparent to-white/5 opacity-80" />

        {/* Brand Logo */}
        <a
          href="#"
          className="relative z-10 flex items-center gap-2.5 rounded-full px-3 py-1.5 font-[family-name:var(--font-display)] font-bold text-xs sm:text-sm text-white transition-opacity hover:opacity-90"
        >
          <Image
            src="/logo.png"
            alt="Prestige Dark Logo"
            width={22}
            height={22}
            className="rounded-lg object-contain shadow-md"
          />
          <span className="tracking-tight">Prestige Dark</span>
        </a>

        {/* Navigation Items Segment */}
        <div className="relative z-10 flex items-center gap-1 border-l border-white/15 pl-2">
          {navItems.map((item) => {
            const sectionId = item.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`relative rounded-full px-3 py-1.5 text-xs font-semibold transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-white/60 hover:text-white/90'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="ios-liquid-pill"
                    className="absolute inset-0 rounded-full bg-white/20 border border-white/30 shadow-[0_4px_12px_rgba(0,0,0,0.15),inset_0_1px_1px_rgba(255,255,255,0.4)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </a>
            );
          })}
        </div>

        {/* Action Button: iOS Glass Capsule */}
        <a
          href="#install"
          className="relative z-10 rounded-full bg-gradient-to-b from-white to-[#E4E7EB] px-4 py-1.5 text-xs font-bold text-[#0A0B0E] shadow-[0_4px_14px_rgba(255,255,255,0.25),inset_0_1px_1px_rgba(255,255,255,0.8)] transition-all hover:scale-105 hover:shadow-[0_6px_20px_rgba(255,255,255,0.35)]"
        >
          Get Theme
        </a>
      </motion.nav>
    </header>
  );
}
