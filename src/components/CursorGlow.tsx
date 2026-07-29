'use client';

import { useEffect, useRef } from 'react';

export default function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Media query check: disable cursor tracking on mobile/touch screens to save CPU battery
    if (window.matchMedia('(max-width: 768px)').matches) return;

    let latestX = -400;
    let latestY = -400;
    let ticking = false;

    const updatePosition = () => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${latestX - 200}px, ${latestY - 200}px, 0)`;
      }
      ticking = false;
    };

    const handleMouseMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;

      if (!ticking) {
        requestAnimationFrame(updatePosition);
        ticking = true;
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={glowRef}
      className="pointer-events-none fixed top-0 left-0 z-30 h-[400px] w-[400px] rounded-full opacity-20 blur-3xl will-change-transform hidden md:block"
      style={{
        background:
          'radial-gradient(circle, rgba(128, 203, 196, 0.35) 0%, rgba(168, 85, 247, 0.12) 45%, transparent 70%)',
        transform: 'translate3d(-400px, -400px, 0)',
      }}
    />
  );
}
