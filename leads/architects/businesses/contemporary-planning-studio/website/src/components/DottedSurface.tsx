'use client';

import React from 'react';
import styles from './DottedSurface.module.css';

interface DottedSurfaceProps {
  density?: 'low' | 'medium' | 'high';
  color?: string;
}

export default function DottedSurface({ density = 'medium', color = '#E8E3C7' }: DottedSurfaceProps) {
  const getDotSize = () => {
    switch (density) {
      case 'low':
        return { size: '40px', dotSize: '1.5px' };
      case 'high':
        return { size: '16px', dotSize: '1px' };
      default:
        return { size: '24px', dotSize: '1px' };
    }
  };

  const { size, dotSize } = getDotSize();

  return (
    <div
      className={styles.dottedSurface}
      style={{
        backgroundImage: `radial-gradient(circle, ${color} ${dotSize}, transparent ${dotSize})`,
        backgroundSize: `${size} ${size}`,
      }}
    />
  );
}
