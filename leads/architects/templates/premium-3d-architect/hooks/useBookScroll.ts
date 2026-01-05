"use client";

import { useState, useEffect, useCallback } from 'react';

interface BookScrollState {
  currentPage: number;
  flipProgress: number; // 0-1 for current page flip
  totalPages: number;
  isFlipping: boolean;
  direction: 'forward' | 'backward' | null;
}

interface UseBookScrollOptions {
  totalPages: number;
  snapThreshold?: number; // 0-1, when to snap to next/prev page
  onPageChange?: (page: number) => void;
}

// Easing function for smoother flip progress
function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function useBookScroll({
  totalPages,
  snapThreshold = 0.35,
  onPageChange
}: UseBookScrollOptions) {
  const [state, setState] = useState<BookScrollState>({
    currentPage: 0,
    flipProgress: 0,
    totalPages,
    isFlipping: false,
    direction: null,
  });

  const [isSnapping, setIsSnapping] = useState(false);

  // Scroll multiplier - higher = slower page flip (more scroll needed per page)
  const scrollMultiplier = 1.5;

  // Calculate page and progress from scroll position
  const calculatePageState = useCallback((scrollY: number) => {
    const viewportHeight = window.innerHeight * scrollMultiplier;
    const totalScrollHeight = (totalPages - 1) * viewportHeight;

    // Clamp scroll position
    const clampedScroll = Math.max(0, Math.min(scrollY, totalScrollHeight));

    // Calculate current page (0-indexed)
    const exactPage = clampedScroll / viewportHeight;
    const currentPage = Math.floor(exactPage);

    // Calculate flip progress for current page (0-1) with easing
    const rawProgress = exactPage - currentPage;
    const flipProgress = easeInOutCubic(rawProgress);

    return {
      currentPage: Math.min(currentPage, totalPages - 1),
      flipProgress: currentPage >= totalPages - 1 ? 0 : flipProgress,
    };
  }, [totalPages, scrollMultiplier]);

  // Smooth scroll to a specific page
  const scrollToPage = useCallback((pageIndex: number) => {
    const viewportHeight = window.innerHeight * scrollMultiplier;
    const targetScroll = pageIndex * viewportHeight;

    window.scrollTo({
      top: targetScroll,
      behavior: 'smooth'
    });
  }, [scrollMultiplier]);

  // Navigate to next page
  const nextPage = useCallback(() => {
    if (state.currentPage < totalPages - 1) {
      scrollToPage(state.currentPage + 1);
    }
  }, [state.currentPage, totalPages, scrollToPage]);

  // Navigate to previous page
  const prevPage = useCallback(() => {
    if (state.currentPage > 0) {
      scrollToPage(state.currentPage - 1);
    }
  }, [state.currentPage, scrollToPage]);

  // Handle scroll events
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;
    let lastPage = 0;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          const { currentPage, flipProgress } = calculatePageState(scrollY);

          // Determine scroll direction
          const direction = scrollY > lastScrollY ? 'forward' : scrollY < lastScrollY ? 'backward' : null;

          // Detect page change
          if (currentPage !== lastPage) {
            onPageChange?.(currentPage);
            lastPage = currentPage;
          }

          setState(prev => ({
            ...prev,
            currentPage,
            flipProgress,
            isFlipping: flipProgress > 0 && flipProgress < 1,
            direction,
          }));

          lastScrollY = scrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    // Handle snap behavior on scroll end
    let scrollTimeout: NodeJS.Timeout;
    const handleScrollEnd = () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        if (isSnapping) return;

        const { flipProgress, currentPage } = calculatePageState(window.scrollY);

        if (flipProgress > 0 && flipProgress < 1) {
          setIsSnapping(true);

          // Snap to nearest page
          if (flipProgress > snapThreshold) {
            scrollToPage(currentPage + 1);
          } else {
            scrollToPage(currentPage);
          }

          setTimeout(() => setIsSnapping(false), 800);
        }
      }, 200);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('scroll', handleScrollEnd, { passive: true });

    // Initial calculation
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', handleScrollEnd);
      clearTimeout(scrollTimeout);
    };
  }, [calculatePageState, snapThreshold, scrollToPage, onPageChange, isSnapping]);

  // Set document height for scrolling
  useEffect(() => {
    const setDocumentHeight = () => {
      const viewportHeight = window.innerHeight * scrollMultiplier;
      document.body.style.height = `${totalPages * viewportHeight}px`;
    };

    setDocumentHeight();
    window.addEventListener('resize', setDocumentHeight);

    return () => {
      window.removeEventListener('resize', setDocumentHeight);
      document.body.style.height = '';
    };
  }, [totalPages, scrollMultiplier]);

  return {
    ...state,
    scrollToPage,
    nextPage,
    prevPage,
  };
}
