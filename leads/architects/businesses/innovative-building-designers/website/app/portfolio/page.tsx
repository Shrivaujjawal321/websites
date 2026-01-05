"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Square } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    name: "Green Valley Residences",
    category: "Sustainable Architecture",
    location: "Paschim Vihar, Delhi",
    year: "2023",
    area: "8,500 sq.ft",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    description: "A modern sustainable residential complex incorporating green design principles and energy-efficient systems.",
  },
  {
    name: "Metro Healthcare Center",
    category: "Healthcare Architecture",
    location: "Rajouri Garden, Delhi",
    year: "2022",
    area: "12,000 sq.ft",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80",
    description: "State-of-the-art healthcare facility designed for patient comfort and operational efficiency.",
  },
  {
    name: "Heritage Villa Restoration",
    category: "Heritage Conservation",
    location: "Civil Lines, Delhi",
    year: "2021",
    area: "6,200 sq.ft",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    description: "Careful restoration and adaptation of a colonial-era villa for contemporary family living.",
  },
  {
    name: "Skyline Apartments",
    category: "Residential Design",
    location: "Dwarka, Delhi",
    year: "2023",
    area: "25,000 sq.ft",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    description: "Contemporary apartment complex with modern amenities and thoughtful spatial planning.",
  },
  {
    name: "Eco Office Park",
    category: "Sustainable Architecture",
    location: "Gurugram, Haryana",
    year: "2022",
    area: "45,000 sq.ft",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    description: "LEED-certified office complex with innovative sustainable design features.",
  },
  {
    name: "Wellness Clinic",
    category: "Healthcare Architecture",
    location: "Paschim Vihar, Delhi",
    year: "2021",
    area: "4,800 sq.ft",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80",
    description: "Holistic wellness clinic designed to promote healing and tranquility.",
  },
  {
    name: "Luxury Villa",
    category: "Residential Design",
    location: "Vasant Kunj, Delhi",
    year: "2023",
    area: "9,500 sq.ft",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    description: "Bespoke luxury villa with contemporary design and premium finishes.",
  },
  {
    name: "Cultural Heritage Museum",
    category: "Heritage Conservation",
    location: "Old Delhi",
    year: "2020",
    area: "15,000 sq.ft",
    image: "https://images.unsplash.com/photo-1568667256549-094345857637?w=800&q=80",
    description: "Adaptive reuse of historic building as a cultural museum preserving architectural legacy.",
  },
];

export default function Portfolio() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-cerise-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-heading text-cherry-700 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 font-body mb-4">
              Explore our recent projects showcasing innovation and excellence
            </p>
            <p className="text-lg text-gray-600 font-body">
              Each project represents our commitment to design excellence, functional innovation, and client satisfaction. From sustainable residential complexes to heritage conservation, our diverse portfolio demonstrates our versatility and expertise.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-2xl shadow-lg overflow-hidden border border-cerise-100 hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.name}
                    width={800}
                    height={600}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-cerise-600 text-white px-3 py-1 rounded-full text-sm font-semibold font-body">
                    {project.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold font-heading text-cherry-700 mb-3 group-hover:text-cerise-600 transition-colors">
                    {project.name}
                  </h3>
                  <p className="text-gray-600 font-body mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-body">
                      <MapPin size={16} className="text-cerise-600" />
                      {project.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-body">
                      <Calendar size={16} className="text-cerise-600" />
                      {project.year}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500 font-body">
                      <Square size={16} className="text-cerise-600" />
                      {project.area}
                    </div>
                  </div>
                  <button className="text-cerise-600 font-semibold font-body hover:text-cherry-700 transition-colors flex items-center gap-2 group">
                    View Project
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-cerise-50">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-bold font-heading text-cherry-700 mb-12 text-center">
              Our Impact
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { number: "147+", label: "Projects Completed" },
                { number: "306,776", label: "sq.ft Designed" },
                { number: "15", label: "Years Experience" },
                { number: "2", label: "Industry Awards" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center bg-white p-6 rounded-xl shadow-lg"
                >
                  <div className="text-4xl md:text-5xl font-bold font-heading text-cerise-600 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-600 font-body">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-cerise-600 to-cherry-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-heading mb-4">
              Let's Create Your Next Landmark
            </h2>
            <p className="text-xl font-body mb-8 max-w-2xl mx-auto">
              Ready to transform your vision into an architectural masterpiece? Let's discuss your project.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-white text-cerise-600 px-8 py-4 rounded-full font-semibold font-body text-lg hover:bg-cerise-50 transition-all shadow-lg hover:shadow-xl"
            >
              Start Your Project
              <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
