"use client";

import { motion } from "framer-motion";
import { Building2, Lightbulb, Ruler, Leaf, Users, Award } from "lucide-react";
import { cn } from "@/lib/utils";

interface IconItem {
  id: number;
  icon: React.ReactNode;
  label: string;
  description: string;
}

const defaultIcons: IconItem[] = [
  {
    id: 1,
    icon: <Building2 className="w-8 h-8" />,
    label: "Architecture",
    description: "Innovative Design"
  },
  {
    id: 2,
    icon: <Lightbulb className="w-8 h-8" />,
    label: "Innovation",
    description: "Creative Solutions"
  },
  {
    id: 3,
    icon: <Ruler className="w-8 h-8" />,
    label: "Planning",
    description: "Precise Execution"
  },
  {
    id: 4,
    icon: <Leaf className="w-8 h-8" />,
    label: "Sustainability",
    description: "Green Design"
  },
  {
    id: 5,
    icon: <Users className="w-8 h-8" />,
    label: "Collaboration",
    description: "Team Work"
  },
  {
    id: 6,
    icon: <Award className="w-8 h-8" />,
    label: "Excellence",
    description: "Award Winning"
  },
];

export function IconCloud({
  items = defaultIcons,
  className,
}: {
  items?: IconItem[];
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-6 md:gap-8", className)}>
      {items.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.5,
            delay: index * 0.1,
            type: "spring",
            stiffness: 100,
          }}
          whileHover={{ scale: 1.1, rotate: 5 }}
          className="group relative"
        >
          <div className="flex flex-col items-center gap-2 p-6 rounded-2xl bg-white/5 backdrop-blur-sm border border-brick/20 hover:border-brick/40 transition-all duration-300">
            <div className="text-brick group-hover:text-terracotta transition-colors duration-300">
              {item.icon}
            </div>
            <div className="text-center">
              <div className="font-semibold text-dark dark:text-white text-sm">
                {item.label}
              </div>
              <div className="text-xs text-dark/60 dark:text-white/60">
                {item.description}
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
