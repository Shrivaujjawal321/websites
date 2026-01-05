"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { DottedSurface } from "@/components/ui/dotted-surface";

const projects = [
  {
    title: "Modern Family Residence",
    category: "Residential",
    location: "Malviya Nagar",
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
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-slate-950 overflow-hidden">
        <DottedSurface className="absolute inset-0" dotColor="rgba(94, 234, 212, 0.08)" />

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold font-josefin mb-6 text-transparent bg-clip-text bg-gradient-to-r from-mint-400 via-mint-300 to-mint-500">
              Our Portfolio
            </h1>
            <p className="text-xl text-slate-300 font-openSans max-w-3xl mx-auto">
              Explore our collection of 113+ projects spanning residential, commercial, and institutional architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-slate-900">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-slate-800 rounded-2xl overflow-hidden border border-slate-700 hover:border-mint-500/50 transition-all duration-300"
              >
                <div className="relative h-80 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-8">
                  <h3 className="text-2xl md:text-3xl font-bold font-josefin text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-mint-400 font-openSans">
                    {project.category} • {project.location}
                  </p>
                </div>

                <div className="absolute top-4 right-4 bg-slate-950/80 backdrop-blur-sm px-4 py-2 rounded-full">
                  <span className="text-sm font-semibold font-openSans text-mint-400">
                    {project.category}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-slate-950 relative">
        <DottedSurface className="absolute inset-0 opacity-20" />
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-josefin mb-4 text-mint-400">
              Our Design Process
            </h2>
            <p className="text-slate-400 font-openSans max-w-2xl mx-auto">
              A systematic approach to bringing your vision to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "Understanding your vision and requirements" },
              { step: "02", title: "Design", desc: "Creating innovative architectural solutions" },
              { step: "03", title: "Development", desc: "Refining details and documentation" },
              { step: "04", title: "Execution", desc: "Bringing the design to reality" },
            ].map((phase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-bold font-josefin text-mint-500/20 mb-4">
                  {phase.step}
                </div>
                <h3 className="text-xl font-bold font-josefin text-white mb-2">
                  {phase.title}
                </h3>
                <p className="text-slate-400 font-openSans text-sm">
                  {phase.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
