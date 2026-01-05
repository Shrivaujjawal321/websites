"use client";

import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  Building2,
  Ruler,
  PenTool,
  Home,
  Lightbulb,
  Trees,
  Armchair,
  Building,
  School,
  Hospital,
  Hotel,
  Church,
  Store,
  Warehouse,
  Factory,
  GraduationCap,
  Briefcase,
  Shield
} from "lucide-react";

const iconsList = [
  Building2,
  Ruler,
  PenTool,
  Home,
  Lightbulb,
  Trees,
  Armchair,
  Building,
  School,
  Hospital,
  Hotel,
  Church,
  Store,
  Warehouse,
  Factory,
  GraduationCap,
  Briefcase,
  Shield
];

export function IconCloud({ className }: { className?: string }) {
  const [positions, setPositions] = useState<Array<{ x: number; y: number; scale: number; delay: number }>>([]);

  useEffect(() => {
    const newPositions = iconsList.map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: 0.5 + Math.random() * 0.5,
      delay: Math.random() * 2,
    }));
    setPositions(newPositions);
  }, []);

  return (
    <div className={`relative w-full h-[500px] overflow-hidden ${className}`}>
      <div className="absolute inset-0">
        {iconsList.map((Icon, index) => {
          const position = positions[index] || { x: 50, y: 50, scale: 1, delay: 0 };
          return (
            <motion.div
              key={index}
              className="absolute"
              initial={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                opacity: 0,
                scale: 0
              }}
              animate={{
                left: `${position.x}%`,
                top: `${position.y}%`,
                opacity: [0.2, 0.5, 0.2],
                scale: position.scale,
                y: [0, -20, 0],
              }}
              transition={{
                duration: 4 + Math.random() * 4,
                repeat: Infinity,
                delay: position.delay,
                ease: "easeInOut",
              }}
              style={{
                transform: `translate(-50%, -50%)`,
              }}
            >
              <Icon
                className="w-8 h-8 md:w-12 md:h-12 text-tangerine-400"
                strokeWidth={1.5}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Center gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-white/50 to-white pointer-events-none" />
    </div>
  );
}
