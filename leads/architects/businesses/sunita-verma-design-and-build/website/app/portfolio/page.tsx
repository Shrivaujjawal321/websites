"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, TreePine, Hotel, Palette } from "lucide-react";

const categories = ["All", "Educational Spaces", "Landscape Architecture", "Hospitality Design", "Urban Planning"];

const projects = [
  {
    id: 1,
    title: "Modern Educational Complex",
    category: "Educational Spaces",
    location: "Delhi NCR",
    year: "2024",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    description: "State-of-the-art learning environment fostering creativity and collaboration",
  },
  {
    id: 2,
    title: "Botanical Garden Design",
    category: "Landscape Architecture",
    location: "Vasant Kunj",
    year: "2024",
    image: "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop",
    description: "Harmonious outdoor space blending native flora with modern design",
  },
  {
    id: 3,
    title: "Luxury Resort Development",
    category: "Hospitality Design",
    location: "Gurgaon",
    year: "2023",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    description: "Premium hospitality experience with sustainable luxury",
  },
  {
    id: 4,
    title: "Smart City Initiative",
    category: "Urban Planning",
    location: "Noida",
    year: "2023",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&h=600&fit=crop",
    description: "Integrated urban development with focus on sustainability",
  },
  {
    id: 5,
    title: "University Campus Expansion",
    category: "Educational Spaces",
    location: "South Delhi",
    year: "2023",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&h=600&fit=crop",
    description: "Expanding educational infrastructure with modern facilities",
  },
  {
    id: 6,
    title: "Heritage Park Restoration",
    category: "Landscape Architecture",
    location: "Central Delhi",
    year: "2022",
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&h=600&fit=crop",
    description: "Preserving history while creating contemporary green spaces",
  },
  {
    id: 7,
    title: "Boutique Hotel Design",
    category: "Hospitality Design",
    location: "Vasant Kunj",
    year: "2022",
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&h=600&fit=crop",
    description: "Intimate hospitality experience with local character",
  },
  {
    id: 8,
    title: "Community Center Development",
    category: "Urban Planning",
    location: "West Delhi",
    year: "2022",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    description: "Creating vibrant community hubs for social interaction",
  },
  {
    id: 9,
    title: "International School Campus",
    category: "Educational Spaces",
    location: "Gurgaon",
    year: "2021",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop",
    description: "World-class educational facility with innovative learning spaces",
  },
];

const getCategoryIcon = (category: string) => {
  switch (category) {
    case "Educational Spaces":
      return Building2;
    case "Landscape Architecture":
      return TreePine;
    case "Hospitality Design":
      return Hotel;
    case "Urban Planning":
      return Palette;
    default:
      return Building2;
  }
};

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-jasper-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-arvo text-gray-900 mb-6">
              Our{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-jasper-700 to-jasper-500">
                Portfolio
              </span>
            </h1>
            <p className="text-xl text-gray-700 font-lato leading-relaxed">
              Explore our collection of 66+ completed projects across diverse architectural domains
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white sticky top-20 z-40 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                onClick={() => setSelectedCategory(category)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-3 rounded-lg font-lato font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-jasper-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
          <div className="text-center mt-6">
            <p className="text-gray-600 font-lato">
              Showing {filteredProjects.length} project{filteredProjects.length !== 1 ? "s" : ""}
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, idx) => {
                const Icon = getCategoryIcon(project.category);
                return (
                  <motion.div
                    key={project.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.1 }}
                    className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
                  >
                    <div className="relative h-64 overflow-hidden">
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                        <p className="text-white font-lato text-sm">
                          {project.description}
                        </p>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-2 text-jasper-600 mb-2">
                        <Icon className="h-5 w-5" />
                        <span className="text-sm font-lato font-semibold">
                          {project.category}
                        </span>
                      </div>
                      <h3 className="text-2xl font-bold font-arvo text-gray-900 mb-2">
                        {project.title}
                      </h3>
                      <div className="flex items-center justify-between text-gray-600 font-lato text-sm">
                        <span>{project.location}</span>
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-jasper-600 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-jasper-100 max-w-2xl mx-auto font-lato">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="text-5xl font-bold font-arvo mb-2">66+</div>
              <div className="text-jasper-100 font-lato">Completed Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-center"
            >
              <div className="text-5xl font-bold font-arvo mb-2">13</div>
              <div className="text-jasper-100 font-lato">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <div className="text-5xl font-bold font-arvo mb-2">95%</div>
              <div className="text-jasper-100 font-lato">Client Satisfaction</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-center"
            >
              <div className="text-5xl font-bold font-arvo mb-2">4</div>
              <div className="text-jasper-100 font-lato">Service Categories</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-arvo text-gray-900 mb-6">
              Want to See Your Project Here?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto font-lato">
              Let's discuss how we can bring your architectural vision to life
            </p>
            <a
              href="/contact"
              className="inline-block bg-jasper-600 text-white px-8 py-4 rounded-lg hover:bg-jasper-700 transition-all font-lato font-semibold text-lg shadow-lg"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
