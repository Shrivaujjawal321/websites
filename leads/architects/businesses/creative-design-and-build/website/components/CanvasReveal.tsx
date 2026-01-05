'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface CanvasRevealProps {
  children: React.ReactNode;
  className?: string;
  revealFrom?: 'left' | 'right' | 'top' | 'bottom';
  delay?: number;
}

export default function CanvasReveal({
  children,
  className = '',
  revealFrom = 'left',
  delay = 0
}: CanvasRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const clipPathVariants = {
    left: {
      hidden: { clipPath: 'polygon(0 0, 0 0, 0 100%, 0 100%)' },
      visible: { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }
    },
    right: {
      hidden: { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 100% 100%)' },
      visible: { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }
    },
    top: {
      hidden: { clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
      visible: { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }
    },
    bottom: {
      hidden: { clipPath: 'polygon(0 100%, 100% 100%, 100% 100%, 0 100%)' },
      visible: { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }
    }
  };

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={clipPathVariants[revealFrom]}
      transition={{
        duration: 1.2,
        delay: delay,
        ease: [0.22, 1, 0.36, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
