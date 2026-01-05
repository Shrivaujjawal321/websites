"use client";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export const AnimatedGridPattern = ({ className }: { className?: string }) => {
  const rows = new Array(40).fill(1);
  const cols = new Array(40).fill(1);
  const colors = ["#79443B", "#C9685C", "#D4A59A", "#F5EBE9"];
  const getRandomColor = () => colors[Math.floor(Math.random() * colors.length)];
  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <div className="grid" style={{ gridTemplateColumns: , gridTemplateRows: , width: "100%", height: "100%" }}>
        {rows.map((_, i) => cols.map((_, j) => (
          <motion.div key={} className="border border-bole-200/20" initial={{ opacity: 0.3 }} whileHover={{ backgroundColor: getRandomColor(), opacity: 0.8, transition: { duration: 0 } }} animate={{ opacity: [0.3, 0.5, 0.3], transition: { duration: 3 + Math.random() * 2, repeat: Infinity, repeatType: "reverse" } }} />
        )))}
      </div>
    </div>
  );
};