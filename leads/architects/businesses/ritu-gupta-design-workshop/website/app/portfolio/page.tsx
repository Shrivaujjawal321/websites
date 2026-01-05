"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Residential", "Hospitality", "Landscape", "Sustainable"];

  const projects = [
    {
      title: "Modern Villa Residence",
      category: "Residential",
      location: "Delhi NCR",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      description: "A contemporary villa blending luxury with functionality",
    },
    {
      title: "Boutique Hotel Design",
      category: "Hospitality",
      location: "Gurgaon",
      year: "2023",
      image: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=800&h=600&fit=crop",
      description: "Elegant hospitality space with local cultural elements",
    },
    {
      title: "Urban Garden Landscape",
      category: "Landscape",
      location: "Noida",
      year: "2024",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      description: "Transforming urban spaces into green sanctuaries",
    },
    {
      title: "Eco-Friendly Home",
      category: "Sustainable",
      location: "Delhi NCR",
      year: "2023",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      description: "Zero-energy home with sustainable materials",
    },
    {
      title: "Luxury Apartment Complex",
      category: "Residential",
      location: "Rajouri Garden",
      year: "2023",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      description: "High-end residential complex with modern amenities",
    },
    {
      title: "Restaurant Interior",
      category: "Hospitality",
      location: "Connaught Place",
      year: "2024",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop",
      description: "Contemporary dining space with artistic flair",
    },
    {
      title: "Public Park Development",
      category: "Landscape",
      location: "Delhi",
      year: "2023",
      image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&h=600&fit=crop",
      description: "Community-focused outdoor recreation space",
    },
    {
      title: "Green Office Building",
      category: "Sustainable",
      location: "Gurgaon",
      year: "2024",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      description: "LEED-certified commercial building design",
    },
    {
      title: "Heritage Home Restoration",
      category: "Residential",
      location: "Old Delhi",
      year: "2023",
      image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
      description: "Preserving history while adding modern comfort",
    },
  ];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center bg-gradient-to-br from-wenge-dark via-wenge to-wenge-light overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.2}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12 fill-wenge-light/20 stroke-wenge-light/20"
          )}
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-6xl font-heading font-bold text-white mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl text-gray-200 max-w-3xl mx-auto"
          >
            Explore our collection of award-winning architectural designs
          </motion.p>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-wenge/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={cn(
                  "px-6 py-2.5 rounded-md font-semibold transition-all duration-300",
                  activeFilter === filter
                    ? "bg-wenge text-white"
                    : "bg-gray-100 text-wenge hover:bg-gray-200"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 bg-white"
              >
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-wenge-dark via-wenge-dark/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-sm text-wenge-light mb-2">{project.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-300">
                      <span>{project.location}</span>
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="inline-block px-3 py-1 bg-wenge/10 text-wenge text-sm font-semibold rounded-full mb-3">
                    {project.category}
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-wenge-dark group-hover:text-wenge transition-colors duration-300">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between mt-4 text-sm text-wenge/70">
                    <span>{project.location}</span>
                    <span>{project.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-wenge">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-wenge-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-heading font-bold mb-2">133+</div>
              <div className="text-gray-300">Total Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-heading font-bold mb-2">85%</div>
              <div className="text-gray-300">Repeat Clients</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-heading font-bold mb-2">4.8/5</div>
              <div className="text-gray-300">Client Rating</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-heading font-bold mb-2">19</div>
              <div className="text-gray-300">Years Active</div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
