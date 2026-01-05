"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { PulseBeams } from "@/components/ui/pulse-beams";
import { MapPin, Calendar, ArrowRight } from "lucide-react";

const beams = [
  {
    path: "M269 220.5H16.5C10.9772 220.5 6.5 224.977 6.5 230.5V398.5",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["0%", "0%", "200%"],
        x2: ["0%", "0%", "180%"],
        y1: ["80%", "0%", "0%"],
        y2: ["100%", "20%", "20%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 6.5, cy: 398.5, r: 6 },
      { cx: 269, cy: 220.5, r: 6 },
    ],
  },
  {
    path: "M568 200H841C846.523 200 851 195.523 851 190V40",
    gradientConfig: {
      initial: { x1: "0%", x2: "0%", y1: "80%", y2: "100%" },
      animate: {
        x1: ["20%", "100%", "100%"],
        x2: ["0%", "90%", "90%"],
        y1: ["80%", "80%", "-20%"],
        y2: ["100%", "100%", "0%"],
      },
      transition: {
        duration: 2,
        repeat: Infinity,
        repeatType: "loop" as const,
        ease: "linear",
        repeatDelay: 2,
        delay: Math.random() * 2,
      },
    },
    connectionPoints: [
      { cx: 851, cy: 34, r: 6.5 },
      { cx: 568, cy: 200, r: 6 },
    ],
  },
];

const gradientColors = {
  start: "#A84040",
  middle: "#801818",
  end: "#5A1010",
};

const categories = ["All", "Residential", "Commercial", "Healthcare", "Hospitality"];

const projects = [
  {
    title: "Modern Residence",
    category: "Residential",
    location: "Paschim Vihar",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "A contemporary residential design featuring clean lines and sustainable materials.",
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    location: "Delhi",
    year: "2023",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "State-of-the-art corporate workspace designed for productivity and collaboration.",
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Gurgaon",
    year: "2024",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    description: "Luxurious villa combining modern aesthetics with traditional comfort.",
  },
  {
    title: "Boutique Hotel",
    category: "Hospitality",
    location: "Delhi NCR",
    year: "2023",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    description: "Intimate boutique hotel design emphasizing guest experience and comfort.",
  },
  {
    title: "Healthcare Center",
    category: "Healthcare",
    location: "Paschim Vihar",
    year: "2022",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    description: "Modern healthcare facility designed with patient-centered principles.",
  },
  {
    title: "Urban Apartment",
    category: "Residential",
    location: "Delhi",
    year: "2024",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    description: "Contemporary urban living space maximizing functionality and style.",
  },
  {
    title: "Restaurant Design",
    category: "Hospitality",
    location: "Gurgaon",
    year: "2023",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    description: "Innovative restaurant design creating memorable dining experiences.",
  },
  {
    title: "Medical Clinic",
    category: "Healthcare",
    location: "Delhi NCR",
    year: "2023",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&q=80",
    description: "Comprehensive medical clinic with efficient layout and healing environment.",
  },
  {
    title: "Retail Space",
    category: "Commercial",
    location: "Delhi",
    year: "2022",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80",
    description: "Dynamic retail environment designed to enhance customer engagement.",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="pt-20">
      {/* Hero Section with Pulse Beams */}
      <section className="relative">
        <PulseBeams
          beams={beams}
          gradientColors={gradientColors}
          className="bg-primary-dark h-[60vh]"
          baseColor="rgb(90, 16, 16)"
          accentColor="rgb(128, 24, 24)"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto px-4"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-white mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-falu-200 leading-relaxed">
              Showcasing 15 years of architectural excellence and innovation
            </p>
          </motion.div>
        </PulseBeams>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-falu-950 border-b border-falu-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-lg font-body font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-white shadow-lg"
                    : "bg-primary-dark text-falu-200 hover:bg-falu-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-falu-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-primary-dark rounded-xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-dark via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-falu-700 rounded-full text-xs font-semibold text-white mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-falu-200 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex items-center justify-between text-sm text-falu-300">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-2xl text-falu-200">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { label: "Projects Completed", value: "27+" },
              { label: "Happy Clients", value: "25+" },
              { label: "Years Experience", value: "15" },
              { label: "Design Awards", value: "8" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-falu-200 font-body">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-falu-950">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">
              Ready to Create Your Project?
            </h2>
            <p className="text-xl text-falu-200 mb-8">
              Let's collaborate to bring your architectural vision to life.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary hover:bg-falu-700 transition-all duration-300 rounded-lg text-white font-body font-semibold shadow-lg"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
