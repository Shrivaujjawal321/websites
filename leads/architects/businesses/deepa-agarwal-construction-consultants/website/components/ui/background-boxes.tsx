"use client";
import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export const BackgroundBoxes = ({
  children,
  className,
  ...props
}: {
  children?: React.ReactNode;
  className?: string;
}) => {
  const rows = new Array(150).fill(1);
  const cols = new Array(100).fill(1);
  let colors = [
    "--aubergine-300",
    "--aubergine-400",
    "--aubergine-500",
    "--aubergine-600",
    "--plum",
  ];
  const getRandomColor = () => {
    return colors[Math.floor(Math.random() * colors.length)];
  };

  return (
    <div
      className={cn(
        "h-full w-full absolute left-0 top-0 overflow-hidden bg-aubergine-950",
        className
      )}
      {...props}
    >
      <div className="absolute inset-0 w-full h-full bg-aubergine-950 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
      <div className="h-full w-full relative">
        {rows.map((_, i) => (
          <div key={`row` + i} className="w-full h-2 border-l border-aubergine-800 relative">
            {cols.map((_, j) => (
              <motion.div
                whileHover={{
                  backgroundColor: `var(${getRandomColor()})`,
                  transition: { duration: 0 },
                }}
                animate={{
                  transition: { duration: 2 },
                }}
                key={`col` + j}
                className="w-2 h-2 border-r border-t border-aubergine-800 relative"
              >
                {j % 2 === 0 && i % 2 === 0 ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                    className="absolute h-6 w-10 -top-[14px] -left-[22px] text-aubergine-700 stroke-[1px] pointer-events-none"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 6v12m6-6H6"
                    />
                  </svg>
                ) : null}
              </motion.div>
            ))}
          </div>
        ))}
      </div>
      {children}
    </div>
  );
};
