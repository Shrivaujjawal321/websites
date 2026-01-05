"use client";

import { motion } from "framer-motion";
import { Calendar, MapPin, Tag } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Modern Educational Campus",
    category: "Educational Spaces",
    location: "Dwarka, Delhi",
    year: "2024",
    description:
      "A state-of-the-art educational facility designed to inspire learning through innovative spatial design and sustainable architecture.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop",
  },
  {
    title: "Luxury Villa Residence",
    category: "Residential Design",
    location: "Delhi NCR",
    year: "2024",
    description:
      "Contemporary luxury home featuring open-plan living spaces, natural materials, and seamless indoor-outdoor integration.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&auto=format&fit=crop",
  },
  {
    title: "Urban Mixed-Use Development",
    category: "Urban Planning",
    location: "Dwarka Sector",
    year: "2023",
    description:
      "Comprehensive urban development project combining residential, commercial, and public spaces in a sustainable framework.",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&auto=format&fit=crop",
  },
  {
    title: "Heritage Park Restoration",
    category: "Landscape Architecture",
    location: "Central Delhi",
    year: "2023",
    description:
      "Sensitive restoration and enhancement of a historic park, balancing conservation with modern amenities.",
    image: "https://images.unsplash.com/photo-1519331379826-f10be5486c6f?w=800&auto=format&fit=crop",
  },
  {
    title: "Smart School Complex",
    category: "Educational Spaces",
    location: "Dwarka",
    year: "2023",
    description:
      "Future-ready educational environment with flexible learning spaces and integrated technology infrastructure.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&auto=format&fit=crop",
  },
  {
    title: "Contemporary Family Home",
    category: "Residential Design",
    location: "Delhi NCR",
    year: "2022",
    description:
      "Minimalist residential design emphasizing natural light, efficient space planning, and sustainable materials.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&auto=format&fit=crop",
  },
];

export default function PortfolioPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center justify-center bg-gradient-to-br from-vermillion-600 to-vermillion-800 text-white">
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold font-serif mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl max-w-3xl mx-auto opacity-90"
          >
            Explore our portfolio of award-winning architectural designs
          </motion.p>
        </div>
        <div className="absolute inset-0 bg-black/10" />
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-vermillion-100 text-vermillion-700 rounded-full text-xs font-semibold">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold font-serif mb-3 text-gray-900 group-hover:text-vermillion-600 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-gray-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="flex flex-col gap-2 text-sm text-gray-500">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-vermillion-600" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-vermillion-600" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-vermillion-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300 pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-4 text-gray-900">
              Our Impact
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { number: "120+", label: "Projects Completed" },
              { number: "95%", label: "Client Satisfaction" },
              { number: "9", label: "Years of Excellence" },
              { number: "8", label: "Expert Team Members" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center p-8 rounded-lg bg-white shadow-lg"
              >
                <div className="text-5xl font-bold font-serif text-vermillion-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-700 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-vermillion-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-serif mb-6">
              Let's Create Something Amazing
            </h2>
            <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
              Ready to start your project? We'd love to hear from you
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-vermillion-600 rounded-md hover:bg-gray-100 transition-colors font-semibold text-lg"
            >
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
