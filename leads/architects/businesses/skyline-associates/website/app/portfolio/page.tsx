"use client";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import { CanvasRevealEffect } from "@/components/ui/canvas-reveal-effect";
import { AnimatedGridPattern } from "@/components/ui/animated-grid";
import { Building2, Home, Trees, MapPin } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Modern Healthcare Complex",
    category: "Healthcare",
    location: "Pitampura, Delhi",
    area: "15,000 sq.ft",
    year: "2023",
    description: "A state-of-the-art healthcare facility designed with patient comfort and operational efficiency in mind.",
    icon: Building2,
    color: [[90, 79, 207], [129, 121, 224]],
  },
  {
    id: 2,
    title: "Luxury Residential Villa",
    category: "Residential",
    location: "Delhi NCR",
    area: "8,500 sq.ft",
    year: "2023",
    description: "Contemporary residential design blending modern aesthetics with functional living spaces.",
    icon: Home,
    color: [[129, 121, 224], [61, 53, 145]],
  },
  {
    id: 3,
    title: "Corporate Office Interior",
    category: "Commercial",
    location: "Connaught Place, Delhi",
    area: "12,000 sq.ft",
    year: "2022",
    description: "Innovative workspace design promoting collaboration and productivity in a modern corporate environment.",
    icon: Building2,
    color: [[61, 53, 145], [90, 79, 207]],
  },
  {
    id: 4,
    title: "Urban Landscape Park",
    category: "Landscape",
    location: "Rohini, Delhi",
    area: "25,000 sq.ft",
    year: "2022",
    description: "Sustainable landscape design creating green spaces that enhance urban living quality.",
    icon: Trees,
    color: [[90, 79, 207], [129, 121, 224]],
  },
  {
    id: 5,
    title: "Medical Clinic Design",
    category: "Healthcare",
    location: "Pitampura, Delhi",
    area: "6,000 sq.ft",
    year: "2021",
    description: "Patient-centric clinic design optimizing workflow and creating a welcoming healthcare environment.",
    icon: Building2,
    color: [[129, 121, 224], [61, 53, 145]],
  },
  {
    id: 6,
    title: "Boutique Hotel Interior",
    category: "Commercial",
    location: "Karol Bagh, Delhi",
    area: "18,000 sq.ft",
    year: "2021",
    description: "Sophisticated interior design creating memorable guest experiences in a boutique hospitality setting.",
    icon: Building2,
    color: [[61, 53, 145], [90, 79, 207]],
  },
];

const categories = ["All", "Healthcare", "Residential", "Commercial", "Landscape"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const filteredProjects = activeCategory === "All"
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-iris-primary to-iris-dark text-white overflow-hidden">
        <AnimatedGridPattern className="absolute inset-0 opacity-20" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-fahkwang text-5xl md:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="font-nunito text-xl md:text-2xl max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white sticky top-20 z-40 border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-lg font-nunito font-semibold transition-all ${
                  activeCategory === category
                    ? "bg-iris-primary text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid with Canvas Reveal */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onMouseEnter={() => setHoveredCard(project.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  className="group relative border border-gray-300 flex items-center justify-center max-w-sm w-full mx-auto p-4 h-[30rem] rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all"
                >
                  {/* Corner decorations */}
                  <div className="absolute h-6 w-6 -top-3 -left-3 border-t-2 border-l-2 border-iris-primary rounded-tl-lg"></div>
                  <div className="absolute h-6 w-6 -bottom-3 -left-3 border-b-2 border-l-2 border-iris-primary rounded-bl-lg"></div>
                  <div className="absolute h-6 w-6 -top-3 -right-3 border-t-2 border-r-2 border-iris-primary rounded-tr-lg"></div>
                  <div className="absolute h-6 w-6 -bottom-3 -right-3 border-b-2 border-r-2 border-iris-primary rounded-br-lg"></div>

                  <AnimatePresence>
                    {hoveredCard === project.id && (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="h-full w-full absolute inset-0"
                      >
                        <CanvasRevealEffect
                          animationSpeed={3}
                          containerClassName="bg-iris-primary"
                          colors={project.color}
                          dotSize={2}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="relative z-20 text-center group-hover:text-white transition-colors duration-300">
                    <div className="mb-4 flex justify-center group-hover:-translate-y-4 transition-transform duration-300">
                      <project.icon className="h-16 w-16 text-iris-primary group-hover:text-white transition-colors" />
                    </div>
                    <div className="opacity-100 group-hover:opacity-0 transition-opacity duration-300">
                      <h3 className="font-fahkwang text-2xl font-bold text-gray-900 mb-2">
                        {project.title}
                      </h3>
                      <p className="font-nunito text-sm text-iris-primary font-semibold mb-2">
                        {project.category}
                      </p>
                      <div className="flex items-center justify-center text-gray-600 text-sm mb-1">
                        <MapPin className="h-4 w-4 mr-1" />
                        {project.location}
                      </div>
                      <p className="font-nunito text-sm text-gray-600">
                        {project.area} • {project.year}
                      </p>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute inset-0 flex flex-col items-center justify-center px-4">
                      <h3 className="font-fahkwang text-2xl font-bold mb-4">
                        {project.title}
                      </h3>
                      <p className="font-nunito text-sm leading-relaxed">
                        {project.description}
                      </p>
                      <div className="mt-4 flex flex-col gap-2 text-sm">
                        <div className="flex items-center justify-center">
                          <MapPin className="h-4 w-4 mr-1" />
                          {project.location}
                        </div>
                        <div>{project.area} • {project.year}</div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="font-nunito text-xl text-gray-600">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-iris-primary to-iris-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-fahkwang text-4xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="font-nunito text-xl text-iris-light">
              Numbers that define our journey
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "29+", label: "Projects Completed" },
              { value: "119,395", label: "Square Feet Designed" },
              { value: "11", label: "Years of Excellence" },
              { value: "4", label: "Industry Awards" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20"
              >
                <div className="font-fahkwang text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-nunito text-sm md:text-base text-iris-light">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-fahkwang text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Start Your Next Project
            </h2>
            <p className="font-nunito text-xl text-gray-600 mb-8">
              Let's create something extraordinary together
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block bg-iris-primary text-white px-10 py-4 rounded-lg font-nunito font-bold text-lg hover:bg-iris-dark transition-colors shadow-xl"
            >
              Get in Touch
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
