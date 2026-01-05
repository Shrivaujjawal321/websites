"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { MapPin } from "lucide-react";

const projects = [
  {
    title: "Modern Family Residence",
    category: "Residential",
    location: "Rohini",
    image: "/images/project-1.png",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    image: "/images/project-2.png",
  },
  {
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    image: "/images/project-3.png",
  },
  {
    title: "Luxury Apartment",
    category: "Residential",
    location: "Noida",
    image: "/images/project-4.png",
  },
  {
    title: "Heritage Restoration",
    category: "Heritage Conservation",
    location: "Old Delhi",
    image: "/images/project-1.png",
  },
  {
    title: "Contemporary Villa",
    category: "Residential",
    location: "Gurgaon",
    image: "/images/project-2.png",
  },
];

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 overflow-hidden bg-background">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.1}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12"
          )}
        />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground">
              Explore our collection of 88+ projects spanning residential, commercial, and institutional architecture.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-muted grain-texture">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={`${project.title}-${index}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <div className="inline-block px-3 py-1 bg-primary/90 rounded-full text-xs font-medium mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-xl font-display font-semibold mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm opacity-90">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-primary opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
              Building Excellence Since 2007
            </h2>
            <p className="text-lg opacity-90">
              With 88+ successfully completed projects and a commitment to sustainable design, we continue to transform spaces and exceed client expectations.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
