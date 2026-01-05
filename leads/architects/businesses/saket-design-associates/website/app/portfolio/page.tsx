"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, Calendar, Tag } from "lucide-react";

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const categories = ["all", "residential", "commercial", "urban planning", "mixed use"];

  const projects = [
    {
      id: 1,
      title: "Commercial Excellence",
      category: "commercial",
      description: "Modern commercial space with sustainable design principles",
      location: "South Delhi",
      year: "2024",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
      tags: ["Commercial", "Sustainable", "Modern"],
    },
    {
      id: 2,
      title: "Residential Harmony",
      category: "residential",
      description: "Luxurious family home blending comfort with elegance",
      location: "Mayur Vihar",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
      tags: ["Residential", "Luxury", "Contemporary"],
    },
    {
      id: 3,
      title: "Urban Innovation",
      category: "mixed use",
      description: "Contemporary urban development with smart integration",
      location: "Central Delhi",
      year: "2023",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
      tags: ["Mixed Use", "Smart City", "Innovation"],
    },
    {
      id: 4,
      title: "Green Residence",
      category: "residential",
      description: "Eco-friendly residential complex with sustainable features",
      location: "Noida",
      year: "2023",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80",
      tags: ["Residential", "Eco-Friendly", "Green Building"],
    },
    {
      id: 5,
      title: "Corporate Hub",
      category: "commercial",
      description: "State-of-the-art corporate office with modern amenities",
      location: "Gurgaon",
      year: "2023",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
      tags: ["Commercial", "Corporate", "Tech"],
    },
    {
      id: 6,
      title: "Urban Renewal",
      category: "urban planning",
      description: "Community-focused urban planning project",
      location: "East Delhi",
      year: "2022",
      image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=80",
      tags: ["Urban Planning", "Community", "Development"],
    },
    {
      id: 7,
      title: "Luxury Villa",
      category: "residential",
      description: "Contemporary villa design with premium finishes",
      location: "South Delhi",
      year: "2022",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=80",
      tags: ["Residential", "Villa", "Luxury"],
    },
    {
      id: 8,
      title: "Retail Complex",
      category: "commercial",
      description: "Modern retail and entertainment complex",
      location: "West Delhi",
      year: "2022",
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=1200&q=80",
      tags: ["Commercial", "Retail", "Entertainment"],
    },
    {
      id: 9,
      title: "Smart Township",
      category: "urban planning",
      description: "Integrated township with modern infrastructure",
      location: "Greater Noida",
      year: "2021",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1200&q=80",
      tags: ["Urban Planning", "Township", "Smart City"],
    },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="page-transition pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-gamboge-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-gamboge-800 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gamboge-600 leading-relaxed">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-gamboge-200">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2.5 rounded-full font-semibold capitalize transition-all duration-300 ${
                  filter === category
                    ? "bg-primary text-white shadow-lg shadow-primary/30"
                    : "bg-gamboge-100 text-gamboge-700 hover:bg-gamboge-200"
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg border-2 border-gamboge-100 hover:border-primary hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="absolute top-4 right-4">
                    <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-semibold">
                      {project.year}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-bold text-gamboge-800 mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gamboge-600 mb-4">{project.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gamboge-500">
                      <MapPin size={16} />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gamboge-500">
                      <Calendar size={16} />
                      <span>{project.year}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="bg-gamboge-100 text-gamboge-700 px-3 py-1 rounded-full text-xs font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gamboge-50 to-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gamboge-800 mb-4">
              Our Achievements
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "97+", label: "Completed Projects" },
              { value: "40+", label: "Awards Won" },
              { value: "23", label: "Years Experience" },
              { value: "95%", label: "Client Satisfaction" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-white p-6 rounded-2xl border-2 border-primary shadow-lg"
              >
                <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                <div className="text-gamboge-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Let's Create Something Amazing
            </h2>
            <p className="text-xl text-gamboge-100 mb-8">
              Ready to bring your vision to life? Get in touch with our team today
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-gamboge-800 hover:bg-gamboge-50 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 hover:shadow-xl"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
