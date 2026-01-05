"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function AnimatedGrid({ className }: { className?: string }) {
  const squares = Array.from({ length: 100 }, (_, i) => i);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <div className="grid grid-cols-10 gap-0 w-full h-full">
        {squares.map((i) => (
          <motion.div
            key={i}
            className="border border-cadet-500/10"
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: Math.random() * 2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white pointer-events-none" />
    </div>
  );
}
