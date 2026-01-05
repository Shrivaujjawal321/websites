"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Award, Building2, Home, Users } from "lucide-react";

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Commercial", "Residential", "Mixed Use"];

  const projects = [
    {
      title: "Commercial Excellence",
      category: "Commercial",
      year: "2024",
      description: "Modern commercial space with sustainable design principles and innovative workspace solutions",
      icon: Building2,
    },
    {
      title: "Residential Harmony",
      category: "Residential",
      year: "2024",
      description: "Luxurious family home blending comfort with elegance and modern living spaces",
      icon: Home,
    },
    {
      title: "Urban Innovation",
      category: "Mixed Use",
      year: "2023",
      description: "Contemporary urban development with smart integration and sustainable features",
      icon: Users,
    },
    {
      title: "Heritage Restoration",
      category: "Residential",
      year: "2023",
      description: "Careful restoration of a historic property maintaining its architectural integrity",
      icon: Award,
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      year: "2023",
      description: "State-of-the-art corporate office with focus on employee well-being",
      icon: Building2,
    },
    {
      title: "Luxury Villa",
      category: "Residential",
      year: "2024",
      description: "Exclusive villa design featuring contemporary aesthetics and premium amenities",
      icon: Home,
    },
  ];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(project => project.category === activeFilter);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-sage-900 to-sage-800 text-white">
        <BackgroundPaths />

        <div className="container mx-auto px-4 py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              className="font-heading text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              Our Portfolio
            </motion.h1>
            <motion.p
              className="text-xl md:text-2xl text-sage-100"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              Explore our portfolio of award-winning architectural designs
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-sage-200 sticky top-20 z-40 backdrop-blur-md bg-white/90">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-primary text-white shadow-lg scale-105"
                    : "bg-sage-100 text-sage-700 hover:bg-sage-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-gradient-to-br from-sage-50 to-white relative overflow-hidden">
        <DottedSurface className="opacity-20" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image Placeholder */}
                <div className="relative h-72 bg-gradient-to-br from-sage-200 to-sage-300 overflow-hidden">
                  <div className="absolute inset-0 bg-sage-900/20 group-hover:bg-sage-900/40 transition-all duration-300"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <project.icon className="w-24 h-24 text-white/40 group-hover:scale-110 transition-transform duration-300" />
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-sage-900 via-sage-900/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <p className="text-white text-lg">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-bold text-sage-900 mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-sage-100 text-sage-700 rounded-full text-sm font-medium">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold">
                      {project.year}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* No Results Message */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-2xl text-gray-600">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "111+", label: "Projects Completed" },
              { value: "40+", label: "Awards Won" },
              { value: "95%", label: "Client Satisfaction" },
              { value: "25", label: "Years Experience" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-heading font-bold mb-2">
                  {stat.value}
                </div>
                <div className="text-lg md:text-xl text-sage-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-sage-900 to-sage-800 text-white relative overflow-hidden">
        <BackgroundPaths />

        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl md:text-5xl font-bold mb-6"
          >
            Ready to Start Your Own Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-xl md:text-2xl mb-12 text-sage-100 max-w-3xl mx-auto"
          >
            Let's bring your architectural vision to life with our expertise and creativity
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <a
              href="/contact"
              className="inline-block bg-white text-sage-900 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-sage-100 transition-colors"
            >
              Get in Touch
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
}
