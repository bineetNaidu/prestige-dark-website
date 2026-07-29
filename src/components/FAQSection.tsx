'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'How do I install Prestige Dark in VS Code / Cursor / Windsurf?',
    answer:
      'You can install it directly from the VS Code Extension Marketplace by searching "Prestige Dark". Alternatively, run `code --install-extension prestige-dark-1.0.0.vsix` in your terminal or install manually via the .vsix package download.',
  },
  {
    question: 'Which font pairs best with Prestige Dark?',
    answer:
      'Prestige Dark is tailored specifically for modern monospace programming fonts with ligatures. We strongly recommend JetBrains Mono, Fira Code, SF Mono, or Berkeley Mono with cursive italic keywords enabled.',
  },
  {
    question: 'How do I change status bar accent colors and theme variants?',
    answer:
      'Open your Command Palette (`Cmd+Shift+P` on macOS or `Ctrl+Shift+P` on Windows/Linux) and type "Prestige Dark: Select Accent Color" or "Prestige Dark: Switch Variant". Changes apply instantly without reloading.',
  },
  {
    question: 'Is Prestige Dark WCAG AAA contrast compliant?',
    answer:
      'Yes! All 28 theme variants are mathematically tested against WCAG AAA contrast ratio standards (7:1+ for core text, 4.5:1+ for secondary syntax) to guarantee readability without visual harshness.',
  },
  {
    question: 'Can I customize token colors or add custom CSS rules?',
    answer:
      'Absolutely. Prestige Dark respects your `settings.json` `editor.tokenColorCustomizations` and `workbench.colorCustomizations` blocks, allowing you to layer custom overrides seamlessly.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div id="faq" className="mx-auto max-w-4xl px-6">
      <div className="space-y-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="overflow-hidden rounded-2xl border border-white/10 bg-[#0B0C0E]/80 backdrop-blur-xl transition-all duration-300 hover:border-white/20"
            >
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between gap-4 p-6 text-left"
              >
                <span className="flex items-center gap-3 text-base sm:text-lg font-medium text-white/90">
                  <HelpCircle size={18} className="text-white/40 shrink-0" />
                  {faq.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={{ duration: 0.3, ease: 'easeInOut' }}
                  className="rounded-full border border-white/10 bg-white/[0.04] p-1.5 text-white/60 shrink-0"
                >
                  <ChevronDown size={16} />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="border-t border-white/5 px-6 pb-6 pt-2 text-sm leading-relaxed text-white/60">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
