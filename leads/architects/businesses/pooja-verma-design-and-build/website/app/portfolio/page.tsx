"use client";

import { motion } from "framer-motion";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { useState } from "react";
import { ExternalLink } from "lucide-react";

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Luxury Resort & Spa",
      category: "hospitality",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
      description: "A boutique resort featuring modern hospitality design with traditional elements",
      year: "2024",
      location: "Goa, India",
    },
    {
      id: 2,
      title: "Urban Garden Landscape",
      category: "landscape",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=600&fit=crop",
      description: "Sustainable landscape architecture transforming urban rooftop spaces",
      year: "2024",
      location: "Delhi NCR",
    },
    {
      id: 3,
      title: "Heritage Hotel Restoration",
      category: "hospitality",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop",
      description: "Preserving history while integrating modern hospitality standards",
      year: "2023",
      location: "Jaipur, Rajasthan",
    },
    {
      id: 4,
      title: "Corporate Park Landscape",
      category: "landscape",
      image: "https://images.unsplash.com/photo-1519455953755-af066f52f1a6?w=800&h=600&fit=crop",
      description: "Green space design for a modern corporate campus",
      year: "2023",
      location: "Gurgaon, Haryana",
    },
    {
      id: 5,
      title: "Boutique Hotel Interior",
      category: "hospitality",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&h=600&fit=crop",
      description: "Contemporary interior design creating unique guest experiences",
      year: "2024",
      location: "Mumbai, Maharashtra",
    },
    {
      id: 6,
      title: "Residential Garden Design",
      category: "landscape",
      image: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=800&h=600&fit=crop",
      description: "Private garden combining aesthetics with functionality",
      year: "2023",
      location: "Delhi NCR",
    },
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "landscape", label: "Landscape" },
    { id: "hospitality", label: "Hospitality" },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-sepia-gradient text-sepia-50 overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.2}
          duration={3}
          className="absolute inset-0 text-sepia-300"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-sepia-100 max-w-3xl mx-auto">
              Explore our collection of award-winning architectural designs and
              completed projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-sepia-100">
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
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  filter === category.id
                    ? "bg-sepia-gradient text-sepia-50 shadow-lg"
                    : "bg-sepia-50 text-sepia-700 hover:bg-sepia-200"
                }`}
              >
                {category.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-sepia-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-sepia-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-sepia-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <button className="bg-sepia-50 text-sepia-900 px-4 py-2 rounded-lg flex items-center gap-2 font-semibold hover:bg-sepia-100 transition-colors">
                      View Details
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-sepia-gradient text-sepia-50 rounded-full text-sm font-semibold">
                      {project.year}
                    </span>
                    <span className="px-3 py-1 bg-sepia-200 text-sepia-800 rounded-full text-sm font-semibold capitalize">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold text-sepia-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sepia-700 mb-4">{project.description}</p>
                  <p className="text-sm text-sepia-600 font-medium">
                    {project.location}
                  </p>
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
              <p className="text-2xl text-sepia-600">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-sepia-gradient text-sepia-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Our Impact in Numbers
            </h2>
            <p className="text-xl text-sepia-100 mb-12 max-w-2xl mx-auto">
              Over two decades of delivering excellence across diverse project
              types
            </p>
            <div className="grid md:grid-cols-4 gap-8">
              <div className="bg-sepia-800/50 backdrop-blur-sm rounded-xl p-8">
                <div className="text-5xl font-bold mb-2">132+</div>
                <div className="text-sepia-200">Projects Completed</div>
              </div>
              <div className="bg-sepia-800/50 backdrop-blur-sm rounded-xl p-8">
                <div className="text-5xl font-bold mb-2">95%</div>
                <div className="text-sepia-200">Client Satisfaction</div>
              </div>
              <div className="bg-sepia-800/50 backdrop-blur-sm rounded-xl p-8">
                <div className="text-5xl font-bold mb-2">23</div>
                <div className="text-sepia-200">Years Experience</div>
              </div>
              <div className="bg-sepia-800/50 backdrop-blur-sm rounded-xl p-8">
                <div className="text-5xl font-bold mb-2">12</div>
                <div className="text-sepia-200">Team Members</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
