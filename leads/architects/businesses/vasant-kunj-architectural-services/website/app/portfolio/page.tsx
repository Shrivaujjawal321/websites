"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = ["All", "Residential", "Commercial", "Healthcare", "Sustainable"];

const projects = [
  {
    id: 1,
    title: "Green Haven Residence",
    category: "Residential",
    tags: ["Residential", "Sustainable"],
    year: "2024",
    location: "South Delhi",
    description: "A modern eco-friendly family home with passive cooling and solar integration",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    id: 2,
    title: "Healing Spaces Medical Center",
    category: "Healthcare",
    tags: ["Healthcare", "Sustainable"],
    year: "2023",
    location: "Janakpuri",
    description: "Patient-centric healthcare facility with natural light and healing gardens",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
  },
  {
    id: 3,
    title: "Urban Tech Hub",
    category: "Commercial",
    tags: ["Commercial", "Sustainable"],
    year: "2024",
    location: "Connaught Place",
    description: "Contemporary office space with flexible workspaces and green terraces",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    id: 4,
    title: "Serenity Villa",
    category: "Residential",
    tags: ["Residential", "Sustainable"],
    year: "2023",
    location: "Vasant Kunj",
    description: "Luxury villa with rainwater harvesting and organic garden integration",
    image: "https://images.unsplash.com/photo-1600607687939-ce26ef3d5948?w=800&q=80",
  },
  {
    id: 5,
    title: "Wellness Clinic",
    category: "Healthcare",
    tags: ["Healthcare"],
    year: "2022",
    location: "Dwarka",
    description: "Holistic wellness center designed for patient comfort and operational efficiency",
    image: "https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?w=800&q=80",
  },
  {
    id: 6,
    title: "Eco Retail Plaza",
    category: "Commercial",
    tags: ["Commercial", "Sustainable"],
    year: "2023",
    location: "Saket",
    description: "Sustainable shopping complex with natural ventilation and energy-efficient systems",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
  {
    id: 7,
    title: "Modern Townhouse",
    category: "Residential",
    tags: ["Residential"],
    year: "2024",
    location: "Greater Kailash",
    description: "Contemporary townhouse with smart home integration and minimalist design",
    image: "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80",
  },
  {
    id: 8,
    title: "Community Hospital",
    category: "Healthcare",
    tags: ["Healthcare", "Sustainable"],
    year: "2022",
    location: "Rohini",
    description: "50-bed community hospital with state-of-the-art medical facilities",
    image: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=800&q=80",
  },
  {
    id: 9,
    title: "Green Office Tower",
    category: "Commercial",
    tags: ["Commercial", "Sustainable"],
    year: "2023",
    location: "Cyber City",
    description: "LEED Platinum certified office building with vertical gardens",
    image: "https://images.unsplash.com/photo-1577495508326-19a1b3cf65b7?w=800&q=80",
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = projects.filter((project) =>
    selectedCategory === "All" ? true : project.tags.includes(selectedCategory)
  );

  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-teal-dark to-teal text-white py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-bold font-spectral mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-teal-light font-assistant">
              Explore our collection of award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-teal font-spectral mb-2">150+</div>
              <div className="text-gray-600 font-assistant">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-teal font-spectral mb-2">40+</div>
              <div className="text-gray-600 font-assistant">Design Awards</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-teal font-spectral mb-2">95%</div>
              <div className="text-gray-600 font-assistant">Client Satisfaction</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-center"
            >
              <div className="text-4xl font-bold text-teal font-spectral mb-2">19</div>
              <div className="text-gray-600 font-assistant">Years Experience</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-assistant font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-teal text-white shadow-lg scale-105"
                    : "bg-white text-gray-700 hover:bg-gray-100"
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
        <div className="container mx-auto px-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="group cursor-pointer"
                >
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-dark/90 via-teal-dark/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                        <p className="text-sm font-assistant text-teal-light mb-2">
                          {project.location} • {project.year}
                        </p>
                        <p className="text-sm font-assistant">{project.description}</p>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl font-bold text-teal-dark font-spectral group-hover:text-teal transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-3 py-1 bg-teal/10 text-teal rounded-full font-assistant"
                        >
                          {tag}
                        </span>
                      ))}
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
              <p className="text-xl text-gray-600 font-assistant">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-teal to-teal-dark text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-spectral mb-6">
              Let's Create Your Next Project
            </h2>
            <p className="text-xl text-teal-light max-w-2xl mx-auto mb-8 font-assistant">
              Ready to transform your space with sustainable, innovative design?
            </p>
            <Link
              href="/contact"
              className="bg-white text-teal-dark hover:bg-teal-light px-8 py-4 rounded-full font-assistant font-semibold transition-all duration-300 hover:shadow-xl inline-flex items-center"
            >
              Start Your Project
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
