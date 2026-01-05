"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Calendar, Square } from "lucide-react";

export default function PortfolioPage() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = [
    { id: "all", label: "All Projects" },
    { id: "residential", label: "Residential" },
    { id: "commercial", label: "Commercial" },
    { id: "institutional", label: "Institutional" },
  ];

  const projects = [
    {
      id: 1,
      title: "Modern Villa Residence",
      category: "residential",
      location: "Rohini Sector 7",
      year: "2023",
      area: "4,500 sq.ft",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      description: "Contemporary villa featuring open-plan living and sustainable design elements.",
    },
    {
      id: 2,
      title: "Corporate Office Tower",
      category: "commercial",
      location: "Rohini Sector 3",
      year: "2023",
      area: "25,000 sq.ft",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80",
      description: "State-of-the-art office building with modern amenities and green features.",
    },
    {
      id: 3,
      title: "International School Campus",
      category: "institutional",
      location: "Rohini Sector 16",
      year: "2022",
      area: "45,000 sq.ft",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
      description: "Comprehensive educational facility designed for modern learning experiences.",
    },
    {
      id: 4,
      title: "Luxury Apartment Complex",
      category: "residential",
      location: "Rohini Sector 11",
      year: "2022",
      area: "35,000 sq.ft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=800&q=80",
      description: "High-end residential complex with premium amenities and thoughtful design.",
    },
    {
      id: 5,
      title: "Boutique Hotel",
      category: "commercial",
      location: "Delhi NCR",
      year: "2021",
      area: "18,000 sq.ft",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      description: "Contemporary hospitality design creating memorable guest experiences.",
    },
    {
      id: 6,
      title: "Community Center",
      category: "institutional",
      location: "Rohini Sector 9",
      year: "2021",
      area: "12,000 sq.ft",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      description: "Multipurpose community facility serving the local neighborhood.",
    },
    {
      id: 7,
      title: "Penthouse Renovation",
      category: "residential",
      location: "Rohini Sector 14",
      year: "2021",
      area: "6,000 sq.ft",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      description: "Luxury penthouse transformation with panoramic city views.",
    },
    {
      id: 8,
      title: "Retail Plaza",
      category: "commercial",
      location: "Rohini Sector 8",
      year: "2020",
      area: "22,000 sq.ft",
      image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&w=800&q=80",
      description: "Modern shopping complex with innovative retail spaces.",
    },
    {
      id: 9,
      title: "Private Clinic",
      category: "institutional",
      location: "Rohini Sector 5",
      year: "2020",
      area: "8,000 sq.ft",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
      description: "Healthcare facility designed for patient comfort and operational efficiency.",
    },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-dark mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-dark/70 font-body">
              Explore our collection of exceptional architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-ivory sticky top-20 z-40 border-b border-dark/10">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`px-6 py-3 rounded-full font-body font-semibold transition-all duration-300 ${
                  activeFilter === filter.id
                    ? "bg-dark text-cream"
                    : "bg-cream text-dark hover:bg-dark/10"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-ivory">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-cream rounded-lg overflow-hidden border border-dark/10 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-dark text-cream px-3 py-1 rounded-full text-sm font-body font-semibold">
                    {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-2xl font-heading font-bold text-dark mb-3 group-hover:text-dark/80 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-dark/70 font-body mb-4 text-sm leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2">
                    <div className="flex items-center text-dark/60 text-sm font-body">
                      <MapPin size={16} className="mr-2" />
                      {project.location}
                    </div>
                    <div className="flex items-center text-dark/60 text-sm font-body">
                      <Calendar size={16} className="mr-2" />
                      {project.year}
                    </div>
                    <div className="flex items-center text-dark/60 text-sm font-body">
                      <Square size={16} className="mr-2" />
                      {project.area}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-cream">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-dark mb-4">
              Our Impact
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { number: "53+", label: "Projects Completed" },
              { number: "21", label: "Residential" },
              { number: "15", label: "Commercial" },
              { number: "10", label: "Institutional" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center bg-ivory p-6 rounded-lg border border-dark/10"
              >
                <div className="text-4xl md:text-5xl font-heading font-bold text-dark mb-2">
                  {stat.number}
                </div>
                <div className="text-dark/60 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-dark text-cream">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold mb-6">
              Let's Create Your Next Project
            </h2>
            <p className="text-xl text-cream/70 font-body mb-8 max-w-2xl mx-auto">
              Ready to bring your architectural vision to life? Contact us to discuss your project.
            </p>
            <Link
              href="/contact"
              className="bg-cream text-dark px-10 py-5 rounded-md font-body font-semibold hover:bg-cream/90 transition-all duration-300 inline-block text-lg"
            >
              Start Your Project
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
