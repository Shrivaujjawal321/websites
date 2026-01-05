"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = ["All", "Commercial", "Healthcare", "Residential", "Urban Planning"];

const projects = [
  {
    title: "Commercial Excellence",
    category: "Commercial",
    year: "2024",
    location: "Delhi NCR",
    description: "Modern commercial space with sustainable design principles and smart building integration",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
  },
  {
    title: "Healthcare Innovation Center",
    category: "Healthcare",
    year: "2024",
    location: "Gurgaon",
    description: "State-of-the-art medical facility designed for patient comfort and operational efficiency",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
  },
  {
    title: "Luxury Residence",
    category: "Residential",
    year: "2023",
    location: "South Delhi",
    description: "Contemporary family home blending modern aesthetics with traditional warmth",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
  },
  {
    title: "Urban Development Hub",
    category: "Urban Planning",
    year: "2023",
    location: "Noida",
    description: "Mixed-use development promoting sustainable urban living and community integration",
    image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800&q=80",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    year: "2023",
    location: "Delhi NCR",
    description: "Modern office complex designed for collaboration and productivity",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
  },
  {
    title: "Medical Complex",
    category: "Healthcare",
    year: "2022",
    location: "Faridabad",
    description: "Comprehensive healthcare facility with advanced medical infrastructure",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
  },
  {
    title: "Premium Villas",
    category: "Residential",
    year: "2022",
    location: "Gurgaon",
    description: "Exclusive residential development with modern amenities and green spaces",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
  },
  {
    title: "Smart City Project",
    category: "Urban Planning",
    year: "2022",
    location: "Greater Noida",
    description: "Integrated urban planning solution with focus on sustainability and connectivity",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=80",
  },
  {
    title: "Retail Complex",
    category: "Commercial",
    year: "2021",
    location: "South Delhi",
    description: "Contemporary shopping destination with innovative design and customer experience",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-navy text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-heading text-5xl md:text-6xl font-bold mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="font-body text-xl text-light-100 max-w-3xl mx-auto"
          >
            Explore our portfolio of award-winning architectural designs and successful projects
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-light-50 sticky top-20 z-40 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full font-body font-medium transition-all duration-200 ${
                  selectedCategory === category
                    ? "bg-navy text-white shadow-md"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 text-xs font-body bg-light-100 text-navy rounded-full">
                      {project.category}
                    </span>
                    <span className="px-3 py-1 text-xs font-body bg-navy text-white rounded-full">
                      {project.year}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-semibold text-navy mb-2 group-hover:text-midnight transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-gray-500 mb-3">
                    {project.location}
                  </p>
                  <p className="font-body text-gray-600 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="font-body text-gray-500 text-lg">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-midnight text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: "78+", label: "Projects Completed" },
              { value: "4", label: "Service Categories" },
              { value: "95%", label: "Client Satisfaction" },
              { value: "19", label: "Years Experience" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="font-heading text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-light-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-navy mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-lg text-gray-600 mb-10">
            Let&apos;s create something extraordinary together
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-navy text-white font-body font-semibold rounded-md hover:bg-midnight transition-colors duration-200"
          >
            Get in Touch
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
