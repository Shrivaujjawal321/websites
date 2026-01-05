"use client";
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Building2,
  Ruler,
  PenTool,
  Home,
  Lightbulb,
  Palette,
  Compass,
  Layers,
  Square,
  Triangle,
  Circle,
  Grid,
} from "lucide-react";

interface IconCloudProps {
  className?: string;
}

export const IconCloud: React.FC<IconCloudProps> = ({ className }) => {
  const icons = [
    Building2,
    Ruler,
    PenTool,
    Home,
    Lightbulb,
    Palette,
    Compass,
    Layers,
    Square,
    Triangle,
    Circle,
    Grid,
  ];

  const [positions] = useState(() =>
    icons.map(() => ({
      x: Math.random() * 100,
      y: Math.random() * 100,
      scale: 0.8 + Math.random() * 0.4,
      rotation: Math.random() * 360,
      duration: 20 + Math.random() * 10,
    }))
  );

  return (
    <div className={cn("relative w-full h-[400px] overflow-hidden", className)}>
      {icons.map((Icon, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: `${positions[index].x}%`,
            top: `${positions[index].y}%`,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: positions[index].scale,
            rotate: [0, 360],
            x: [0, Math.random() * 50 - 25, 0],
            y: [0, Math.random() * 50 - 25, 0],
          }}
          transition={{
            duration: positions[index].duration,
            repeat: Infinity,
            ease: "linear",
            opacity: {
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            },
          }}
        >
          <Icon
            className="text-accent-bronze/40"
            size={32 + Math.random() * 16}
          />
        </motion.div>
      ))}
    </div>
  );
};
