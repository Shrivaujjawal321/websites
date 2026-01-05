"use client";

import { motion } from "framer-motion";
import { useState } from "react";

const categories = ["All", "Residential", "Commercial", "Landscape", "Heritage"];

const projects = [
  {
    title: "Modern Residence",
    category: "Residential",
    location: "Nehru Place",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    description: "Contemporary residential design with sustainable features",
  },
  {
    title: "Corporate Office",
    category: "Commercial",
    location: "Delhi",
    year: "2023",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    description: "Modern office space with innovative workspace solutions",
  },
  {
    title: "Luxury Villa",
    category: "Residential",
    location: "Gurgaon",
    year: "2022",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
    description: "Luxurious villa with premium amenities and finishes",
  },
  {
    title: "Heritage Building Restoration",
    category: "Heritage",
    location: "Old Delhi",
    year: "2022",
    image: "https://images.unsplash.com/photo-1464817739973-0128fe77aaa1?w=800&h=600&fit=crop",
    description: "Careful restoration of historical architecture",
  },
  {
    title: "Urban Garden Design",
    category: "Landscape",
    location: "South Delhi",
    year: "2023",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
    description: "Sustainable landscape design for urban spaces",
  },
  {
    title: "Boutique Hotel",
    category: "Commercial",
    location: "Noida",
    year: "2021",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    description: "Boutique hotel with unique architectural character",
  },
  {
    title: "Smart Home Design",
    category: "Residential",
    location: "Vasant Kunj",
    year: "2023",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    description: "Technology-integrated modern home design",
  },
  {
    title: "Public Park Development",
    category: "Landscape",
    location: "Nehru Place",
    year: "2022",
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&h=600&fit=crop",
    description: "Community park with recreational facilities",
  },
  {
    title: "Monument Conservation",
    category: "Heritage",
    location: "Central Delhi",
    year: "2021",
    image: "https://images.unsplash.com/photo-1549888834-3ec93abae044?w=800&h=600&fit=crop",
    description: "Professional conservation of historical monument",
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="text-center max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-accent mb-6">
              Our <span className="text-primary">Portfolio</span>
            </h1>
            <p className="font-body text-xl text-accent-dark leading-relaxed">
              Explore our collection of exceptional architectural projects that showcase our expertise and creativity.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Categories */}
      <section className="py-8 bg-secondary-light sticky top-20 z-40 border-b border-primary/20">
        <div className="container mx-auto px-6 lg:px-12">
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`font-body px-6 py-3 rounded-lg transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-primary text-secondary"
                    : "bg-secondary text-accent hover:bg-secondary-light border border-primary/20"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-secondary">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                className="group relative overflow-hidden rounded-2xl cursor-pointer bg-secondary-light"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-body text-primary text-sm font-semibold">
                      {project.category}
                    </span>
                    <span className="text-accent-dark">•</span>
                    <span className="font-body text-accent-dark text-sm">
                      {project.year}
                    </span>
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-accent mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="font-body text-accent-dark mb-3 leading-relaxed">
                    {project.description}
                  </p>

                  <p className="font-body text-accent-dark text-sm">
                    📍 {project.location}
                  </p>
                </div>

                <div className="absolute inset-0 border-2 border-transparent group-hover:border-primary transition-all duration-300 rounded-2xl pointer-events-none" />
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <motion.div
              className="text-center py-20"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
            >
              <p className="font-body text-accent-dark text-lg">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-primary-dark">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "110+", label: "Completed Projects" },
              { number: "95%", label: "Client Satisfaction" },
              { number: "22", label: "Years Experience" },
              { number: "4", label: "Service Areas" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
              >
                <p className="font-heading text-5xl md:text-6xl font-bold text-secondary mb-2">
                  {stat.number}
                </p>
                <p className="font-body text-secondary/80 text-lg">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary-light">
        <div className="container mx-auto px-6 lg:px-12 text-center">
          <motion.h2
            className="font-heading text-4xl md:text-5xl font-bold text-accent mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            Ready to Create Something Amazing?
          </motion.h2>
          <motion.p
            className="font-body text-xl text-accent-dark mb-8 max-w-2xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Let's collaborate to bring your architectural vision to life.
          </motion.p>
          <motion.a
            href="/contact"
            className="inline-block bg-primary hover:bg-primary-dark text-secondary px-8 py-4 rounded-lg font-body font-semibold transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Start Your Project
          </motion.a>
        </div>
      </section>
    </div>
  );
}
