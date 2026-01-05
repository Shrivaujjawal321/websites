"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Residence",
      category: "Residential",
      location: "Dwarka",
      image: "project-1.png",
      description: "A contemporary residential design blending modern aesthetics with functional living spaces.",
    },
    {
      title: "Corporate Office",
      category: "Commercial",
      location: "Delhi",
      image: "project-2.png",
      description: "Innovative workspace design promoting collaboration and productivity.",
    },
    {
      title: "Luxury Villa",
      category: "Residential",
      location: "Gurgaon",
      image: "project-3.png",
      description: "Elegant villa design with premium finishes and sustainable features.",
    },
    {
      title: "Healthcare Facility",
      category: "Healthcare",
      location: "Dwarka",
      image: "project-1.png",
      description: "Modern healthcare architecture focused on patient comfort and efficiency.",
    },
    {
      title: "Landscape Design",
      category: "Landscape",
      location: "Delhi NCR",
      image: "project-2.png",
      description: "Sustainable landscape design creating harmonious outdoor spaces.",
    },
    {
      title: "Sustainable Complex",
      category: "Mixed-Use",
      location: "Gurgaon",
      image: "project-3.png",
      description: "Eco-friendly mixed-use development with green building practices.",
    },
  ];

  return (
    <main className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-forest-50">
        <div className="container-custom">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-5xl md:text-6xl font-bold text-center mb-6 text-forest-900"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-sans text-xl text-center text-forest-700 max-w-3xl mx-auto"
          >
            Explore our collection of innovative architectural projects across diverse sectors
          </motion.p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-72 mb-4 rounded-lg overflow-hidden">
                  <Image
                    src={`/images/${project.image}`}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="font-sans text-white">{project.description}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <h3 className="font-serif text-2xl font-bold text-forest-900">{project.title}</h3>
                  <p className="font-sans text-forest-600">
                    {project.category} • {project.location}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-forest-900 text-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="font-serif text-5xl font-bold mb-2">63+</div>
              <div className="font-sans text-lg text-forest-200">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="font-serif text-5xl font-bold mb-2">4</div>
              <div className="font-sans text-lg text-forest-200">Service Categories</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="font-serif text-5xl font-bold mb-2">11</div>
              <div className="font-sans text-lg text-forest-200">Years of Excellence</div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
