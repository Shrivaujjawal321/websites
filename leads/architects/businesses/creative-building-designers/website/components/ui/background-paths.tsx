"use client";

import React, { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface BackgroundPathsProps {
  className?: string;
  pathColor?: string;
  pathCount?: number;
  duration?: number;
}

export const BackgroundPaths: React.FC<BackgroundPathsProps> = ({
  className,
  pathColor = "#0077cc",
  pathCount = 5,
  duration = 20,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    class Path {
      points: { x: number; y: number }[];
      speed: number;
      offset: number;

      constructor() {
        this.points = [];
        this.speed = 0.5 + Math.random() * 0.5;
        this.offset = Math.random() * Math.PI * 2;
        this.generatePoints();
      }

      generatePoints() {
        const segments = 50;
        for (let i = 0; i <= segments; i++) {
          const x = (w / segments) * i;
          const y =
            h / 2 +
            Math.sin((i / segments) * Math.PI * 4 + this.offset) *
              (h / 4) *
              Math.random();
          this.points.push({ x, y });
        }
      }

      update() {
        this.offset += this.speed * 0.01;
        this.points = [];
        this.generatePoints();
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.moveTo(this.points[0].x, this.points[0].y);

        for (let i = 1; i < this.points.length - 2; i++) {
          const xc = (this.points[i].x + this.points[i + 1].x) / 2;
          const yc = (this.points[i].y + this.points[i + 1].y) / 2;
          ctx.quadraticCurveTo(this.points[i].x, this.points[i].y, xc, yc);
        }

        ctx.strokeStyle = pathColor;
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.1;
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
    }

    const paths: Path[] = [];

    function setup() {
      for (let i = 0; i < pathCount; i++) {
        paths.push(new Path());
      }
    }

    function animate() {
      if (!ctx) return;
      ctx.clearRect(0, 0, w, h);

      paths.forEach((path) => {
        path.update();
        path.draw();
      });

      requestAnimationFrame(animate);
    }

    setup();
    animate();

    const handleResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [pathColor, pathCount, duration]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("absolute inset-0 z-0", className)}
    />
  );
};
