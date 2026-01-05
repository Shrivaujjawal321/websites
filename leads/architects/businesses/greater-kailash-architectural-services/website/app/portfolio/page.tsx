"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Building2, Home, School, Trees } from "lucide-react";
import { useState } from "react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Modern Corporate Office",
      category: "commercial",
      location: "Defence Colony, Delhi",
      area: "5,000 sq.ft",
      year: "2023",
      description: "A contemporary office space designed to foster collaboration and productivity.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      id: 2,
      title: "Urban Garden Design",
      category: "landscape",
      location: "Greater Kailash, Delhi",
      area: "3,500 sq.ft",
      year: "2023",
      description: "A serene landscape design that brings nature into urban living.",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    },
    {
      id: 3,
      title: "Luxury Residential Villa",
      category: "residential",
      location: "Defence Colony, Delhi",
      area: "8,000 sq.ft",
      year: "2022",
      description: "An elegant residential villa combining luxury with sustainable design.",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    },
    {
      id: 4,
      title: "Educational Institution",
      category: "institutional",
      location: "Delhi NCR",
      area: "15,000 sq.ft",
      year: "2022",
      description: "A modern educational facility designed for optimal learning environments.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    },
    {
      id: 5,
      title: "Retail Shopping Complex",
      category: "commercial",
      location: "Defence Colony, Delhi",
      area: "12,000 sq.ft",
      year: "2021",
      description: "A vibrant retail space designed to enhance customer experience.",
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=800&q=80",
    },
    {
      id: 6,
      title: "Rooftop Garden Oasis",
      category: "landscape",
      location: "Greater Kailash, Delhi",
      area: "2,000 sq.ft",
      year: "2021",
      description: "A peaceful rooftop garden retreat in the heart of the city.",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80",
    },
    {
      id: 7,
      title: "Contemporary Family Home",
      category: "residential",
      location: "Defence Colony, Delhi",
      area: "6,500 sq.ft",
      year: "2020",
      description: "A modern family home designed for comfort and style.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      id: 8,
      title: "Community Center",
      category: "institutional",
      location: "Delhi NCR",
      area: "10,000 sq.ft",
      year: "2020",
      description: "A community space that brings people together.",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&q=80",
    },
  ];

  const categories = [
    { id: "all", label: "All Projects", icon: <Building2 size={20} /> },
    { id: "residential", label: "Residential", icon: <Home size={20} /> },
    { id: "commercial", label: "Commercial", icon: <Building2 size={20} /> },
    { id: "institutional", label: "Institutional", icon: <School size={20} /> },
    { id: "landscape", label: "Landscape", icon: <Trees size={20} /> },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-dark to-dark-light text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-metallic font-manrope">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-dark/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-md font-manrope font-semibold transition-all duration-200 ${
                  filter === category.id
                    ? "bg-primary text-white shadow-lg"
                    : "bg-white text-dark border-2 border-dark/10 hover:border-primary/50"
                }`}
              >
                {category.icon}
                {category.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-metallic/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-md font-manrope text-sm font-semibold">
                    {project.year}
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-2">
                    <span className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-md text-sm font-manrope font-semibold capitalize">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-poppins font-bold text-dark mb-2 group-hover:text-primary transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-dark/70 font-manrope mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2 text-dark/60 font-manrope">
                      <MapPin size={16} className="text-primary" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-dark/60 font-manrope">
                      <Building2 size={16} className="text-primary" />
                      <span>{project.area}</span>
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
              <p className="text-xl text-dark/60 font-manrope">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-metallic font-manrope">
              Numbers that tell our story
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { value: "77+", label: "Projects Completed" },
              { value: "98,852", label: "Sq.ft Designed" },
              { value: "8", label: "Years Experience" },
              { value: "1", label: "Industry Awards" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-poppins font-bold text-primary mb-2">
                  {stat.value}
                </div>
                <div className="text-metallic font-manrope">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-poppins font-bold mb-6">
              Want to See Your Project Here?
            </h2>
            <p className="text-xl text-white/90 font-manrope mb-8 max-w-3xl mx-auto">
              Let's collaborate to create something extraordinary together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary hover:bg-metallic transition duration-200 rounded-md font-manrope font-semibold text-lg shadow-lg"
            >
              Start Your Project <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
