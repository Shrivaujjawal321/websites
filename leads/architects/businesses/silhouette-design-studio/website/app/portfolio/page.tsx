"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { MapPin, Calendar, ArrowUpRight } from "lucide-react";

const categories = ["All", "Residential", "Commercial", "Hospitality", "Healthcare"];

const projects = [
  {
    title: "Heritage Villa Restoration",
    category: "Residential",
    location: "Punjabi Bagh",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    description: "A meticulous restoration of a 1960s heritage villa, preserving architectural character while introducing modern amenities.",
  },
  {
    title: "Modern Residence",
    category: "Residential",
    location: "Delhi NCR",
    year: "2024",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "Contemporary family home featuring clean lines, sustainable materials, and seamless indoor-outdoor living.",
  },
  {
    title: "Corporate Office Hub",
    category: "Commercial",
    location: "Gurgaon",
    year: "2023",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    description: "Innovative workspace design promoting collaboration, creativity, and employee wellbeing.",
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Gurgaon",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    description: "Opulent residence combining traditional craftsmanship with contemporary luxury and smart home technology.",
  },
  {
    title: "Boutique Hotel Design",
    category: "Hospitality",
    location: "Delhi",
    year: "2023",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    description: "Intimate hotel experience blending local culture, modern comfort, and exceptional guest service.",
  },
  {
    title: "Wellness Center",
    category: "Healthcare",
    location: "Punjabi Bagh",
    year: "2022",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    description: "Healing environment designed to promote patient recovery through natural light, calming spaces, and efficient workflows.",
  },
  {
    title: "Urban Apartment Complex",
    category: "Residential",
    location: "Delhi",
    year: "2022",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    description: "Multi-family housing that maximizes space efficiency while creating community through shared amenities.",
  },
  {
    title: "Restaurant & Café",
    category: "Hospitality",
    location: "Delhi NCR",
    year: "2022",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
    description: "Dining experience enhanced through atmospheric design, strategic lighting, and thoughtful material selection.",
  },
  {
    title: "Medical Clinic",
    category: "Healthcare",
    location: "Gurgaon",
    year: "2021",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&q=80",
    description: "Patient-centered design creating a welcoming, efficient healthcare environment with advanced medical infrastructure.",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 bg-gradient-to-br from-mauve-900 via-primary-dark to-mauve-800 text-white overflow-hidden">
        <AnimatedGrid
          pattern="dots"
          size={60}
          color="rgba(184, 137, 154, 0.2)"
          className="z-0"
        />
        <div className="absolute inset-0 grain" />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-mauve-100 leading-relaxed">
              A showcase of our architectural excellence across diverse project types and scales.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-mauve-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap gap-3 justify-center"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-white shadow-lg scale-105"
                    : "bg-mauve-50 text-gray-700 hover:bg-mauve-100"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-white to-mauve-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 md:py-32 bg-gradient-to-br from-primary-dark via-primary to-primary-dark text-white relative overflow-hidden">
        <div className="absolute inset-0 grain" />
        <AnimatedGrid
          pattern="dots"
          size={50}
          color="rgba(255, 255, 255, 0.1)"
          className="z-0"
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-12">
              Project Statistics
            </h2>
            <div className="grid md:grid-cols-4 gap-8 max-w-5xl mx-auto">
              {[
                { value: "36+", label: "Completed Projects" },
                { value: "100%", label: "Client Satisfaction" },
                { value: "19", label: "Years of Experience" },
                { value: "14", label: "Team Members" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="font-display text-5xl md:text-6xl mb-3">
                    {stat.value}
                  </div>
                  <div className="text-mauve-100 text-lg">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer"
    >
      {/* Image */}
      <div className="relative h-64 overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.6 }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Hover Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
          transition={{ duration: 0.3 }}
          className="absolute top-4 right-4 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-lg"
        >
          <ArrowUpRight className="w-6 h-6 text-primary" />
        </motion.div>

        {/* Category Badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-primary/90 backdrop-blur-sm text-white text-sm font-medium rounded-full">
            {project.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="font-display text-2xl text-primary-dark mb-3 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-gray-600 mb-4 leading-relaxed line-clamp-2">
          {project.description}
        </p>
        <div className="flex items-center gap-4 text-sm text-gray-500">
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
    </motion.div>
  );
}
