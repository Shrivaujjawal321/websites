"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Building2, Home, TreePine, ExternalLink } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Commercial Excellence",
    category: "Commercial",
    year: "2024",
    description: "Modern commercial space with sustainable design principles",
    tags: ["Office", "Sustainable", "LEED Certified"],
  },
  {
    id: 2,
    title: "Residential Harmony",
    category: "Residential",
    year: "2024",
    description: "Luxurious family home blending comfort with elegance",
    tags: ["Villa", "Modern", "Eco-Friendly"],
  },
  {
    id: 3,
    title: "Urban Innovation",
    category: "Mixed Use",
    year: "2023",
    description: "Contemporary urban development with smart integration",
    tags: ["Urban", "Mixed Use", "Smart City"],
  },
  {
    id: 4,
    title: "Green Landscape",
    category: "Landscape",
    year: "2024",
    description: "Award-winning landscape design for public space",
    tags: ["Public Space", "Landscape", "Award Winner"],
  },
  {
    id: 5,
    title: "Sustainable Office Park",
    category: "Commercial",
    year: "2023",
    description: "Net-zero energy commercial complex",
    tags: ["Office", "Net-Zero", "Innovation"],
  },
  {
    id: 6,
    title: "Heritage Restoration",
    category: "Residential",
    year: "2023",
    description: "Sensitive restoration of historic property",
    tags: ["Heritage", "Restoration", "Conservation"],
  },
];

const categories = ["All", "Commercial", "Residential", "Mixed Use", "Landscape"];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 text-white">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="text-xl text-gray-400 max-w-3xl mx-auto font-sans">
              Explore our collection of award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-900 border-b border-primary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-sans font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-gray-800 text-gray-400 hover:bg-gray-700 hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg bg-gray-800 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300"
              >
                <div className="aspect-[4/3] bg-gradient-to-br from-primary/20 to-gray-900 relative overflow-hidden">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center">
                      <ExternalLink className="text-white" size={24} />
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xl font-display font-semibold text-white group-hover:text-primary transition-colors">
                      {project.title}
                    </h3>
                    <span className="text-sm px-3 py-1 bg-primary text-white rounded-full font-sans">
                      {project.year}
                    </span>
                  </div>

                  <p className="text-gray-400 mb-4 font-sans text-sm">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-1 bg-gray-700 text-gray-300 rounded font-sans"
                      >
                        {tag}
                      </span>
                    ))}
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
              <p className="text-xl text-gray-400 font-sans">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: Building2, value: "64+", label: "Projects Completed" },
              { icon: Home, value: "95%", label: "Client Satisfaction" },
              { icon: TreePine, value: "40+", label: "Awards Won" },
              { icon: Building2, value: "15+", label: "Cities" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <stat.icon className="w-12 h-12 text-white mx-auto mb-4" />
                <div className="text-4xl md:text-5xl font-display font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-white/90 font-sans">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-b from-gray-900 to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 text-white">
              Let's Create Something Amazing
            </h2>
            <p className="text-xl text-gray-400 mb-8 font-sans">
              Ready to start your architectural journey? Get in touch with us today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center justify-center bg-primary hover:bg-primary-600 text-white px-8 py-4 rounded-md font-sans font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/50"
              >
                Start Your Project
              </a>
              <a
                href="/services"
                className="inline-flex items-center justify-center border border-primary bg-transparent hover:bg-primary text-white px-8 py-4 rounded-md font-sans font-semibold transition-all duration-300"
              >
                View Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
