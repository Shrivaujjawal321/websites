"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Boxes } from "@/components/ui/background-boxes";
import { MapPin, Calendar, Tag } from "lucide-react";

const categories = ["All", "Commercial", "Residential", "Mixed Use", "Hospitality"];

const projects = [
  {
    id: 1,
    title: "Commercial Excellence",
    category: "Commercial",
    location: "Delhi NCR",
    year: "2024",
    image: "/images/project-1.png",
    description:
      "Modern commercial space with sustainable design principles and innovative workspace solutions.",
  },
  {
    id: 2,
    title: "Residential Harmony",
    category: "Residential",
    location: "Chanakyapuri",
    year: "2024",
    image: "/images/project-2.png",
    description:
      "Luxurious family home blending comfort with elegance, featuring open-plan living spaces.",
  },
  {
    id: 3,
    title: "Urban Innovation",
    category: "Mixed Use",
    location: "Delhi NCR",
    year: "2023",
    image: "/images/project-3.png",
    description:
      "Contemporary urban development with smart integration of residential and commercial spaces.",
  },
  {
    id: 4,
    title: "Contemporary Living",
    category: "Residential",
    location: "Chanakyapuri",
    year: "2023",
    image: "/images/project-4.png",
    description:
      "A modern residence that embodies minimalist design with warm, inviting interiors.",
  },
  {
    id: 5,
    title: "Healthcare Center",
    category: "Commercial",
    location: "Delhi NCR",
    year: "2023",
    image: "/images/project-1.png",
    description:
      "State-of-the-art healthcare facility designed for patient comfort and operational efficiency.",
  },
  {
    id: 6,
    title: "Boutique Hotel",
    category: "Hospitality",
    location: "Chanakyapuri",
    year: "2022",
    image: "/images/project-2.png",
    description:
      "Luxury boutique hotel offering unique guest experiences through thoughtful design.",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="bg-white pt-20">
      {/* Hero Section with Background Boxes */}
      <section className="relative min-h-[50vh] flex items-center justify-center overflow-hidden bg-feldgrau-900">
        <div className="absolute inset-0 w-full h-full bg-feldgrau-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes />

        <div className="relative z-20 mx-auto max-w-7xl px-6 py-24 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-heading font-bold text-white mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-feldgrau-100 max-w-2xl mx-auto"
          >
            Explore our collection of award-winning architectural designs
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-feldgrau-50 sticky top-20 z-40 border-b border-feldgrau-200">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-3"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-feldgrau-700 text-white shadow-lg"
                    : "bg-white text-feldgrau-700 border border-feldgrau-300 hover:border-feldgrau-500"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white border border-feldgrau-200 rounded-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-feldgrau-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-feldgrau-800 mb-3 group-hover:text-feldgrau-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-feldgrau-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 text-sm text-feldgrau-500">
                    <div className="flex items-center gap-2">
                      <Tag className="h-4 w-4" />
                      <span className="px-3 py-1 bg-feldgrau-100 text-feldgrau-700 rounded-full font-medium">
                        {project.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      <span>{project.year}</span>
                    </div>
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
              <p className="text-xl text-feldgrau-600">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-feldgrau-800 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-heading font-bold text-feldgrau-300 mb-2">
                25+
              </div>
              <div className="text-lg text-feldgrau-200">Completed Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-heading font-bold text-feldgrau-300 mb-2">
                18+
              </div>
              <div className="text-lg text-feldgrau-200">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-heading font-bold text-feldgrau-300 mb-2">
                95%
              </div>
              <div className="text-lg text-feldgrau-200">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-feldgrau-800 mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-xl text-feldgrau-600 mb-8">
              Let's discuss your project and bring your vision to life
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 rounded-md bg-feldgrau-700 px-8 py-3 text-lg font-semibold text-white hover:bg-feldgrau-600 transition-all duration-300"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
