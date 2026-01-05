"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { Building2, MapPin, Calendar } from "lucide-react";

const categories = ["All", "Hospitality Design", "Heritage Conservation"];

const projects = [
  {
    id: 1,
    title: "Luxury Boutique Hotel",
    category: "Hospitality Design",
    location: "New Delhi",
    year: "2024",
    description:
      "A contemporary boutique hotel featuring 50 rooms with modern amenities and sustainable design elements.",
    features: [
      "Sustainable materials",
      "Energy-efficient systems",
      "Local craftsmanship",
      "Modern amenities",
    ],
  },
  {
    id: 2,
    title: "Heritage Building Restoration",
    category: "Heritage Conservation",
    location: "Old Delhi",
    year: "2023",
    description:
      "Restoration of a 19th-century heritage building while preserving its architectural integrity and historical significance.",
    features: [
      "Original facade preservation",
      "Modern infrastructure",
      "Historical documentation",
      "Adaptive reuse",
    ],
  },
  {
    id: 3,
    title: "Resort and Spa",
    category: "Hospitality Design",
    location: "Goa",
    year: "2024",
    description:
      "A wellness-focused resort with spa facilities, incorporating natural materials and biophilic design principles.",
    features: [
      "Biophilic design",
      "Wellness facilities",
      "Natural materials",
      "Landscape integration",
    ],
  },
  {
    id: 4,
    title: "Colonial Era Conservation",
    category: "Heritage Conservation",
    location: "Connaught Place",
    year: "2023",
    description:
      "Conservation project for a colonial-era commercial building, maintaining period features while adding modern functionality.",
    features: [
      "Period detailing",
      "Structural reinforcement",
      "Climate control",
      "Modern utilities",
    ],
  },
  {
    id: 5,
    title: "Urban Hotel Development",
    category: "Hospitality Design",
    location: "Gurgaon",
    year: "2024",
    description:
      "Contemporary urban hotel with smart room technology and flexible event spaces for business travelers.",
    features: [
      "Smart technology",
      "Flexible spaces",
      "Business facilities",
      "Urban connectivity",
    ],
  },
  {
    id: 6,
    title: "Heritage Museum Conversion",
    category: "Heritage Conservation",
    location: "Jaipur",
    year: "2023",
    description:
      "Adaptive reuse of a historic mansion into a modern museum while preserving architectural heritage.",
    features: [
      "Museum-grade climate control",
      "Accessibility features",
      "Historical preservation",
      "Exhibition spaces",
    ],
  },
  {
    id: 7,
    title: "Riverside Resort",
    category: "Hospitality Design",
    location: "Rishikesh",
    year: "2024",
    description:
      "Eco-friendly riverside resort with yoga facilities and nature-integrated accommodation units.",
    features: [
      "Eco-friendly construction",
      "River views",
      "Yoga facilities",
      "Nature integration",
    ],
  },
  {
    id: 8,
    title: "Historic Fort Conservation",
    category: "Heritage Conservation",
    location: "Rajasthan",
    year: "2023",
    description:
      "Major conservation project for a medieval fort, stabilizing structures and creating visitor facilities.",
    features: [
      "Structural stabilization",
      "Visitor amenities",
      "Archaeological preservation",
      "Safety upgrades",
    ],
  },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <section className="relative py-20 md:py-32 bg-gradient-to-br from-primary/10 to-primary/5">
        <AnimatedGrid className="absolute inset-0" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-heading">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600">
              Explore our collection of award-winning projects and architectural excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-3 rounded-md font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-primary/10"
              >
                {/* Project Image Placeholder */}
                <div className="relative aspect-video bg-gradient-to-br from-primary/20 to-primary/40 flex items-center justify-center overflow-hidden">
                  <Building2 className="w-20 h-20 text-primary opacity-50 group-hover:scale-110 transition-transform duration-300" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="inline-block px-3 py-1 bg-primary text-white text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-3 font-heading group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <div className="flex items-center space-x-4 text-sm text-gray-500 mb-4">
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-1" />
                      {project.location}
                    </div>
                    <div className="flex items-center">
                      <Calendar size={16} className="mr-1" />
                      {project.year}
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {project.description}
                  </p>

                  <div className="border-t border-gray-200 pt-4">
                    <h4 className="text-sm font-bold mb-2 text-gray-700">
                      Key Features:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.features.map((feature, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 bg-primary/10 text-primary rounded"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-500 text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              Our Track Record
            </h2>
            <p className="text-primary-light text-lg">
              Numbers that speak for our excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { value: "89+", label: "Projects Completed" },
              { value: "15", label: "Years Experience" },
              { value: "2", label: "Primary Services" },
              { value: "100%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 font-heading">
                  {stat.value}
                </div>
                <div className="text-primary-light text-sm md:text-base">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
