"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Vortex } from "@/components/ui/vortex";
import { MapPin } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "Nehru Place",
      image: "/images/project-1.png",
      description: "A contemporary family home that seamlessly blends comfort with elegant design.",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      image: "/images/project-2.png",
      description: "State-of-the-art commercial space designed for productivity and innovation.",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      image: "/images/project-3.png",
      description: "Modern office space with sustainable design elements.",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      image: "/images/project-4.png",
      description: "High-end residential project showcasing premium finishes and design.",
    },
  ];

  return (
    <div className="w-full">
      {/* Hero Section with Vortex */}
      <section className="relative h-[70vh] w-full overflow-hidden">
        <Vortex
          backgroundColor="#0a0a0a"
          rangeY={800}
          particleCount={500}
          baseHue={150}
          className="flex items-center flex-col justify-center px-4 md:px-10 py-4 w-full h-full"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl"
          >
            <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
              Our <span className="text-emerald-400">Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-neutral-300">
              Explore our collection of 36+ projects spanning residential, commercial, and institutional architecture
            </p>
          </motion.div>
        </Vortex>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-96 mb-6 rounded-2xl overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  <div className="absolute top-4 right-4">
                    <span className="px-4 py-2 bg-emerald-500/90 backdrop-blur-sm text-white text-sm font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-2 text-neutral-400">
                    <MapPin className="w-4 h-4" />
                    <span>{project.location}</span>
                  </div>

                  <p className="text-neutral-300 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-neutral-900 to-emerald-950/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-6">
              Projects That Define Excellence
            </h2>
            <p className="text-xl text-neutral-300 max-w-3xl mx-auto mb-12">
              With over 36 successfully completed projects across residential, commercial, and institutional sectors, we continue to push the boundaries of architectural innovation while maintaining our commitment to sustainable design.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
              <div className="p-6 bg-neutral-900 rounded-xl border border-neutral-800">
                <div className="text-4xl font-bold text-emerald-400 mb-2">36+</div>
                <div className="text-neutral-400">Completed Projects</div>
              </div>
              <div className="p-6 bg-neutral-900 rounded-xl border border-neutral-800">
                <div className="text-4xl font-bold text-emerald-400 mb-2">15</div>
                <div className="text-neutral-400">Years of Excellence</div>
              </div>
              <div className="p-6 bg-neutral-900 rounded-xl border border-neutral-800">
                <div className="text-4xl font-bold text-emerald-400 mb-2">100%</div>
                <div className="text-neutral-400">Client Satisfaction</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
