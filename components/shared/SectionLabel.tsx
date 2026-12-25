'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { fadeUpVariants } from '@/lib/animationVariants';

interface SectionLabelProps {
  index: string;
  label: string;
  className?: string;
  accentColor?: string;
  darkSurface?: boolean;
}

export default function SectionLabel({
  index,
  label,
  className = '',
  accentColor = 'var(--accent-brass)',
  darkSurface = false,
}: SectionLabelProps) {
  const shouldReduce = useReducedMotion();

  return (
    <motion.div
      className={`flex min-w-0 flex-wrap items-center gap-2.5 sm:gap-3 ${className}`}
      variants={shouldReduce ? undefined : fadeUpVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-40px' }}
    >
      <span
        className="font-mono shrink-0 text-xs font-medium tracking-widest tabular-nums"
        style={{ color: accentColor }}
      >
        {index}
      </span>
      <span
        className="h-px w-7 shrink-0 sm:w-9"
        style={{ backgroundColor: accentColor, opacity: 0.65 }}
        aria-hidden="true"
      />
      <span
        className="text-xs font-semibold uppercase tracking-[0.18em]"
        style={{
          color: darkSurface ? 'rgba(250, 247, 241, 0.8)' : 'var(--ink-muted)',
        }}
      >
        {label}
      </span>
    </motion.div>
  );
}
