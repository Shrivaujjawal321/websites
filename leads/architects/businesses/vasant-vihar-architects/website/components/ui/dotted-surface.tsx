"use client";

import { cn } from "@/lib/utils";

interface DottedSurfaceProps {
  className?: string;
  dotColor?: string;
  dotSize?: number;
  spacing?: number;
}

export const DottedSurface = ({ 
  className,
  dotColor = "rgba(80, 200, 120, 0.3)",
  dotSize = 1,
  spacing = 20
}: DottedSurfaceProps) => {
  return (
    <div 
      className={cn("absolute inset-0 pointer-events-none", className)}
      style={{
        backgroundImage: `radial-gradient(circle, ${dotColor} ${dotSize}px, transparent ${dotSize}px)`,
        backgroundSize: `${spacing}px ${spacing}px`,
      }}
    />
  );
};
