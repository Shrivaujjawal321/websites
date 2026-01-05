"use client";
import { motion } from "framer-motion";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Boxes } from "@/components/ui/background-boxes";

const projects = [
  { title: "Commercial Excellence", category: "Commercial", year: "2024" },
  { title: "Residential Harmony", category: "Residential", year: "2024" },
  { title: "Urban Innovation", category: "Mixed Use", year: "2023" },
  { title: "Healthcare Hub", category: "Healthcare", year: "2024" },
  { title: "Modern Office", category: "Commercial", year: "2023" },
  { title: "Luxury Villa", category: "Residential", year: "2023" },
];

export default function Portfolio() {
  return (
    <div className="pt-20">
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-smaragdine-50 via-white to-smaragdine-100">
        <Boxes className="opacity-20" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="font-heading text-5xl md:text-7xl font-bold text-gray-900 mb-6">Our Portfolio</motion.h1>
          <motion.p initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="font-body text-xl text-gray-600 max-w-2xl mx-auto">Explore our collection of award-winning architectural designs</motion.p>
        </div>
      </section>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div key={project.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} viewport={{ once: true }} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-4 aspect-[4/3] bg-gradient-to-br from-smaragdine-200 to-smaragdine-400">
                  <DottedSurface className="opacity-30" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white font-body text-sm">View Project Details</p>
                  </div>
                </div>
                <h3 className="font-heading text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <div className="flex items-center gap-3 font-body text-sm">
                  <span className="px-3 py-1 bg-smaragdine-100 text-smaragdine-700 rounded-full">{project.category}</span>
                  <span className="text-gray-600">{project.year}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}