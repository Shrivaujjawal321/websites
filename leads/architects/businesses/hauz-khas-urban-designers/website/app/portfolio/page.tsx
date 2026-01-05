"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Building2, Trees, GraduationCap } from "lucide-react";

const projects = [
  {
    title: "Modern Residential Villa",
    category: "Residential Design",
    location: "Defence Colony, Delhi",
    description: "A contemporary 4-bedroom villa featuring open-plan living spaces, sustainable materials, and seamless indoor-outdoor integration.",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    icon: Building2,
  },
  {
    title: "Urban Garden Sanctuary",
    category: "Landscape Architecture",
    location: "South Delhi",
    description: "Transforming a 2-acre plot into a lush urban garden with native plants, water features, and meditation spaces.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    icon: Trees,
  },
  {
    title: "International School Campus",
    category: "Educational Spaces",
    location: "Gurgaon",
    description: "A modern educational facility designed to inspire learning with flexible classrooms, collaborative spaces, and sustainable design.",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&q=80",
    icon: GraduationCap,
  },
  {
    title: "Heritage Home Restoration",
    category: "Residential Design",
    location: "Old Delhi",
    description: "Sensitive restoration of a 1920s colonial bungalow, preserving historical character while upgrading infrastructure.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80",
    icon: Building2,
  },
  {
    title: "Rooftop Terrace Garden",
    category: "Landscape Architecture",
    location: "Connaught Place",
    description: "Converting a commercial rooftop into a vibrant green space with modular planters and smart irrigation systems.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    icon: Trees,
  },
  {
    title: "Community Learning Center",
    category: "Educational Spaces",
    location: "Noida",
    description: "A multi-purpose learning facility serving the local community with library, computer labs, and workshop spaces.",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80",
    icon: GraduationCap,
  },
];

export default function PortfolioPage() {
  return (
    <main className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-heading text-4xl md:text-6xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="font-body text-xl text-white/90">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="font-body text-lg text-burgundy-800/90 max-w-3xl mx-auto">
              With 101+ completed projects spanning 93,128 sq.ft, our portfolio demonstrates our commitment to design excellence, functional innovation, and client satisfaction across diverse project types.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-burgundy-900/40 group-hover:bg-burgundy-900/60 transition-colors duration-300" />
                  <div className="absolute top-4 right-4">
                    <project.icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center mb-2">
                    <span className="inline-block px-3 py-1 bg-burgundy-900 text-white text-xs font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-burgundy-900 mb-2">
                    {project.title}
                  </h3>
                  <p className="font-body text-sm text-burgundy-800/60 mb-3">
                    {project.location}
                  </p>
                  <p className="font-body text-burgundy-800/90 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-burgundy-900 mb-4">
              By the Numbers
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "101+", label: "Projects Completed" },
              { value: "93,128", label: "Square Feet Designed" },
              { value: "22", label: "Years of Excellence" },
              { value: "4", label: "Expert Professionals" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="font-heading text-4xl md:text-5xl font-bold text-burgundy-900 mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-burgundy-800/80">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories */}
      <section className="py-20 bg-light">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-burgundy-900 mb-4">
              Project Breakdown
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                title: "Residential",
                count: "40 Projects",
                description: "Custom homes, villas, apartments, and residential complexes",
                icon: Building2,
              },
              {
                title: "Commercial",
                count: "30 Projects",
                description: "Office spaces, retail environments, and mixed-use developments",
                icon: Building2,
              },
              {
                title: "Institutional",
                count: "20 Projects",
                description: "Schools, community centers, and public facilities",
                icon: GraduationCap,
              },
            ].map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg shadow-md text-center"
              >
                <category.icon className="w-12 h-12 text-burgundy-900 mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold text-burgundy-900 mb-2">
                  {category.title}
                </h3>
                <p className="font-body text-lg text-burgundy-900 font-semibold mb-3">
                  {category.count}
                </p>
                <p className="font-body text-burgundy-800/80">
                  {category.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-burgundy-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Let&apos;s create something exceptional together. Get in touch to discuss your vision.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-light text-burgundy-900 font-semibold rounded-lg hover:bg-light-hover transition duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
