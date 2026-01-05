"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

const projects = [
  {
    title: "Commercial Excellence",
    category: "Commercial",
    year: "2024",
    description:
      "Modern commercial space with sustainable design principles and innovative workplace solutions.",
  },
  {
    title: "Residential Harmony",
    category: "Residential",
    year: "2024",
    description:
      "Luxurious family home blending comfort with elegance and contemporary aesthetics.",
  },
  {
    title: "Urban Innovation",
    category: "Mixed Use",
    year: "2023",
    description:
      "Contemporary urban development with smart integration and community-focused design.",
  },
  {
    title: "Heritage Restoration",
    category: "Conservation",
    year: "2023",
    description:
      "Thoughtful restoration preserving historical significance while modernizing functionality.",
  },
  {
    title: "Educational Campus",
    category: "Educational",
    year: "2023",
    description:
      "Modern learning environment designed to inspire creativity and collaborative education.",
  },
  {
    title: "Boutique Hotel",
    category: "Hospitality",
    year: "2022",
    description:
      "Luxury hospitality experience with distinctive character and guest-centric design.",
  },
];

export default function Portfolio() {
  return (
    <>
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-oxblood-950 via-burgundy-900 to-oxblood-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-black text-white mb-6">
              Our Portfolio
            </h1>
            <p className="font-body text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
              Explore our portfolio of award-winning architectural designs
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden border-4 border-oxblood-900 mb-6">
                  <div className="aspect-[4/3] bg-gradient-to-br from-burgundy-200 to-oxblood-300 group-hover:scale-105 transition-transform duration-500">
                    <div className="w-full h-full flex items-center justify-center text-oxblood-900 font-heading text-xl font-bold">
                      [{project.title}]
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-oxblood-900/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ExternalLink size={48} className="text-white" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-sm font-body">
                    <span className="px-3 py-1 bg-oxblood-900 text-white uppercase tracking-wider">
                      {project.category}
                    </span>
                    <span className="text-gray-600">{project.year}</span>
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-oxblood-900 group-hover:text-burgundy-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-body text-gray-600 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-oxblood-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-black mb-4">
              Project Impact
            </h2>
            <p className="font-body text-lg text-white/80">
              Numbers that showcase our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "48+", label: "Projects Delivered" },
              { number: "12", label: "Awards Won" },
              { number: "95%", label: "Client Satisfaction" },
              { number: "100%", label: "On-Time Delivery" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-5xl md:text-6xl font-black mb-2 text-burgundy-200">
                  {stat.number}
                </div>
                <div className="font-body text-sm md:text-base text-white/80 uppercase tracking-wider">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-4xl md:text-5xl font-black text-oxblood-900 mb-6"
          >
            Ready to Create Your Project?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body text-xl text-gray-700 mb-12"
          >
            Let's discuss how we can bring your architectural vision to life.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <Link
              href="/contact"
              className="inline-block px-12 py-5 bg-oxblood-900 text-white font-body font-bold text-lg uppercase tracking-wider hover:bg-oxblood-800 transition-all duration-300"
            >
              Start a Conversation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
