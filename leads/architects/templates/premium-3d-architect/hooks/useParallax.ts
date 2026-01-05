"use client";

import { useEffect, useRef, useState, useCallback } from 'react';

interface ParallaxState {
  scrollY: number;
  scrollProgress: number;
  isInView: boolean;
  elementTop: number;
  elementHeight: number;
}

interface UseParallaxOptions {
  speed?: number;
  direction?: 'up' | 'down';
  threshold?: number;
}

export function useParallax(options: UseParallaxOptions = {}) {
  const { speed = 0.5, direction = 'up', threshold = 0.1 } = options;
  const elementRef = useRef<HTMLElement>(null);
  const [state, setState] = useState<ParallaxState>({
    scrollY: 0,
    scrollProgress: 0,
    isInView: false,
    elementTop: 0,
    elementHeight: 0,
  });

  const updateParallax = useCallback(() => {
    if (!elementRef.current) return;

    const rect = elementRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const scrollY = window.scrollY;

    // Calculate if element is in view
    const isInView = rect.top < windowHeight && rect.bottom > 0;

    // Calculate scroll progress within element (0 to 1)
    const elementTop = rect.top + scrollY;
    const elementHeight = rect.height;
    const viewportMiddle = scrollY + windowHeight / 2;
    const elementMiddle = elementTop + elementHeight / 2;
    const scrollProgress = Math.max(0, Math.min(1,
      (viewportMiddle - elementTop) / (elementHeight + windowHeight)
    ));

    // Apply CSS custom property for parallax
    const parallaxOffset = (scrollProgress - 0.5) * speed * 100;
    const finalOffset = direction === 'up' ? -parallaxOffset : parallaxOffset;

    elementRef.current.style.setProperty('--parallax-y', `${finalOffset}px`);
    elementRef.current.style.setProperty('--scroll-progress', `${scrollProgress}`);

    setState({
      scrollY,
      scrollProgress,
      isInView,
      elementTop,
      elementHeight,
    });
  }, [speed, direction]);

  useEffect(() => {
    updateParallax();

    const handleScroll = () => {
      requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateParallax);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateParallax);
    };
  }, [updateParallax]);

  return { ref: elementRef, ...state };
}

// Hook for individual parallax elements
export function useParallaxElement(speed: number = 0.3) {
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const handleScroll = () => {
      const rect = element.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      if (rect.top < windowHeight && rect.bottom > 0) {
        const scrolled = (windowHeight - rect.top) / (windowHeight + rect.height);
        const translateY = (scrolled - 0.5) * speed * 100;
        element.style.transform = `translateY(${translateY}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return elementRef;
}

// Hook for mouse parallax effect
export function useMouseParallax(intensity: number = 0.02) {
  const containerRef = useRef<HTMLElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * intensity;
      const y = (e.clientY - rect.top - rect.height / 2) * intensity;

      setMousePosition({ x, y });
      container.style.setProperty('--mouse-parallax-x', `${x}px`);
      container.style.setProperty('--mouse-parallax-y', `${y}px`);
    };

    container.addEventListener('mousemove', handleMouseMove);

    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, [intensity]);

  return { ref: containerRef, mousePosition };
}
