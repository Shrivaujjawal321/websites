"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import React from "react";

interface IconCloudProps {
  icons: {
    icon: React.ReactNode;
    name: string;
  }[];
  className?: string;
}

export const IconCloud = ({ icons, className }: IconCloudProps) => {
  return (
    <div className={cn("relative w-full h-full flex items-center justify-center", className)}>
      <div className="relative w-full h-full">
        {icons.map((item, index) => {
          const angle = (index / icons.length) * 2 * Math.PI;
          const radius = 45;
          const x = 50 + radius * Math.cos(angle);
          const y = 50 + radius * Math.sin(angle);

          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: `${x}%`,
                y: `${y}%`,
              }}
              transition={{
                delay: index * 0.1,
                duration: 0.5,
                type: "spring",
                stiffness: 100,
              }}
              whileHover={{ scale: 1.2 }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{
                left: 0,
                top: 0,
              }}
            >
              <div className="flex flex-col items-center gap-2">
                <div className="text-primary hover:text-primary-light transition-colors duration-200">
                  {item.icon}
                </div>
                <span className="text-xs font-manrope text-dark/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  {item.name}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
