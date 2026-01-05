"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { MapPin, Calendar, Tag } from "lucide-react";

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const projects = [
    {
      title: "Urban Oasis Residence",
      category: "residential",
      location: "Karol Bagh, Delhi",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      description: "A modern family home that seamlessly blends contemporary design with traditional warmth.",
      tags: ["Residential", "Modern", "Sustainable"],
    },
    {
      title: "Serenity Gardens",
      category: "landscape",
      location: "Central Delhi",
      year: "2024",
      image: "https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=800&h=600&fit=crop",
      description: "An expansive landscape project creating harmonious outdoor living spaces.",
      tags: ["Landscape", "Gardens", "Outdoor"],
    },
    {
      title: "Heritage Villa Restoration",
      category: "residential",
      location: "South Delhi",
      year: "2023",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop",
      description: "Restoring a colonial-era villa while incorporating modern amenities.",
      tags: ["Residential", "Restoration", "Heritage"],
    },
    {
      title: "Botanical Courtyard",
      category: "landscape",
      location: "Noida",
      year: "2023",
      image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&h=600&fit=crop",
      description: "A therapeutic garden design promoting wellness and tranquility.",
      tags: ["Landscape", "Wellness", "Design"],
    },
    {
      title: "Contemporary Haven",
      category: "residential",
      location: "Gurgaon",
      year: "2023",
      image: "https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=800&h=600&fit=crop",
      description: "Minimalist architecture meets functional living in this urban residence.",
      tags: ["Residential", "Contemporary", "Minimalist"],
    },
    {
      title: "Rooftop Paradise",
      category: "landscape",
      location: "Delhi NCR",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=800&h=600&fit=crop",
      description: "Transforming urban rooftops into lush green sanctuaries.",
      tags: ["Landscape", "Rooftop", "Urban"],
    },
  ];

  const filteredProjects = filter === "all"
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-bistre via-bistre-dark to-bistre-light text-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-bistre-light max-w-3xl mx-auto font-body">
              Explore our collection of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-[#FBF8F3] sticky top-20 z-40 border-b border-bistre/10 backdrop-blur-sm bg-[#FBF8F3]/95">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-center space-x-4">
            {[
              { label: "All Projects", value: "all" },
              { label: "Residential", value: "residential" },
              { label: "Landscape", value: "landscape" },
            ].map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`px-6 py-3 rounded-full font-body transition-all ${
                  filter === item.value
                    ? "bg-bistre text-[#FBF8F3] shadow-lg"
                    : "bg-white text-bistre-dark hover:bg-bistre/10 border border-bistre/20"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bistre-dark/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                <div className="p-6">
                  <h3 className="font-heading text-2xl text-bistre mb-3 group-hover:text-bistre-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-bistre-light font-body mb-4">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-bistre-dark">
                      <MapPin size={16} className="mr-2 text-bistre-accent" />
                      <span className="font-body">{project.location}</span>
                    </div>
                    <div className="flex items-center text-sm text-bistre-dark">
                      <Calendar size={16} className="mr-2 text-bistre-accent" />
                      <span className="font-body">{project.year}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-bistre/10 text-bistre-dark text-xs rounded-full font-body"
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
      <section className="py-20 bg-bistre-dark text-[#FBF8F3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-4xl md:text-5xl mb-4">
              Portfolio Highlights
            </h2>
            <p className="text-bistre-light text-lg font-body">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "29+", label: "Projects Completed" },
              { number: "95%", label: "Client Satisfaction" },
              { number: "15+", label: "Awards & Recognition" },
              { number: "9", label: "Years of Excellence" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-heading text-5xl md:text-6xl mb-2 text-bistre-accent">
                  {stat.number}
                </div>
                <div className="font-body text-bistre-light">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#FBF8F3]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl text-bistre mb-6">
              Inspired by Our Work?
            </h2>
            <p className="text-xl mb-8 text-bistre-light font-body">
              Let's create something extraordinary together
            </p>
            <a
              href="/contact"
              className="inline-block bg-bistre text-[#FBF8F3] px-8 py-4 rounded-full hover:bg-bistre-dark transition-colors font-body text-lg"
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
