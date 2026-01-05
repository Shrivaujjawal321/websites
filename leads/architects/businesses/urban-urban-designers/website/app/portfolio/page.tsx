"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Building2, Landmark, Store, Home, X } from "lucide-react";

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Modern Urban Complex",
      category: "commercial",
      year: "2024",
      location: "Greater Kailash, Delhi",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      description: "A stunning commercial development featuring sustainable design and modern aesthetics.",
      features: ["Sustainable Design", "LEED Certified", "Smart Building Systems"],
    },
    {
      id: 2,
      title: "Heritage Villa Restoration",
      category: "heritage",
      year: "2024",
      location: "South Delhi",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      description: "Meticulous restoration of a colonial-era villa while preserving its historical character.",
      features: ["Historical Preservation", "Modern Amenities", "Award Winning"],
    },
    {
      id: 3,
      title: "Luxury Residential Estate",
      category: "residential",
      year: "2023",
      location: "NCR",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      description: "Contemporary luxury home blending comfort with cutting-edge design.",
      features: ["Smart Home Integration", "Eco-Friendly", "Premium Finishes"],
    },
    {
      id: 4,
      title: "Botanical Garden Design",
      category: "landscape",
      year: "2023",
      location: "Delhi NCR",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop",
      description: "Expansive landscape design featuring native flora and sustainable water management.",
      features: ["Native Plants", "Water Efficient", "Public Space"],
    },
    {
      id: 5,
      title: "Retail Flagship Store",
      category: "commercial",
      year: "2023",
      location: "Connaught Place",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
      description: "High-end retail space with innovative brand experience design.",
      features: ["Brand Integration", "Customer Flow Optimization", "Premium Materials"],
    },
    {
      id: 6,
      title: "Cultural Heritage Center",
      category: "heritage",
      year: "2022",
      location: "Old Delhi",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop",
      description: "Adaptive reuse of a historic building into a vibrant cultural center.",
      features: ["Adaptive Reuse", "Community Space", "Heritage Award"],
    },
    {
      id: 7,
      title: "Contemporary Family Home",
      category: "residential",
      year: "2022",
      location: "Greater Kailash",
      image: "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&h=600&fit=crop",
      description: "Minimalist family residence with emphasis on natural light and indoor-outdoor living.",
      features: ["Open Floor Plan", "Natural Light", "Indoor-Outdoor Living"],
    },
    {
      id: 8,
      title: "Urban Park Revitalization",
      category: "landscape",
      year: "2022",
      location: "South Delhi",
      image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&h=600&fit=crop",
      description: "Transformation of an urban park into a community gathering space.",
      features: ["Community Focused", "Sustainable Materials", "Recreational Spaces"],
    },
    {
      id: 9,
      title: "Office Tower Complex",
      category: "commercial",
      year: "2021",
      location: "Cyber City, Gurgaon",
      image: "https://images.unsplash.com/photo-1577495508048-b635879837f1?w=800&h=600&fit=crop",
      description: "State-of-the-art commercial tower with energy-efficient design.",
      features: ["LEED Platinum", "Energy Efficient", "Modern Workplace"],
    },
  ];

  const categories = [
    { id: "all", label: "All Projects", icon: Building2 },
    { id: "commercial", label: "Commercial", icon: Store },
    { id: "residential", label: "Residential", icon: Home },
    { id: "heritage", label: "Heritage", icon: Landmark },
    { id: "landscape", label: "Landscape", icon: Building2 },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="page-transition">
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-pacific-900 via-pacific-800 to-pacific-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-grain"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 font-cinzel">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-pacific-100 max-w-3xl mx-auto font-raleway">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-gray-200 sticky top-20 z-40 backdrop-blur-md bg-white/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <motion.button
                key={category.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setFilter(category.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-raleway font-semibold transition-all duration-300 ${
                  filter === category.id
                    ? "bg-pacific-500 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <category.icon size={20} />
                {category.label}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence>
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  whileHover={{ y: -10 }}
                  onClick={() => setSelectedProject(project)}
                  className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer group"
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={project.image}
                      alt={project.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="text-sm font-raleway">Click to view details</p>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="px-3 py-1 bg-pacific-100 text-pacific-700 rounded-full text-xs font-semibold font-raleway uppercase">
                        {project.category}
                      </span>
                      <span className="text-gray-500 text-sm font-raleway">
                        {project.year}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 font-cinzel">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 font-raleway mb-4">
                      {project.location}
                    </p>
                    <p className="text-gray-700 font-raleway line-clamp-2">
                      {project.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="relative h-96">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  className="object-cover"
                />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors"
                >
                  <X className="w-6 h-6 text-gray-700" />
                </button>
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-4 py-2 bg-pacific-100 text-pacific-700 rounded-full text-sm font-semibold font-raleway uppercase">
                    {selectedProject.category}
                  </span>
                  <span className="text-gray-500 font-raleway">
                    {selectedProject.year}
                  </span>
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-3 font-cinzel">
                  {selectedProject.title}
                </h2>
                <p className="text-xl text-pacific-600 mb-6 font-raleway">
                  {selectedProject.location}
                </p>
                <p className="text-gray-700 text-lg mb-8 font-raleway leading-relaxed">
                  {selectedProject.description}
                </p>
                <h3 className="text-2xl font-bold text-gray-900 mb-4 font-cinzel">
                  Key Features
                </h3>
                <ul className="space-y-2">
                  {selectedProject.features.map((feature: string, idx: number) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-pacific-500 rounded-full"></div>
                      <span className="text-gray-700 font-raleway">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-20 animated-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-cinzel">
              Let&apos;s Create Your Next Project
            </h2>
            <p className="text-xl text-white/90 mb-10 font-raleway">
              Ready to bring your vision to life? Contact us today
            </p>
            <a
              href="/contact"
              className="inline-block bg-white text-pacific-600 hover:bg-gray-100 font-semibold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg hover:shadow-xl font-raleway"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
