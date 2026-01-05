"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { MapPin, Calendar, Building } from "lucide-react";

const categories = ["All", "Residential", "Commercial", "Hospitality", "Heritage"];

const projects = [
  {
    title: "Modern Residence",
    category: "Residential",
    location: "Vasant Kunj",
    year: "2024",
    description: "Contemporary residential design with sustainable features",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    location: "Delhi",
    year: "2024",
    description: "Modern workspace design promoting collaboration",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Gurgaon",
    year: "2023",
    description: "Elegant villa with luxurious amenities",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
  },
  {
    title: "Heritage Restoration",
    category: "Heritage",
    location: "Old Delhi",
    year: "2023",
    description: "Preservation of historical architecture",
    image: "https://images.unsplash.com/photo-1513581166391-887a96ddeafd?w=800&q=80",
  },
  {
    title: "Boutique Hotel",
    category: "Hospitality",
    location: "Connaught Place",
    year: "2023",
    description: "Luxury hospitality design with modern amenities",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
  },
  {
    title: "Urban Apartments",
    category: "Residential",
    location: "South Delhi",
    year: "2022",
    description: "Contemporary apartment complex design",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
  },
  {
    title: "Shopping Complex",
    category: "Commercial",
    location: "Nehru Place",
    year: "2022",
    description: "Retail space with modern design elements",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
  {
    title: "Resort Design",
    category: "Hospitality",
    location: "Manesar",
    year: "2022",
    description: "Luxury resort blending nature and architecture",
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
  },
  {
    title: "Historic Mansion",
    category: "Heritage",
    location: "Mehrauli",
    year: "2021",
    description: "Restoration and conservation of heritage property",
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800&q=80",
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-dustyBlue-900 to-primary-dark text-white overflow-hidden">
        <AnimatedGrid
          className="opacity-20"
          lineColor="rgba(255, 255, 255, 0.2)"
          dotColor="rgba(255, 255, 255, 0.3)"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl font-body text-dustyBlue-100">
              Explore our collection of exceptional architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-dustyBlue-50 sticky top-20 z-40 border-b border-dustyBlue-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-body font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-white shadow-lg scale-105"
                    : "bg-white text-gray-700 hover:bg-primary/10 hover:text-primary"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={`${project.title}-${index}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
                >
                  {/* Image */}
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Content */}
                  <div className="absolute inset-0 p-6 flex flex-col justify-end text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <div className="inline-block px-3 py-1 bg-primary rounded-full text-sm font-body font-semibold mb-3 w-fit">
                      {project.category}
                    </div>
                    <h3 className="text-2xl font-heading font-bold mb-2">
                      {project.title}
                    </h3>
                    <p className="font-body text-dustyBlue-100 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-col gap-2 text-sm font-body text-dustyBlue-200">
                      <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>

                  {/* Default Info Bar */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent group-hover:opacity-0 transition-opacity duration-300">
                    <h3 className="text-xl font-heading font-bold text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-dustyBlue-200 font-body text-sm">
                      {project.category} • {project.location}
                    </p>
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
              <Building className="w-16 h-16 text-dustyBlue-300 mx-auto mb-4" />
              <p className="text-xl font-body text-gray-600">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white relative overflow-hidden">
        <AnimatedGrid
          className="opacity-20"
          lineColor="rgba(255, 255, 255, 0.2)"
          dotColor="rgba(255, 255, 255, 0.3)"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Delivering Excellence Since 2009
            </h2>
            <p className="text-xl font-body text-dustyBlue-100 max-w-3xl mx-auto">
              Our portfolio represents 16 years of architectural innovation and
              dedication to creating spaces that inspire. Each project reflects
              our commitment to quality, functionality, and timeless design.
            </p>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
