"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Portfolio() {
  const [filter, setFilter] = useState("all");

  const categories = [
    { id: "all", label: "All Projects" },
    { id: "commercial", label: "Commercial" },
    { id: "sustainable", label: "Sustainable" },
    { id: "hospitality", label: "Hospitality" },
    { id: "residential", label: "Residential" },
  ];

  const projects = [
    {
      id: 1,
      title: "Modern Commercial Plaza",
      category: "commercial",
      location: "Connaught Place, Delhi",
      area: "15,000 sq.ft",
      year: "2023",
      description: "A contemporary commercial space featuring open layouts and sustainable materials.",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      id: 2,
      title: "Sustainable Office Complex",
      category: "sustainable",
      location: "Delhi NCR",
      area: "25,000 sq.ft",
      year: "2023",
      description: "LEED-certified office building with solar panels and rainwater harvesting.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      id: 3,
      title: "Luxury Boutique Hotel",
      category: "hospitality",
      location: "Central Delhi",
      area: "30,000 sq.ft",
      year: "2022",
      description: "A 50-room boutique hotel blending modern luxury with traditional aesthetics.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
    {
      id: 4,
      title: "Corporate Headquarters",
      category: "commercial",
      location: "Connaught Place, Delhi",
      area: "40,000 sq.ft",
      year: "2022",
      description: "State-of-the-art corporate office with collaborative workspaces.",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    },
    {
      id: 5,
      title: "Green Residential Complex",
      category: "sustainable",
      location: "Delhi NCR",
      area: "50,000 sq.ft",
      year: "2021",
      description: "Eco-friendly residential development with extensive green spaces.",
      image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80",
    },
    {
      id: 6,
      title: "Contemporary Villa",
      category: "residential",
      location: "South Delhi",
      area: "8,000 sq.ft",
      year: "2021",
      description: "Modern villa with minimalist design and panoramic views.",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    },
    {
      id: 7,
      title: "Luxury Resort & Spa",
      category: "hospitality",
      location: "Outskirts of Delhi",
      area: "60,000 sq.ft",
      year: "2020",
      description: "Premium resort featuring wellness facilities and nature integration.",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800&q=80",
    },
    {
      id: 8,
      title: "Tech Campus",
      category: "commercial",
      location: "Gurgaon",
      area: "75,000 sq.ft",
      year: "2020",
      description: "Innovative technology campus with flexible workspaces.",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
    },
    {
      id: 9,
      title: "Heritage Restoration",
      category: "residential",
      location: "Old Delhi",
      area: "12,000 sq.ft",
      year: "2019",
      description: "Careful restoration of a heritage property with modern amenities.",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    },
    {
      id: 10,
      title: "Zero Energy Building",
      category: "sustainable",
      location: "Noida",
      area: "20,000 sq.ft",
      year: "2019",
      description: "Net-zero energy building with advanced sustainable technologies.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    },
    {
      id: 11,
      title: "Urban Penthouse",
      category: "residential",
      location: "Central Delhi",
      area: "6,000 sq.ft",
      year: "2018",
      description: "Sophisticated penthouse with rooftop garden and city views.",
      image: "https://images.unsplash.com/photo-1600607687644-aac4c3eac7f4?w=800&q=80",
    },
    {
      id: 12,
      title: "Café & Co-working Space",
      category: "hospitality",
      location: "Connaught Place, Delhi",
      area: "10,000 sq.ft",
      year: "2018",
      description: "Hybrid space combining specialty coffee shop with flexible workstations.",
      image: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?w=800&q=80",
    },
  ];

  const filteredProjects =
    filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-b from-primary/5 to-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold font-heading mb-6 text-primary-foreground">
              Our Portfolio
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 font-body leading-relaxed">
              Explore our collection of architectural excellence across 68+ completed projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b border-primary/10 sticky top-20 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setFilter(category.id)}
                className={`px-6 py-2 rounded-full font-body font-semibold transition-all ${
                  filter === category.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-primary/10 text-primary-foreground hover:bg-primary/20"
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Image */}
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-body font-semibold">
                    {project.year}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="mb-2">
                    <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-body font-semibold uppercase">
                      {categories.find((c) => c.id === project.category)?.label}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-heading mb-3 text-primary-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 font-body mb-4 leading-relaxed">{project.description}</p>

                  <div className="space-y-2 text-sm font-body text-gray-600">
                    <div className="flex items-center">
                      <MapPin size={16} className="mr-2 text-primary" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="font-semibold mr-2">Area:</span>
                      <span>{project.area}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600 font-body">No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-b from-white to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "68+", label: "Completed Projects" },
              { value: "336,290", label: "Total Area (sq.ft)" },
              { value: "21+", label: "Years Experience" },
              { value: "4", label: "Industry Awards" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-bold font-heading text-primary mb-2">{stat.value}</div>
                <div className="text-gray-600 font-body">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-[#1a1a1a] text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-6">
              Let's Create Your Next Project
            </h2>
            <p className="text-xl font-body mb-8 text-gray-300">
              Ready to add your project to our portfolio of excellence?
            </p>
            <Link
              href="/contact"
              className="bg-primary text-primary-foreground px-8 py-4 rounded-md font-body font-semibold hover:bg-primary-dusty transition-colors inline-flex items-center"
            >
              Start Your Project
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
