"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Filter } from "lucide-react";

const categories = ["All", "Residential", "Commercial", "Educational", "Landscape"];

const projects = [
  {
    id: 1,
    title: "Modern Residential Complex",
    category: "Residential",
    year: "2024",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    description: "A contemporary residential project featuring sustainable design principles and modern aesthetics.",
  },
  {
    id: 2,
    title: "Green Office Campus",
    category: "Commercial",
    year: "2024",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "Eco-friendly corporate campus with LEED certification and innovative workspace design.",
  },
  {
    id: 3,
    title: "International School",
    category: "Educational",
    year: "2023",
    location: "Noida",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    description: "State-of-the-art educational facility designed to inspire learning and creativity.",
  },
  {
    id: 4,
    title: "Luxury Villa",
    category: "Residential",
    year: "2023",
    location: "Vasant Vihar",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    description: "Elegant villa showcasing bespoke interior design and premium finishes.",
  },
  {
    id: 5,
    title: "Urban Retail Center",
    category: "Commercial",
    year: "2023",
    location: "Connaught Place",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    description: "Contemporary retail space blending functionality with aesthetic appeal.",
  },
  {
    id: 6,
    title: "Botanical Garden Plaza",
    category: "Landscape",
    year: "2024",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1558904541-efa843a96f01?w=800&q=80",
    description: "Expansive landscape design creating harmony between nature and urban environment.",
  },
  {
    id: 7,
    title: "Smart Home Design",
    category: "Residential",
    year: "2024",
    location: "Greater Kailash",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80",
    description: "Technology-integrated home design with sustainable features and modern comforts.",
  },
  {
    id: 8,
    title: "University Library",
    category: "Educational",
    year: "2023",
    location: "Delhi University",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?w=800&q=80",
    description: "Modern library space promoting collaborative learning and quiet study.",
  },
  {
    id: 9,
    title: "Heritage Restoration",
    category: "Residential",
    year: "2023",
    location: "Old Delhi",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
    description: "Sensitive restoration of historic property with modern amenities integration.",
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-rifle-dark via-rifle to-rifle-light text-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="mb-6">Our Portfolio</h1>
            <p className="text-xl md:text-2xl text-stone-200 max-w-3xl mx-auto">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-stone-50 sticky top-20 z-40 border-b border-rifle-light/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <Filter size={20} className="text-rifle-light mr-2" />
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-rifle text-stone-50"
                    : "bg-white text-rifle-light hover:bg-rifle-light/10"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group bg-white rounded-lg overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-rifle-dark/80 via-rifle-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 left-4 right-4 text-stone-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-sm">{project.description}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 bg-rifle-light/10 text-rifle text-xs rounded-full">
                        {project.category}
                      </span>
                      <span className="text-rifle-light text-sm">{project.year}</span>
                    </div>

                    <h3 className="text-xl font-heading text-rifle-dark mb-2">
                      {project.title}
                    </h3>

                    <p className="text-rifle-light text-sm">
                      {project.location}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-rifle-light text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-rifle-dark text-stone-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-5xl font-heading mb-2">112+</div>
              <div className="text-stone-200">Completed Projects</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <div className="text-5xl font-heading mb-2">23</div>
              <div className="text-stone-200">Years Experience</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <div className="text-5xl font-heading mb-2">40+</div>
              <div className="text-stone-200">Awards Won</div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <div className="text-5xl font-heading mb-2">95%</div>
              <div className="text-stone-200">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-rifle-dark mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-xl text-rifle-light mb-8 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life with our expertise and creativity.
            </p>
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-10 py-4 bg-rifle text-stone-50 rounded-md font-medium hover:bg-rifle-dark transition-colors text-lg"
            >
              Get Started
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
