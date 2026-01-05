"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Commercial Excellence",
      category: "commercial",
      description: "Modern commercial space with sustainable design principles",
      image: "/images/project-1.png",
      year: "2024",
      location: "Delhi NCR",
    },
    {
      id: 2,
      title: "Residential Harmony",
      category: "residential",
      description: "Luxurious family home blending comfort with elegance",
      image: "/images/project-2.png",
      year: "2024",
      location: "Defence Colony",
    },
    {
      id: 3,
      title: "Urban Innovation",
      category: "urban",
      description: "Contemporary urban development with smart integration",
      image: "/images/project-3.png",
      year: "2023",
      location: "Vasant Kunj",
    },
    {
      id: 4,
      title: "Educational Excellence",
      category: "educational",
      description: "State-of-the-art educational facility promoting collaborative learning",
      image: "/images/project-4.png",
      year: "2023",
      location: "Delhi NCR",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "residential", label: "Residential" },
    { id: "commercial", label: "Commercial" },
    { id: "educational", label: "Educational" },
    { id: "urban", label: "Urban Planning" },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-coffee-900 text-coffee-100 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 h-full",
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Portfolio</h1>
            <p className="text-xl text-coffee-300">
              Explore our collection of award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-coffee-50 sticky top-20 z-40 border-b border-coffee-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={cn(
                  "px-6 py-3 rounded-lg font-work text-sm uppercase tracking-wider transition-all",
                  filter === category.id
                    ? "bg-coffee-700 text-coffee-100 shadow-lg"
                    : "bg-white text-coffee-700 hover:bg-coffee-100 shadow"
                )}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-coffee-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-lg shadow-xl hover:shadow-2xl transition-all duration-300 bg-white"
              >
                <div className="aspect-[4/3] overflow-hidden bg-coffee-200">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-900 via-coffee-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <div className="flex items-center gap-4 mb-3">
                      <span className="px-3 py-1 bg-coffee-600 rounded-full text-xs uppercase tracking-wider">
                        {project.category}
                      </span>
                      <span className="text-coffee-300 text-sm">{project.year}</span>
                    </div>
                    <h3 className="text-3xl font-bold mb-2">{project.title}</h3>
                    <p className="text-coffee-300 mb-3">{project.description}</p>
                    <p className="text-coffee-400 text-sm">{project.location}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-coffee-900 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-coffee-600 font-work">
                    <span>{project.category}</span>
                    <span>•</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-2xl text-coffee-600 font-work">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-coffee-900 text-coffee-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold mb-4">Project Highlights</h2>
            <p className="text-xl text-coffee-300">
              Numbers that showcase our experience and success
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "43+", label: "Projects Completed" },
              { number: "15+", label: "Ongoing Projects" },
              { number: "12", label: "Awards Won" },
              { number: "100%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl font-bold text-coffee-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-coffee-300 font-work">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-coffee-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-coffee-900 mb-6">
              Have a Project in Mind?
            </h2>
            <p className="text-xl text-coffee-700 mb-8">
              Let's discuss how we can bring your vision to life with our expertise and creativity.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-coffee-700 hover:bg-coffee-800 text-coffee-100 rounded-lg transition-colors font-work text-sm uppercase tracking-wider shadow-lg"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
