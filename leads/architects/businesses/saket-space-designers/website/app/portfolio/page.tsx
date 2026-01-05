"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { ExternalLink } from "lucide-react";

const categories = ["All", "Commercial", "Residential", "Educational", "Landscape"];

const projects = [
  {
    title: "Modern Office Complex",
    category: "Commercial",
    year: "2024",
    location: "Saket, Delhi",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    description: "Contemporary office space with sustainable design principles and modern amenities",
  },
  {
    title: "Sustainable Villa Residence",
    category: "Residential",
    year: "2024",
    location: "South Delhi",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    description: "Luxurious family home blending comfort with eco-friendly architecture",
  },
  {
    title: "International School Campus",
    category: "Educational",
    year: "2024",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    description: "State-of-the-art educational facility designed for modern learning",
  },
  {
    title: "Urban Landscape Design",
    category: "Landscape",
    year: "2023",
    location: "Vasant Kunj",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    description: "Transforming urban spaces into green, sustainable environments",
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    year: "2023",
    location: "Cyber City",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    description: "Iconic corporate building with cutting-edge design and technology",
  },
  {
    title: "Luxury Apartment Complex",
    category: "Residential",
    year: "2023",
    location: "Greater Kailash",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    description: "Premium residential development with world-class amenities",
  },
  {
    title: "University Library",
    category: "Educational",
    year: "2023",
    location: "Noida",
    image: "https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=800&h=600&fit=crop",
    description: "Modern learning center combining functionality with architectural beauty",
  },
  {
    title: "Botanical Garden",
    category: "Landscape",
    year: "2022",
    location: "Hauz Khas",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop",
    description: "Curated landscape design celebrating natural biodiversity",
  },
  {
    title: "Shopping Mall",
    category: "Commercial",
    year: "2022",
    location: "Connaught Place",
    image: "https://images.unsplash.com/photo-1519567241046-7f570eee3ce6?w=800&h=600&fit=crop",
    description: "Contemporary retail space with innovative circulation design",
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(p => p.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-32 bg-gradient-to-b from-background via-primary/5 to-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="text-xl text-foreground/70 leading-relaxed">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-background sticky top-20 z-40 border-b border-primary/20 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-transparent text-foreground/70 hover:text-primary border border-primary/20 hover:border-primary/40"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-full shadow-lg">
                      {project.category}
                    </span>
                  </div>

                  {/* Hover Content */}
                  <div className="absolute inset-0 flex items-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-full">
                      <h3 className="text-white text-2xl font-bold mb-2">
                        {project.title}
                      </h3>
                      <p className="text-white/90 text-sm mb-3">
                        {project.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="text-white/80 text-sm">
                          <div>{project.location}</div>
                          <div>{project.year}</div>
                        </div>
                        <button className="p-2 bg-primary rounded-full hover:bg-primary-dark transition-colors">
                          <ExternalLink size={20} className="text-white" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Static Content (visible when not hovering) */}
                <div className="p-6 bg-gradient-to-br from-primary/5 to-background border border-primary/20 group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center justify-between text-sm text-foreground/70">
                    <span>{project.location}</span>
                    <span>{project.year}</span>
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
              <p className="text-foreground/70 text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-background to-primary/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Our <span className="text-primary">Impact</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "130+", label: "Projects Completed" },
              { number: "40", label: "Awards Won" },
              { number: "95%", label: "Client Satisfaction" },
              { number: "25", label: "Years Experience" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center p-6 bg-background rounded-lg border border-primary/20"
              >
                <div className="text-5xl font-bold text-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-foreground/70 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Let's Create Something{" "}
              <span className="text-primary">Extraordinary</span>
            </h2>
            <p className="text-foreground/70 text-lg mb-8">
              Ready to start your architectural journey? Get in touch with us today.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-primary hover:bg-primary-dark text-white font-semibold rounded-lg transition-colors duration-200 shadow-lg shadow-primary/30"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
