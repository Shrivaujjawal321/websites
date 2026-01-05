"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

const projects = [
  {
    title: "Modern Wellness Resort",
    category: "Hospitality",
    year: "2024",
    image: "/images/project-1.png",
    description: "A contemporary wellness retreat combining luxury with sustainable design principles.",
  },
  {
    title: "Urban Green Spaces",
    category: "Landscape",
    year: "2024",
    image: "/images/project-2.png",
    description: "Transforming urban environments with thoughtfully designed green spaces.",
  },
  {
    title: "Sustainable Community Center",
    category: "Sustainable",
    year: "2023",
    image: "/images/project-3.png",
    description: "A LEED-certified community hub designed for maximum energy efficiency.",
  },
  {
    title: "Healthcare Innovation Center",
    category: "Healthcare",
    year: "2024",
    image: "/images/project-1.png",
    description: "Patient-centered medical facility with healing environments.",
  },
  {
    title: "Boutique Hotel Design",
    category: "Hospitality",
    year: "2023",
    image: "/images/project-2.png",
    description: "Intimate hospitality space with personalized guest experiences.",
  },
  {
    title: "Eco-Residential Complex",
    category: "Sustainable",
    year: "2023",
    image: "/images/project-3.png",
    description: "Net-zero residential development with smart home integration.",
  },
];

const categories = ["All", "Hospitality", "Landscape", "Sustainable", "Healthcare"];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="pt-20">
      <section className="py-20 bg-gradient-to-b from-sky-50 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl font-bold text-slate-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
              Explore our collection of award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-12 bg-white sticky top-20 z-40 border-b border-sky-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all ${
                  selectedCategory === category
                    ? "bg-sky-500 text-white"
                    : "bg-sky-50 text-sky-600 hover:bg-sky-100"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-72 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <p className="text-white p-6 text-sm">{project.description}</p>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-slate-900 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-sky-600 font-medium">
                      {project.category}
                    </span>
                    <span className="text-slate-500">{project.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
