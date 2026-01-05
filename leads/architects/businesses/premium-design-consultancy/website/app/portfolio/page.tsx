"use client";
import { motion } from "framer-motion";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AnimatedGrid } from "@/components/ui/animated-grid";
import { ExternalLink, Calendar, MapPin } from "lucide-react";
import Image from "next/image";

const categories = ["All", "Educational", "Commercial", "Healthcare", "Heritage"];

const projects = [
  {
    id: 1,
    title: "Modern Educational Campus",
    category: "Educational",
    description: "A contemporary educational facility designed to foster innovation and collaborative learning",
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&h=600&fit=crop",
    year: "2024",
    location: "Delhi NCR",
  },
  {
    id: 2,
    title: "Corporate Excellence Center",
    category: "Commercial",
    description: "Modern commercial space with sustainable design principles and brand identity integration",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    year: "2024",
    location: "Vasant Vihar",
  },
  {
    id: 3,
    title: "Healthcare Innovation Hub",
    category: "Healthcare",
    description: "Patient-centered healthcare facility designed for healing and comfort with modern amenities",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    year: "2023",
    location: "Delhi",
  },
  {
    id: 4,
    title: "Heritage Restoration Project",
    category: "Heritage",
    description: "Careful restoration of historical building while adapting it for modern use",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800&h=600&fit=crop",
    year: "2023",
    location: "Old Delhi",
  },
  {
    id: 5,
    title: "Tech Campus Innovation",
    category: "Educational",
    description: "State-of-the-art technology campus designed for the future of learning",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    year: "2024",
    location: "Gurgaon",
  },
  {
    id: 6,
    title: "Retail Excellence Plaza",
    category: "Commercial",
    description: "Innovative retail space that enhances customer experience and brand visibility",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    year: "2023",
    location: "Delhi NCR",
  },
  {
    id: 7,
    title: "Wellness Medical Center",
    category: "Healthcare",
    description: "Comprehensive medical facility focused on patient wellness and recovery",
    image: "https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=800&h=600&fit=crop",
    year: "2024",
    location: "Vasant Vihar",
  },
  {
    id: 8,
    title: "Cultural Heritage Museum",
    category: "Heritage",
    description: "Adaptive reuse of heritage structure transformed into a modern museum space",
    image: "https://images.unsplash.com/photo-1582555172866-f73bb12a2ab3?w=800&h=600&fit=crop",
    year: "2023",
    location: "Central Delhi",
  },
  {
    id: 9,
    title: "International School",
    category: "Educational",
    description: "World-class educational facility with sustainable design and modern amenities",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&h=600&fit=crop",
    year: "2024",
    location: "South Delhi",
  },
];

export default function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  return (
    <main className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="min-h-[60vh] flex items-center justify-center relative overflow-hidden pt-20">
        <AnimatedGrid className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white"></div>
        </AnimatedGrid>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-fraunces text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-amaranth via-amaranth-dark to-amaranth bg-clip-text text-transparent">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-amaranth text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gradient-to-b from-white to-amaranth-50/30">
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
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -10 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-amaranth/10"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-amaranth/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-6">
                    <motion.div
                      initial={{ y: 20, opacity: 0 }}
                      whileHover={{ y: 0, opacity: 1 }}
                      className="flex items-center space-x-2 text-white"
                    >
                      <span className="font-semibold">View Details</span>
                      <ExternalLink className="w-5 h-5" />
                    </motion.div>
                  </div>
                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full">
                    <span className="text-sm font-semibold text-amaranth">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-fraunces text-2xl font-bold mb-3 text-gray-900 group-hover:text-amaranth transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Meta Information */}
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{project.location}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* No results message */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-2xl text-gray-500">No projects found in this category</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="font-fraunces text-4xl md:text-5xl font-bold mb-4 text-gray-900">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-gray-600">
              Delivering excellence across diverse architectural domains
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "114+", label: "Completed Projects", color: "amaranth" },
              { value: "40+", label: "Awards Won", color: "amaranth-dark" },
              { value: "95%", label: "Client Satisfaction", color: "amaranth-light" },
              { value: "19", label: "Years Experience", color: "amaranth" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center bg-gradient-to-br from-amaranth-50 to-white p-8 rounded-2xl shadow-lg"
              >
                <div className="font-fraunces text-5xl md:text-6xl font-bold text-amaranth mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
