import type { Variants } from 'framer-motion';

export const LUXURY_EASE = [0.22, 1, 0.36, 1] as const;

export const fadeUpVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: LUXURY_EASE },
  },
};

export const staggerContainerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.04,
    },
  },
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: LUXURY_EASE },
  },
};

export const maskedLineVariants: Variants = {
  hidden: { y: '105%', opacity: 0 },
  visible: (custom = 0) => ({
    y: '0%',
    opacity: 1,
    transition: {
      duration: 0.72,
      delay: 0.08 * custom,
      ease: LUXURY_EASE,
    },
  }),
};

export const modalVariants: Variants = {
  hidden: { opacity: 0, scale: 0.96, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.28, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    y: 12,
    transition: { duration: 0.2, ease: 'easeIn' },
  },
};

export const bottomSheetVariants: Variants = {
  hidden: { opacity: 0, y: '100%' },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.32, ease: LUXURY_EASE },
  },
  exit: {
    opacity: 0,
    y: '100%',
    transition: { duration: 0.22, ease: 'easeIn' },
  },
};

export const overlayVariants: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.22 } },
  exit: { opacity: 0, transition: { duration: 0.18 } },
};

export const drawerVariants: Variants = {
  hidden: { x: '100%', opacity: 0.4 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.34, ease: LUXURY_EASE },
  },
  exit: {
    x: '100%',
    opacity: 0.4,
    transition: { duration: 0.24, ease: 'easeIn' },
  },
};
