'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  gradient?: boolean;
}

export default function Card({
  children,
  className = '',
  hover = true,
  gradient = false,
}: CardProps) {
  const baseStyles = 'rounded-2xl overflow-hidden transition-all duration-500';
  const gradientStyles = gradient
    ? 'bg-gradient-to-br from-dark-800 to-dark-900 border border-primary/20'
    : 'bg-dark-800 border border-dark-700';

  const hoverStyles = hover ? 'hover:shadow-2xl hover:shadow-primary/20 hover:border-primary/40' : '';

  return (
    <motion.div
      className={`${baseStyles} ${gradientStyles} ${hoverStyles} ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={hover ? { y: -8, scale: 1.02 } : {}}
    >
      {children}
    </motion.div>
  );
}
