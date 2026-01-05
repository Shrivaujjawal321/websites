"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const categories = ["All", "Commercial", "Residential", "Healthcare", "Mixed Use"];

const projects = [
  {
    title: "Modern Healthcare Center",
    category: "Healthcare",
    year: "2024",
    description: "State-of-the-art medical facility designed for patient comfort and operational efficiency.",
  },
  {
    title: "Commercial Excellence Plaza",
    category: "Commercial",
    year: "2024",
    description: "Modern commercial space with sustainable design principles and smart building integration.",
  },
  {
    title: "Residential Harmony Villa",
    category: "Residential",
    year: "2024",
    description: "Luxurious family home blending comfort with elegance in a serene setting.",
  },
  {
    title: "Urban Innovation Hub",
    category: "Mixed Use",
    year: "2023",
    description: "Contemporary urban development combining residential, commercial, and public spaces.",
  },
  {
    title: "Green Valley Residences",
    category: "Residential",
    year: "2023",
    description: "Eco-friendly residential complex with sustainable landscape integration.",
  },
  {
    title: "Metro Business Tower",
    category: "Commercial",
    year: "2023",
    description: "High-rise office building with innovative facade design and energy efficiency.",
  },
  {
    title: "Wellness Medical Campus",
    category: "Healthcare",
    year: "2023",
    description: "Comprehensive healthcare facility with integrated wellness and treatment centers.",
  },
  {
    title: "Riverfront Development",
    category: "Mixed Use",
    year: "2022",
    description: "Mixed-use waterfront development featuring retail, dining, and residential spaces.",
  },
  {
    title: "Executive Penthouse",
    category: "Residential",
    year: "2022",
    description: "Luxury penthouse with panoramic views and bespoke interior design.",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 bg-ash-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-dark mb-6">
              Our Portfolio
            </h1>
            <p className="text-pewter text-lg md:text-xl max-w-3xl mx-auto">
              Explore our collection of architectural masterpieces spanning healthcare, commercial,
              residential, and mixed-use developments.
            </p>
          </motion.div>

          {/* Category Filter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-wrap justify-center gap-4 mb-12"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-catamaran font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-ash text-white shadow-lg"
                    : "bg-white text-pewter hover:bg-ash-100"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="h-64 bg-gradient-to-br from-ash-200 to-ash-400 group-hover:scale-105 transition-transform duration-500"></div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-bold text-dark group-hover:text-ash transition-colors">
                      {project.title}
                    </h3>
                    <span className="px-3 py-1 bg-ash text-white text-xs rounded-full">
                      {project.year}
                    </span>
                  </div>
                  <p className="text-pewter mb-4">{project.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-ash-100 text-dark text-sm rounded-full">
                      {project.category}
                    </span>
                    <button className="text-ash hover:text-dark transition-colors font-semibold">
                      View Details →
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-ash text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Project Highlights</h2>
            <p className="text-ash-200 text-lg max-w-2xl mx-auto">
              Our portfolio represents over a decade of architectural excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">119+</div>
              <div className="text-ash-200">Completed Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">4</div>
              <div className="text-ash-200">Specializations</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">95%</div>
              <div className="text-ash-200">Client Satisfaction</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold mb-2">16</div>
              <div className="text-ash-200">Years of Excellence</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">Let's Build Your Vision</h2>
            <p className="text-ash-200 text-lg mb-8 max-w-2xl mx-auto">
              Ready to start your next architectural project? Contact us for a consultation.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-ash hover:bg-ash-400 transition duration-200 rounded-lg text-white font-semibold"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
