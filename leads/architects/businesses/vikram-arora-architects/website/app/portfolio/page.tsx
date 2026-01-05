"use client";

import { motion } from "framer-motion";
import { Boxes } from "@/components/ui/background-boxes";
import Link from "next/link";
import { ArrowRight, MapPin, Calendar, Square } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Luxury Hotel Renovation",
      category: "Hospitality Design",
      location: "Paschim Vihar, Delhi",
      year: "2023",
      area: "15,000 sq.ft",
      description:
        "Complete renovation of a luxury hotel featuring modern amenities while preserving architectural heritage.",
    },
    {
      title: "International School Campus",
      category: "Educational Spaces",
      location: "Delhi NCR",
      year: "2022",
      area: "45,000 sq.ft",
      description:
        "State-of-the-art educational facility designed to inspire learning and creativity.",
    },
    {
      title: "Green Office Complex",
      category: "Sustainable Architecture",
      location: "Paschim Vihar, Delhi",
      year: "2023",
      area: "30,000 sq.ft",
      description:
        "LEED-certified office building showcasing sustainable design principles.",
    },
    {
      title: "Medical Center",
      category: "Healthcare Architecture",
      location: "Delhi NCR",
      year: "2022",
      area: "20,000 sq.ft",
      description:
        "Modern healthcare facility designed for optimal patient care and staff efficiency.",
    },
    {
      title: "Boutique Hotel",
      category: "Hospitality Design",
      location: "Paschim Vihar, Delhi",
      year: "2021",
      area: "12,000 sq.ft",
      description:
        "Intimate boutique hotel blending contemporary design with local cultural elements.",
    },
    {
      title: "University Library",
      category: "Educational Spaces",
      location: "Delhi NCR",
      year: "2021",
      area: "35,000 sq.ft",
      description:
        "Innovative learning space designed to accommodate traditional and digital resources.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] overflow-hidden bg-feldgrau-900 flex items-center">
        <div className="absolute inset-0 w-full h-full bg-feldgrau-900 z-20 [mask-image:radial-gradient(transparent,white)] pointer-events-none" />
        <Boxes className="opacity-20" />
        <div className="relative z-30 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display text-white mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-feldgrau-200 max-w-3xl">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="mb-16"
          >
            <p className="text-lg text-feldgrau-700 max-w-4xl">
              With 119+ completed projects spanning 410,236 sq.ft across
              residential, commercial, and institutional sectors, our portfolio
              demonstrates our commitment to design excellence and functional
              innovation. Each project represents a unique collaboration with our
              clients to create spaces that inspire and endure.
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
                className="group bg-feldgrau-50 rounded-lg overflow-hidden border border-feldgrau-200 hover:border-feldgrau-400 transition-all hover:shadow-lg"
              >
                {/* Image Placeholder */}
                <div className="aspect-[4/3] bg-gradient-to-br from-feldgrau-300 to-feldgrau-500 relative overflow-hidden">
                  <div className="absolute inset-0 bg-feldgrau-900/10 group-hover:bg-feldgrau-900/0 transition-all" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-feldgrau-900 text-sm font-medium rounded">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-display text-feldgrau-900 mb-3 group-hover:text-feldgrau-700 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-feldgrau-600 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-feldgrau-600">
                      <MapPin size={16} className="flex-shrink-0" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-feldgrau-600">
                      <Calendar size={16} className="flex-shrink-0" />
                      <span>{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-feldgrau-600">
                      <Square size={16} className="flex-shrink-0" />
                      <span>{project.area}</span>
                    </div>
                  </div>

                  <button className="text-feldgrau-700 font-medium inline-flex items-center gap-2 hover:gap-3 transition-all">
                    View Project
                    <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-feldgrau-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
              Our Impact
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: "Total Projects", value: "119+" },
              { label: "Residential", value: "47" },
              { label: "Commercial", value: "35" },
              { label: "Institutional", value: "23" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl md:text-6xl font-display text-feldgrau-300 mb-2">
                  {stat.value}
                </div>
                <p className="text-feldgrau-200">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-24 bg-feldgrau-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-display text-feldgrau-900 mb-6">
              Project Categories
            </h2>
            <p className="text-xl text-feldgrau-600 max-w-3xl mx-auto">
              Our diverse portfolio spans multiple sectors
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Hospitality Design",
              "Educational Spaces",
              "Sustainable Architecture",
              "Healthcare Architecture",
            ].map((category, index) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg border border-feldgrau-200 hover:border-feldgrau-400 transition-all text-center"
              >
                <h3 className="text-xl font-display text-feldgrau-900">
                  {category}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-feldgrau-800">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-display text-white mb-6">
              Let's Create Your Next Project
            </h2>
            <p className="text-xl text-feldgrau-200 mb-8 max-w-2xl mx-auto">
              Ready to bring your vision to life? Contact us to discuss your
              project.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-feldgrau-900 font-sans font-medium rounded hover:bg-feldgrau-100 transition-all"
            >
              Start Your Project
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
