"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface IconCloudProps {
  icons: {
    icon: React.ReactNode;
    label: string;
  }[];
  className?: string;
}

export const IconCloud = ({ icons, className }: IconCloudProps) => {
  const [positions, setPositions] = useState<{ x: number; y: number; z: number; scale: number }[]>([]);

  useEffect(() => {
    // Generate random 3D positions for icons
    const newPositions = icons.map(() => ({
      x: Math.random() * 200 - 100,
      y: Math.random() * 200 - 100,
      z: Math.random() * 200 - 100,
      scale: Math.random() * 0.5 + 0.75,
    }));
    setPositions(newPositions);
  }, [icons]);

  return (
    <div className={cn("relative w-full h-[600px] flex items-center justify-center", className)}>
      <div className="relative w-full h-full perspective-1000">
        {icons.map((item, index) => (
          <motion.div
            key={index}
            className="absolute left-1/2 top-1/2"
            initial={{
              x: positions[index]?.x || 0,
              y: positions[index]?.y || 0,
              scale: positions[index]?.scale || 1,
              opacity: 0,
            }}
            animate={{
              x: positions[index]?.x || 0,
              y: positions[index]?.y || 0,
              scale: positions[index]?.scale || 1,
              opacity: 1,
              rotateY: [0, 360],
            }}
            transition={{
              duration: 20 + index * 2,
              repeat: Infinity,
              ease: "linear",
              opacity: { duration: 0.5 },
            }}
            whileHover={{
              scale: (positions[index]?.scale || 1) * 1.3,
              transition: { duration: 0.2 },
            }}
          >
            <div className="flex flex-col items-center gap-2 cursor-pointer">
              <div className="text-gold text-4xl md:text-5xl">
                {item.icon}
              </div>
              <span className="text-xs text-dark/70 font-sans whitespace-nowrap">
                {item.label}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
