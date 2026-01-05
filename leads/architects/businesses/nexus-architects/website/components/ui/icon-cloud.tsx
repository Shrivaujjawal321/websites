"use client";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type IconCloudProps = {
  iconSlugs: string[];
  className?: string;
};

type Point3D = {
  x: number;
  y: number;
  z: number;
};

export default function IconCloud({ iconSlugs, className }: IconCloudProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const radius = 250;

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => ({
        x: prev.x + 0.005,
        y: prev.y + 0.008,
      }));
    }, 50);

    return () => clearInterval(interval);
  }, []);

  const points: (Point3D & { icon: string })[] = useMemo(() => {
    const pts: (Point3D & { icon: string })[] = [];
    const numPoints = iconSlugs.length;

    for (let i = 0; i < numPoints; i++) {
      const phi = Math.acos(-1 + (2 * i) / numPoints);
      const theta = Math.sqrt(numPoints * Math.PI) * phi;

      pts.push({
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        icon: iconSlugs[i],
      });
    }

    return pts;
  }, [iconSlugs]);

  const rotatePoint = (point: Point3D, rotation: { x: number; y: number }) => {
    let { x, y, z } = point;

    const cosX = Math.cos(rotation.x);
    const sinX = Math.sin(rotation.x);
    const cosY = Math.cos(rotation.y);
    const sinY = Math.sin(rotation.y);

    const y1 = y * cosX - z * sinX;
    const z1 = y * sinX + z * cosX;
    y = y1;
    z = z1;

    const x1 = x * cosY + z * sinY;
    const z2 = -x * sinY + z * cosY;
    x = x1;
    z = z2;

    return { x, y, z };
  };

  return (
    <div className={cn("relative w-full h-full flex items-center justify-center", className)}>
      <div className="relative w-[500px] h-[500px]">
        {points.map((point, i) => {
          const rotated = rotatePoint(point, rotation);
          const scale = (rotated.z + radius) / (2 * radius);
          const x = rotated.x;
          const y = rotated.y;

          return (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: "50%",
                top: "50%",
                transform: `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`,
                opacity: 0.4 + scale * 0.6,
                zIndex: Math.round(scale * 100),
              }}
            >
              <div
                className="w-12 h-12 flex items-center justify-center rounded-lg bg-malachite-400/10 backdrop-blur-sm border border-malachite-400/20 text-malachite-600 font-semibold text-sm"
                style={{
                  fontSize: `${12 + scale * 4}px`,
                }}
              >
                {point.icon}
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
