"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { BackgroundPaths } from "@/components/ui/background-paths";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = ["all", "landscape", "healthcare", "hospitality"];

  const projects = [
    {
      title: "Urban Park Redesign",
      category: "landscape",
      description: "Comprehensive landscape architecture for a 50-acre urban park featuring sustainable design.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      year: "2024",
    },
    {
      title: "Modern Medical Center",
      category: "healthcare",
      description: "State-of-the-art healthcare facility designed for patient comfort and operational efficiency.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
      year: "2024",
    },
    {
      title: "Luxury Resort Complex",
      category: "hospitality",
      description: "Premium resort design blending local architecture with contemporary luxury amenities.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      year: "2023",
    },
    {
      title: "Botanical Garden Expansion",
      category: "landscape",
      description: "Expansion project integrating native plants and educational facilities.",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
      year: "2023",
    },
    {
      title: "Pediatric Hospital Wing",
      category: "healthcare",
      description: "Child-friendly healthcare environment with healing gardens and play areas.",
      image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
      year: "2023",
    },
    {
      title: "Boutique Hotel Downtown",
      category: "hospitality",
      description: "Contemporary boutique hotel in urban setting with rooftop amenities.",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
      year: "2024",
    },
    {
      title: "Riverside Promenade",
      category: "landscape",
      description: "Public waterfront development with walking trails and recreational facilities.",
      image: "https://images.unsplash.com/photo-1519098901909-b1553a1190af?w=800&q=80",
      year: "2022",
    },
    {
      title: "Wellness Center",
      category: "healthcare",
      description: "Integrated wellness facility combining medical services with holistic therapies.",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=800&q=80",
      year: "2022",
    },
    {
      title: "Heritage Hotel Restoration",
      category: "hospitality",
      description: "Sensitive restoration of historic property into luxury heritage hotel.",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800&q=80",
      year: "2022",
    },
  ];

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <BackgroundPaths title="Our Portfolio" subtitle="Explore our award-winning architectural designs" />

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-cadet-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 capitalize ${
                  activeFilter === category
                    ? "bg-cadet-600 text-white shadow-lg"
                    : "bg-cadet-50 text-cadet-700 hover:bg-cadet-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-gradient-to-b from-white to-cadet-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-cadet-900 via-cadet-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="absolute bottom-0 left-0 right-0 p-6 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-3 py-1 bg-cadet-600 text-white text-sm rounded-full capitalize">
                      {project.category}
                    </span>
                    <span className="text-cadet-200 text-sm">{project.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-cadet-100 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                    {project.description}
                  </p>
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
              <p className="text-2xl text-cadet-600">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-cadet-700 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-5xl font-bold mb-2">145+</div>
              <div className="text-cadet-200">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="text-5xl font-bold mb-2">24</div>
              <div className="text-cadet-200">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="text-5xl font-bold mb-2">40+</div>
              <div className="text-cadet-200">Awards Won</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <div className="text-5xl font-bold mb-2">95%</div>
              <div className="text-cadet-200">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-cadet-800 mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-xl text-cadet-600 mb-8">
              Let's discuss how we can bring your vision to life with our expertise and creativity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="px-8 py-4 bg-cadet-600 text-white rounded-lg hover:bg-cadet-700 transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
              >
                Start Your Project
              </a>
              <a
                href="/services"
                className="px-8 py-4 border-2 border-cadet-600 text-cadet-700 rounded-lg hover:bg-cadet-50 transition-all duration-300 font-medium"
              >
                View Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
