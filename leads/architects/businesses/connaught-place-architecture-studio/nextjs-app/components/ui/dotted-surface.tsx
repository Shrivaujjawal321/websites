"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface DottedSurfaceProps {
  children?: React.ReactNode;
  className?: string;
  dotColor?: string;
  dotSize?: number;
  dotSpacing?: number;
}

export const DottedSurface = ({
  children,
  className,
  dotColor = "rgba(94, 234, 212, 0.15)",
  dotSize = 1,
  dotSpacing = 30,
}: DottedSurfaceProps) => {
  const patternId = React.useId();

  return (
    <div className={cn("relative w-full h-full", className)}>
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={patternId}
            x="0"
            y="0"
            width={dotSpacing}
            height={dotSpacing}
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx={dotSpacing / 2}
              cy={dotSpacing / 2}
              r={dotSize}
              fill={dotColor}
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>
      {children}
    </div>
  );
};
