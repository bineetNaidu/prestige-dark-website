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
    <motion.header
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 flex justify-center px-4 pt-4 transition-all duration-300 ${
        scrolled ? 'py-3' : 'py-5'
      }`}
    >
      <nav className="flex items-center gap-1 sm:gap-2 rounded-full border border-white/10 bg-[#0A0A0E]/80 px-4 py-2 backdrop-blur-2xl shadow-2xl">
        <a href="#" className="mr-2 flex items-center gap-2.5 font-[family-name:var(--font-display)] font-bold text-sm text-white">
          <Image src="/logo.png" alt="Prestige Dark Logo" width={22} height={22} className="rounded-md object-contain" />
          Prestige Dark
        </a>

        <div className="flex items-center gap-1 border-l border-white/10 pl-2">
          {navItems.map((item) => {
            const sectionId = item.href.substring(1);
            const isActive = activeSection === sectionId;
            return (
              <a
                key={item.name}
                href={item.href}
                className={`relative rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-white/50 hover:text-white/80'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/15"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </a>
            );
          })}
        </div>

        <a
          href="#install"
          className="ml-2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-black transition-transform hover:scale-105"
        >
          Get Theme
        </a>
      </nav>
    </motion.header>
  );
}
