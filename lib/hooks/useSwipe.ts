'use client';

import { useRef, useCallback, type TouchEvent } from 'react';

interface UseSwipeOptions {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  threshold?: number;
}

/** Lightweight horizontal swipe detector that yields to vertical page scrolling. */
export function useSwipe({
  onSwipeLeft,
  onSwipeRight,
  threshold = 44,
}: UseSwipeOptions) {
  const startXRef = useRef<number | null>(null);
  const startYRef = useRef<number | null>(null);

  const onTouchStart = useCallback((e: TouchEvent) => {
    if (e.touches.length !== 1) return;
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
  }, []);

  const onTouchEnd = useCallback(
    (e: TouchEvent) => {
      if (startXRef.current === null || startYRef.current === null) return;
      if (e.changedTouches.length === 0) return;

      const deltaX = e.changedTouches[0].clientX - startXRef.current;
      const deltaY = e.changedTouches[0].clientY - startYRef.current;

      startXRef.current = null;
      startYRef.current = null;

      if (Math.abs(deltaX) < threshold || Math.abs(deltaX) <= Math.abs(deltaY)) {
        return;
      }

      if (deltaX < 0) onSwipeLeft?.();
      else onSwipeRight?.();
    },
    [onSwipeLeft, onSwipeRight, threshold],
  );

  return { onTouchStart, onTouchEnd };
}
