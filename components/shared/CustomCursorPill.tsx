'use client';

import { useState, type ReactNode } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { useMediaQuery } from '@/lib/hooks/useMediaQuery';

interface CustomCursorZoneProps {
  label: string;
  children: ReactNode;
  className?: string;
}

/**
 * Desktop pointer-only interactive cursor pill (DRAG / VIEW) that glides smoothly
 * over carousels and editorial bays, disabled automatically on touch & reduced-motion devices.
 */
export default function CustomCursorZone({
  label,
  children,
  className = '',
}: CustomCursorZoneProps) {
  const canHover = useMediaQuery('(hover: hover) and (pointer: fine)');
  const shouldReduce = useReducedMotion();
  const [active, setActive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { stiffness: 420, damping: 32, mass: 0.4 });
  const smoothY = useSpring(cursorY, { stiffness: 420, damping: 32, mass: 0.4 });

  const isVisible = active && canHover && !shouldReduce;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!canHover || shouldReduce) return;
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  return (
    <div
      className={`relative ${className}`.trim()}
      onMouseEnter={() => canHover && !shouldReduce && setActive(true)}
      onMouseLeave={() => setActive(false)}
      onMouseMove={handleMouseMove}
    >
      {children}

      {isVisible && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[1200] -translate-x-1/2 -translate-y-1/2 rounded-full px-3.5 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] shadow-lg"
          style={{
            x: smoothX,
            y: smoothY,
            backgroundColor: 'var(--brand-prussian)',
            color: 'var(--surface-alabaster)',
            border: '1px solid var(--accent-brass-bright)',
          }}
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.7, opacity: 0 }}
        >
          {label}
        </motion.div>
      )}
    </div>
  );
}
