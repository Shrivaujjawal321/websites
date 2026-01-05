"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      image: "/images/project-1.png",
      title: "Commercial Excellence",
      description: "Modern commercial space with sustainable design principles",
      category: "commercial",
      year: "2024",
      location: "Delhi NCR",
    },
    {
      id: 2,
      image: "/images/project-2.png",
      title: "Residential Harmony",
      description: "Luxurious family home blending comfort with elegance",
      category: "residential",
      year: "2024",
      location: "Karol Bagh",
    },
    {
      id: 3,
      image: "/images/project-3.png",
      title: "Urban Innovation",
      description: "Contemporary urban development with smart integration",
      category: "mixed-use",
      year: "2023",
      location: "Connaught Place",
    },
    {
      id: 4,
      image: "/images/project-4.png",
      title: "Heritage Revival",
      description: "Thoughtful restoration of historic landmark",
      category: "heritage",
      year: "2023",
      location: "Old Delhi",
    },
    {
      id: 5,
      image: "/images/project-1.png",
      title: "Educational Campus",
      description: "Modern learning environment with sustainable features",
      category: "educational",
      year: "2024",
      location: "Delhi NCR",
    },
    {
      id: 6,
      image: "/images/project-2.png",
      title: "Urban Master Plan",
      description: "Comprehensive urban planning for growing community",
      category: "urban",
      year: "2023",
      location: "Greater Noida",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "commercial", label: "Commercial" },
    { id: "residential", label: "Residential" },
    { id: "heritage", label: "Heritage" },
    { id: "educational", label: "Educational" },
    { id: "urban", label: "Urban" },
    { id: "mixed-use", label: "Mixed Use" },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-burgundy-900 to-wine-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('/images/hero-bg.png')] bg-cover bg-center" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-burgundy-100">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-burgundy-100">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  filter === category.id
                    ? "bg-burgundy-700 text-white shadow-lg"
                    : "bg-burgundy-100 text-burgundy-700 hover:bg-burgundy-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gradient-to-br from-burgundy-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-burgundy-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <p className="text-sm font-medium">{project.location}</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-burgundy-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-burgundy-700 mb-4">
                    {project.description}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    <span className="px-3 py-1 bg-burgundy-100 text-burgundy-700 rounded-full text-sm capitalize">
                      {project.category.replace("-", " ")}
                    </span>
                    <span className="px-3 py-1 bg-wine-700 text-white rounded-full text-sm">
                      {project.year}
                    </span>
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
              <p className="text-xl text-burgundy-700">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "150+", label: "Completed Projects" },
              { value: "25", label: "Years Experience" },
              { value: "40+", label: "Awards Won" },
              { value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-bold mb-2 text-burgundy-100">
                  {stat.value}
                </div>
                <div className="text-burgundy-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
