"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { GridPattern } from "@/components/ui/animated-grid-background";
import { MapPin, Calendar, Tag } from "lucide-react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  const categories = ["All", "Commercial", "Residential", "Educational", "Landscape"];

  const projects = [
    {
      id: 1,
      title: "Modern Commercial Complex",
      category: "Commercial",
      location: "Delhi NCR",
      year: "2024",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      description: "Contemporary office space with sustainable design principles",
    },
    {
      id: 2,
      title: "Luxury Residential Villa",
      category: "Residential",
      location: "Karol Bagh",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      description: "Elegant family home blending comfort with modern aesthetics",
    },
    {
      id: 3,
      title: "Educational Campus",
      category: "Educational",
      location: "Delhi",
      year: "2023",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
      description: "Innovative learning spaces designed for the future",
    },
    {
      id: 4,
      title: "Urban Landscape Design",
      category: "Landscape",
      location: "NCR",
      year: "2023",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      description: "Sustainable landscape architecture for urban development",
    },
    {
      id: 5,
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Gurgaon",
      year: "2023",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop",
      description: "State-of-the-art office building with green initiatives",
    },
    {
      id: 6,
      title: "Contemporary Residence",
      category: "Residential",
      location: "Delhi",
      year: "2024",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
      description: "Minimalist design with maximum functionality",
    },
    {
      id: 7,
      title: "Educational Library",
      category: "Educational",
      location: "Karol Bagh",
      year: "2022",
      image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&h=600&fit=crop",
      description: "Modern library space promoting learning and collaboration",
    },
    {
      id: 8,
      title: "Garden Landscape",
      category: "Landscape",
      location: "Delhi NCR",
      year: "2022",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop",
      description: "Serene outdoor space with native plantings",
    },
  ];

  const filteredProjects = filter === "All"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <GridPattern
          width={50}
          height={50}
          className="absolute inset-0 opacity-30"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-gray-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-gray-50 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setFilter(category)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  filter === category
                    ? "bg-accent text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-primary hover:text-accent"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="text-sm font-medium mb-2">{project.description}</p>
                      <div className="flex flex-wrap gap-2 text-xs">
                        <span className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded">
                          <MapPin size={12} />
                          {project.location}
                        </span>
                        <span className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded">
                          <Calendar size={12} />
                          {project.year}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="mt-4">
                  <h3 className="text-xl font-heading font-bold text-gray-900 mb-2">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2">
                    <Tag size={16} className="text-accent" />
                    <span className="text-sm text-gray-600">{project.category}</span>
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
              <p className="text-xl text-gray-600">No projects found in this category.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary-dark to-accent text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Ready to Create Something Amazing?
            </h2>
            <p className="text-xl opacity-90 mb-8 max-w-2xl mx-auto">
              Let's work together to bring your vision to life
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-accent px-8 py-4 rounded-md text-lg font-medium hover:bg-gray-100 transition-colors duration-300 shadow-lg"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
