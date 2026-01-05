"use client";

import { motion } from "framer-motion";
import { DottedSurface } from "@/components/ui/dotted-surface";
import { Building2, Home, GraduationCap, MapPin } from "lucide-react";
import { useState } from "react";

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Luxury Boutique Hotel",
      category: "hospitality",
      location: "Saket, Delhi",
      area: "15,000 sq.ft",
      year: "2023",
      description: "A contemporary boutique hotel featuring 25 luxury suites with modern amenities and traditional design elements.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Urban Mixed-Use Development",
      category: "commercial",
      location: "Greater Kailash, Delhi",
      area: "45,000 sq.ft",
      year: "2023",
      description: "Mixed-use complex combining retail spaces, offices, and residential units in a sustainable urban design.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Modern Residential Villa",
      category: "residential",
      location: "Saket, Delhi",
      area: "8,500 sq.ft",
      year: "2022",
      description: "A spacious family villa blending contemporary architecture with sustainable design principles.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    },
    {
      id: 4,
      title: "Educational Campus",
      category: "institutional",
      location: "South Delhi",
      area: "75,000 sq.ft",
      year: "2022",
      description: "Modern educational facility designed to foster learning and creativity with flexible spaces.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    },
    {
      id: 5,
      title: "Garden Restaurant & Cafe",
      category: "hospitality",
      location: "Hauz Khas, Delhi",
      area: "6,000 sq.ft",
      year: "2022",
      description: "A unique dining experience integrating landscape architecture with indoor-outdoor spaces.",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
    },
    {
      id: 6,
      title: "Corporate Office Tower",
      category: "commercial",
      location: "Connaught Place, Delhi",
      area: "55,000 sq.ft",
      year: "2021",
      description: "A 12-story corporate tower featuring energy-efficient design and premium office spaces.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    },
    {
      id: 7,
      title: "Heritage Bungalow Restoration",
      category: "residential",
      location: "Civil Lines, Delhi",
      area: "12,000 sq.ft",
      year: "2021",
      description: "Careful restoration and modernization of a colonial-era bungalow preserving its historic character.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    },
    {
      id: 8,
      title: "Community Health Center",
      category: "institutional",
      location: "Saket, Delhi",
      area: "18,000 sq.ft",
      year: "2021",
      description: "Accessible healthcare facility designed with patient comfort and operational efficiency in mind.",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    },
  ];

  const filters = [
    { id: "all", label: "All Projects", icon: <Building2 className="w-4 h-4" /> },
    { id: "residential", label: "Residential", icon: <Home className="w-4 h-4" /> },
    { id: "commercial", label: "Commercial", icon: <Building2 className="w-4 h-4" /> },
    { id: "hospitality", label: "Hospitality", icon: <Building2 className="w-4 h-4" /> },
    { id: "institutional", label: "Institutional", icon: <GraduationCap className="w-4 h-4" /> },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div className="pt-20 relative">
      {/* Dotted Surface Background */}
      <DottedSurface className="opacity-30" />

      {/* Hero Section */}
      <section className="relative py-32 overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-6xl font-vollkorn font-bold text-dark mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-dark-lighter">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="relative py-8 bg-white/80 backdrop-blur-sm border-y border-caramel/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-cabin font-medium transition-all duration-300 ${
                  activeFilter === filter.id
                    ? "bg-primary text-white shadow-lg"
                    : "bg-white text-dark-lighter border border-caramel/20 hover:border-primary hover:text-primary"
                }`}
              >
                {filter.icon}
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="relative py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-lg shadow-lg overflow-hidden border border-caramel/10 hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden bg-gray-200">
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url(${project.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark/80 via-dark/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4 bg-primary text-white px-3 py-1 rounded-full text-sm font-cabin font-semibold">
                    {project.year}
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-cabin font-semibold uppercase mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-vollkorn font-bold text-dark mb-3 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-dark-lighter mb-4 line-clamp-3">{project.description}</p>

                  <div className="space-y-2 text-sm text-dark-lighter">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-primary" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building2 className="w-4 h-4 text-primary" />
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-dark-lighter">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative py-20 bg-dark/95 backdrop-blur-sm text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-vollkorn font-bold text-primary mb-2">103+</div>
              <div className="text-gray-400 font-cabin">Total Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-vollkorn font-bold text-primary mb-2">20+</div>
              <div className="text-gray-400 font-cabin">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-vollkorn font-bold text-primary mb-2">167K+</div>
              <div className="text-gray-400 font-cabin">Sq.Ft Delivered</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-vollkorn font-bold text-primary mb-2">11</div>
              <div className="text-gray-400 font-cabin">Team Members</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-vollkorn font-bold text-dark mb-6">
                Let's Create Your Next Project
              </h2>
              <p className="text-xl text-dark-lighter mb-8">
                Ready to start your architectural journey with us?
              </p>
              <a
                href="/contact"
                className="inline-block px-10 py-4 bg-primary text-white rounded-md font-cabin font-bold text-lg hover:bg-caramel transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Start Your Project
              </a>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
