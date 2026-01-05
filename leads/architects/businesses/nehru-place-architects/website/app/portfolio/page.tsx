"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Building2 } from "lucide-react";

const projects = [
  {
    title: "Modern Family Residence",
    category: "Residential",
    location: "Preet Vihar",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    description: "A contemporary family home blending modern aesthetics with functional design."
  },
  {
    title: "Corporate Headquarters",
    category: "Commercial",
    location: "Delhi",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    description: "Innovative workspace design fostering collaboration and productivity."
  },
  {
    title: "Boutique Office",
    category: "Commercial",
    location: "Gurgaon",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    description: "Sophisticated office space designed for a growing startup."
  },
  {
    title: "Luxury Apartment",
    category: "Residential",
    location: "Noida",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
    description: "Elegant apartment interior showcasing contemporary luxury living."
  },
  {
    title: "Heritage Restoration",
    category: "Institutional",
    location: "Old Delhi",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
    description: "Careful restoration preserving historical integrity while adding modern amenities."
  },
  {
    title: "Educational Campus",
    category: "Institutional",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    description: "Inspiring learning environment designed for student success."
  },
  {
    title: "Boutique Hotel",
    category: "Hospitality",
    location: "Connaught Place",
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop",
    description: "Intimate hotel design creating memorable guest experiences."
  },
  {
    title: "Urban Villa",
    category: "Residential",
    location: "Preet Vihar",
    image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop",
    description: "Contemporary villa design maximizing space and natural light."
  }
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-ocean-800 to-ocean-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold font-philosopher mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-ocean-200">
              Explore our collection of 99+ projects spanning residential, commercial, and institutional architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-ocean-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-ocean-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-2xl font-bold font-philosopher text-ocean-900 mb-3 group-hover:text-ocean-600 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-ocean-700 mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center text-ocean-600">
                    <MapPin className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">{project.location}</span>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher text-ocean-900 mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-ocean-700">
              Creating meaningful spaces across diverse project types
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { icon: Building2, number: "99+", label: "Total Projects" },
              { icon: Building2, number: "39", label: "Residential" },
              { icon: Building2, number: "29", label: "Commercial" },
              { icon: Building2, number: "19", label: "Institutional" }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center bg-ocean-50 p-6 rounded-xl shadow-md"
              >
                <div className="w-12 h-12 bg-ocean-500 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div className="text-3xl md:text-4xl font-bold font-philosopher text-ocean-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-ocean-700">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-ocean-800 to-ocean-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold font-philosopher mb-6">
              Start Your Project Today
            </h2>
            <p className="text-xl text-ocean-200 mb-8 max-w-2xl mx-auto">
              Ready to create something exceptional? Let&apos;s discuss your vision.
            </p>
            <Link
              href="/contact"
              className="inline-block px-10 py-5 bg-white text-ocean-900 font-bold rounded-lg shadow-xl hover:shadow-2xl transition transform hover:-translate-y-1 hover:scale-105"
            >
              Schedule a Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
