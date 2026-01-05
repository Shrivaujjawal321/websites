"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Building2, Home, Users, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Modern Urban Complex",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      description: "Contemporary commercial space with sustainable design",
      year: "2024",
      area: "15,000 sq.ft"
    },
    {
      id: 2,
      title: "Luxury Villa Residence",
      category: "residential",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      description: "Elegant family home blending comfort with luxury",
      year: "2024",
      area: "8,500 sq.ft"
    },
    {
      id: 3,
      title: "Educational Campus",
      category: "institutional",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
      description: "Innovative learning environment for future generations",
      year: "2023",
      area: "45,000 sq.ft"
    },
    {
      id: 4,
      title: "Corporate Office Tower",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
      description: "State-of-the-art workspace fostering collaboration",
      year: "2023",
      area: "25,000 sq.ft"
    },
    {
      id: 5,
      title: "Boutique Apartments",
      category: "residential",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      description: "Premium urban living spaces with modern amenities",
      year: "2024",
      area: "32,000 sq.ft"
    },
    {
      id: 6,
      title: "Community Center",
      category: "institutional",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop",
      description: "Vibrant hub for community engagement and activities",
      year: "2023",
      area: "12,000 sq.ft"
    },
    {
      id: 7,
      title: "Retail Plaza",
      category: "commercial",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
      description: "Modern shopping destination with integrated design",
      year: "2022",
      area: "18,000 sq.ft"
    },
    {
      id: 8,
      title: "Heritage Restoration",
      category: "residential",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      description: "Preserving history while adding modern comfort",
      year: "2022",
      area: "6,500 sq.ft"
    },
    {
      id: 9,
      title: "Research Facility",
      category: "institutional",
      image: "https://images.unsplash.com/photo-1582407947304-fd86f028f716?w=800&h=600&fit=crop",
      description: "Advanced research center with flexible workspaces",
      year: "2023",
      area: "28,000 sq.ft"
    }
  ];

  const categories = [
    { name: "all", label: "All Projects", icon: Building2 },
    { name: "residential", label: "Residential", icon: Home },
    { name: "commercial", label: "Commercial", icon: TrendingUp },
    { name: "institutional", label: "Institutional", icon: Users },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(project => project.category === filter);

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-teal-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-6xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="font-body text-xl md:text-2xl text-teal-100 max-w-3xl mx-auto">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-12 bg-white sticky top-20 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setFilter(category.name)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-body font-semibold transition-all duration-300 ${
                  filter === category.name
                    ? "bg-primary text-white shadow-lg"
                    : "bg-teal-50 text-primary hover:bg-teal-100"
                }`}
              >
                <category.icon className="w-5 h-5" />
                <span>{category.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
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
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-white rounded-lg shadow-xl overflow-hidden group hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-block px-3 py-1 bg-teal-100 text-primary text-sm font-semibold rounded-full">
                      {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                    </span>
                    <span className="text-gray-500 text-sm font-body">{project.year}</span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-primary mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-gray-600 mb-4">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <span className="text-sm text-gray-500 font-body">
                      Area: {project.area}
                    </span>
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
              <p className="font-body text-xl text-gray-600">
                No projects found in this category.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-heading text-5xl font-bold mb-2">141+</h3>
              <p className="font-body text-teal-100">Total Projects</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="font-heading text-5xl font-bold mb-2">56</h3>
              <p className="font-body text-teal-100">Residential</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="font-heading text-5xl font-bold mb-2">42</h3>
              <p className="font-body text-teal-100">Commercial</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="font-heading text-5xl font-bold mb-2">28</h3>
              <p className="font-body text-teal-100">Institutional</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-4xl md:text-5xl font-bold text-primary mb-6"
          >
            Ready to Create Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-body text-xl text-gray-600 mb-8"
          >
            Let's discuss how we can bring your vision to life
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="bg-primary text-white px-8 py-4 rounded-lg font-body font-semibold text-lg hover:bg-primary-dark transition-all duration-300 shadow-xl hover:shadow-2xl inline-block"
            >
              Start Your Project
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
