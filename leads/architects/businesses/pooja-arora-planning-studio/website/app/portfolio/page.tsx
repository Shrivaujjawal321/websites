"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Award, MapPin, Calendar, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const categories = ["All", "Heritage Conservation", "Hospitality Design", "Healthcare Architecture"];

const projects = [
  {
    title: "Heritage Villa Restoration",
    category: "Heritage Conservation",
    location: "Chanakyapuri, Delhi",
    year: "2024",
    description: "Complete restoration of a 1920s colonial villa, preserving historical elements while introducing modern amenities.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    title: "Boutique Heritage Hotel",
    category: "Hospitality Design",
    location: "New Delhi",
    year: "2024",
    description: "Adaptive reuse of a heritage building into a 25-room boutique hotel with contemporary interiors.",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    title: "Modern Healthcare Facility",
    category: "Healthcare Architecture",
    location: "Gurgaon",
    year: "2023",
    description: "State-of-the-art outpatient clinic with patient-centered design and advanced medical infrastructure.",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    featured: true,
  },
  {
    title: "Historic Bungalow Conservation",
    category: "Heritage Conservation",
    location: "Lutyens Delhi",
    year: "2023",
    description: "Sensitive restoration and conservation of a Grade II listed bungalow from the British era.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    featured: false,
  },
  {
    title: "Wellness Spa Resort",
    category: "Hospitality Design",
    location: "Rajasthan",
    year: "2023",
    description: "Luxury spa and wellness resort integrating traditional Rajasthani architecture with modern amenities.",
    image: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800&h=600&fit=crop",
    featured: false,
  },
  {
    title: "Pediatric Hospital Wing",
    category: "Healthcare Architecture",
    location: "Delhi NCR",
    year: "2022",
    description: "Child-friendly hospital wing with playful design elements and evidence-based healing environments.",
    image: "https://images.unsplash.com/photo-1512678080530-7760d81faba6?w=800&h=600&fit=crop",
    featured: false,
  },
  {
    title: "Museum Restoration Project",
    category: "Heritage Conservation",
    location: "Central Delhi",
    year: "2022",
    description: "Comprehensive restoration of a historic museum building with modern climate control systems.",
    image: "https://images.unsplash.com/photo-1518176258769-f227c798150e?w=800&h=600&fit=crop",
    featured: false,
  },
  {
    title: "Fine Dining Restaurant",
    category: "Hospitality Design",
    location: "South Delhi",
    year: "2022",
    description: "Contemporary fine dining establishment with an open kitchen and sophisticated ambiance.",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop",
    featured: false,
  },
  {
    title: "Medical Research Center",
    category: "Healthcare Architecture",
    location: "Noida",
    year: "2021",
    description: "Advanced research facility with specialized laboratories and collaborative workspaces.",
    image: "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=800&h=600&fit=crop",
    featured: false,
  },
];

export default function PortfolioPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects = selectedCategory === "All"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-carmine-50 via-white to-carmine-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-carmine-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-sans max-w-3xl mx-auto">
              Explore our collection of award-winning architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-2.5 rounded-full font-sans font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? "bg-carmine-800 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-carmine-100 hover:text-carmine-800"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <p className="text-center text-gray-600 font-sans mt-6">
            Showing {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500">
                  {/* Image */}
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-carmine-900 via-carmine-900/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center gap-2 text-sm text-carmine-200 mb-2">
                      <span className="px-2 py-1 bg-carmine-800/80 rounded-full text-xs">
                        {project.category}
                      </span>
                      {project.featured && (
                        <span className="flex items-center gap-1 px-2 py-1 bg-yellow-500/80 text-yellow-900 rounded-full text-xs">
                          <Award className="w-3 h-3" />
                          Featured
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl font-serif font-bold mb-2">
                      {project.title}
                    </h3>
                    <p className="text-carmine-100 text-sm mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between text-sm text-carmine-200">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-carmine-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-serif font-bold text-carmine-800 mb-2">65+</div>
              <div className="text-gray-700 font-sans">Projects Completed</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-serif font-bold text-carmine-800 mb-2">15</div>
              <div className="text-gray-700 font-sans">Awards Won</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-serif font-bold text-carmine-800 mb-2">25</div>
              <div className="text-gray-700 font-sans">Years Experience</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              viewport={{ once: true }}
            >
              <div className="text-5xl font-serif font-bold text-carmine-800 mb-2">95%</div>
              <div className="text-gray-700 font-sans">Client Satisfaction</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-carmine-900 via-carmine-800 to-carmine-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
              Ready to Create Something Exceptional?
            </h2>
            <p className="text-xl text-carmine-100 font-sans mb-12 max-w-2xl mx-auto">
              Let's discuss how we can bring your vision to life with our expertise in architectural design
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-carmine-800 px-8 py-4 rounded-full hover:bg-carmine-50 transition-all duration-300 font-sans font-semibold shadow-xl group"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
