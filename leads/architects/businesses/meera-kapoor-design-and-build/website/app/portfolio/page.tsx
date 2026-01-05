"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Building2, Home, School, ArrowRight } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    id: 1,
    title: "Luxury Hotel Renovation",
    category: "commercial",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    description: "Complete renovation of a 5-star hotel with modern amenities while preserving historical charm.",
  },
  {
    id: 2,
    title: "Modern Residential Complex",
    category: "residential",
    location: "Janakpuri",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    description: "A contemporary residential project featuring sustainable design and community spaces.",
  },
  {
    id: 3,
    title: "International School Campus",
    category: "institutional",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    description: "State-of-the-art educational facility with innovative learning environments.",
  },
  {
    id: 4,
    title: "Boutique Restaurant Design",
    category: "commercial",
    location: "South Delhi",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    description: "Intimate dining space with emphasis on ambiance and customer experience.",
  },
  {
    id: 5,
    title: "Premium Villa",
    category: "residential",
    location: "Noida",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
    description: "Luxury villa with contemporary design and smart home integration.",
  },
  {
    id: 6,
    title: "University Library",
    category: "institutional",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop",
    description: "Modern library space designed to foster learning and collaboration.",
  },
  {
    id: 7,
    title: "Corporate Office Tower",
    category: "commercial",
    location: "Cyber City",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    description: "Sustainable office building with energy-efficient systems and modern workspaces.",
  },
  {
    id: 8,
    title: "Heritage Home Restoration",
    category: "residential",
    location: "Old Delhi",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    description: "Careful restoration of a heritage property blending tradition with modern comfort.",
  },
  {
    id: 9,
    title: "Research Institute",
    category: "institutional",
    location: "Faridabad",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop",
    description: "Advanced research facility with specialized laboratories and collaborative spaces.",
  },
];

const categories = [
  { id: "all", label: "All Projects", icon: <Building2 size={20} /> },
  { id: "residential", label: "Residential", icon: <Home size={20} /> },
  { id: "commercial", label: "Commercial", icon: <Building2 size={20} /> },
  { id: "institutional", label: "Institutional", icon: <School size={20} /> },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredProjects =
    activeCategory === "all" ? projects : projects.filter((project) => project.category === activeCategory);

  return (
    <div className="bg-dark min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-cyan/10 to-aquamarine/10">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-cyan mb-6">Our Portfolio</h1>
            <p className="text-xl text-white/80">
              Explore our portfolio of 144+ projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-dark-800 sticky top-16 z-40 border-b border-cyan/20">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  activeCategory === category.id
                    ? "bg-cyan text-dark"
                    : "bg-dark border border-cyan/30 text-white hover:border-cyan/60"
                }`}
              >
                {category.icon}
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-dark">
        <div className="container mx-auto px-4 md:px-6">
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
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-dark-700 border border-cyan/20 rounded-lg overflow-hidden hover:border-cyan/50 transition-all duration-300 hover:-translate-y-2"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="flex items-center gap-2 text-aquamarine text-sm mb-2">
                    {project.category === "residential" && <Home size={16} />}
                    {project.category === "commercial" && <Building2 size={16} />}
                    {project.category === "institutional" && <School size={16} />}
                    <span className="capitalize">{project.category}</span>
                    <span className="text-white/50">•</span>
                    <span className="text-white/70">{project.location}</span>
                  </div>

                  <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-cyan transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-white/70 text-sm leading-relaxed mb-4">{project.description}</p>

                  <Link
                    href={`/portfolio/${project.id}`}
                    className="inline-flex items-center gap-2 text-cyan hover:text-aquamarine transition-colors font-semibold"
                  >
                    View Project <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <Building2 className="text-cyan/50 mx-auto mb-4" size={64} />
              <h3 className="text-2xl font-heading font-bold text-white/70 mb-2">No projects found</h3>
              <p className="text-white/50">Try selecting a different category</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-800">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-aquamarine mb-4">
              Portfolio Statistics
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "144+", label: "Total Projects" },
              { number: "57", label: "Residential" },
              { number: "43", label: "Commercial" },
              { number: "28", label: "Institutional" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-dark border border-aquamarine/20 rounded-lg p-6"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-cyan mb-2">{stat.number}</div>
                <div className="text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-cyan/10 to-aquamarine/10">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Let's create something remarkable together. Contact us to discuss your vision.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-cyan text-dark font-bold text-lg rounded-lg hover:bg-aquamarine transition-all duration-300 hover:scale-105 shadow-2xl shadow-cyan/30"
          >
            Get Started <ArrowRight size={24} />
          </Link>
        </div>
      </section>
    </div>
  );
}
