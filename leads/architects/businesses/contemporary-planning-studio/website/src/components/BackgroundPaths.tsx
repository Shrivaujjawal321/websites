'use client';

import React from 'react';
import styles from './BackgroundPaths.module.css';

export default function BackgroundPaths() {
  return (
    <div className={styles.bgPaths}>
      <svg className={styles.svg} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 600" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{ stopColor: '#E07A5F', stopOpacity: 0.1 }} />
            <stop offset="100%" style={{ stopColor: '#F4F1DE', stopOpacity: 0.05 }} />
          </linearGradient>
        </defs>

        {/* Curved path 1 */}
        <path
          d="M0,100 Q300,200 600,150 T1200,200 L1200,0 L0,0 Z"
          fill="url(#grad1)"
          opacity="0.6"
        />

        {/* Curved path 2 */}
        <path
          d="M0,250 Q400,150 800,250 T1200,200 L1200,0 L0,0 Z"
          fill="url(#grad1)"
          opacity="0.4"
        />

        {/* Curved path 3 */}
        <path
          d="M0,400 Q200,300 600,350 T1200,300 L1200,0 L0,0 Z"
          fill="url(#grad1)"
          opacity="0.2"
        />
      </svg>
    </div>
  );
}
