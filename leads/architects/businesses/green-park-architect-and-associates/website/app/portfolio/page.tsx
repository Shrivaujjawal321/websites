"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Building2, MapPin } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Heritage Villa Restoration",
    category: "Heritage Conservation",
    location: "Pitampura, Delhi",
    image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    description: "A masterful restoration of a 1950s heritage villa, preserving its architectural character while introducing modern amenities.",
  },
  {
    id: 2,
    title: "Modern Residence",
    category: "Residential Design",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    description: "Contemporary residential design featuring clean lines, natural light, and sustainable materials.",
  },
  {
    id: 3,
    title: "Community Health Center",
    category: "Healthcare Architecture",
    location: "Pitampura, Delhi",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop",
    description: "A modern healthcare facility designed for optimal patient care and operational efficiency.",
  },
  {
    id: 4,
    title: "Learning Center",
    category: "Educational Spaces",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    description: "An innovative educational space promoting collaborative learning and creative thinking.",
  },
  {
    id: 5,
    title: "Luxury Apartment Complex",
    category: "Residential Design",
    location: "Pitampura, Delhi",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    description: "Upscale residential complex with premium amenities and modern architectural aesthetics.",
  },
  {
    id: 6,
    title: "Historic Building Adaptive Reuse",
    category: "Heritage Conservation",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
    description: "Transforming a historic structure into a vibrant community space while honoring its legacy.",
  },
  {
    id: 7,
    title: "Medical Clinic",
    category: "Healthcare Architecture",
    location: "Pitampura, Delhi",
    image: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=800&h=600&fit=crop",
    description: "Specialized medical facility with patient-centered design and cutting-edge technology integration.",
  },
  {
    id: 8,
    title: "School Campus",
    category: "Educational Spaces",
    location: "Delhi NCR",
    image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=800&h=600&fit=crop",
    description: "Comprehensive educational campus designed to inspire learning and personal growth.",
  },
];

const categories = [
  "All Projects",
  "Heritage Conservation",
  "Residential Design",
  "Healthcare Architecture",
  "Educational Spaces",
];

export default function PortfolioPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary to-forest text-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6 font-montserrat">
              Our Portfolio
            </h1>
            <p className="text-xl text-white/90 font-source">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="text-4xl font-bold text-primary mb-2 font-montserrat">148+</div>
              <div className="text-gray-600 font-source">Total Projects</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <div className="text-4xl font-bold text-primary mb-2 font-montserrat">59</div>
              <div className="text-gray-600 font-source">Residential</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <div className="text-4xl font-bold text-primary mb-2 font-montserrat">44</div>
              <div className="text-gray-600 font-source">Commercial</div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-4xl font-bold text-primary mb-2 font-montserrat">29</div>
              <div className="text-gray-600 font-source">Institutional</div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-primary-light">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 text-primary text-sm mb-2 font-source">
                    <Building2 className="h-4 w-4" />
                    {project.category}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 font-montserrat">
                    {project.title}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-3 font-source">
                    <MapPin className="h-4 w-4" />
                    {project.location}
                  </div>
                  <p className="text-gray-600 font-source leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4 font-montserrat">
              Featured Work
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto font-source">
              A selection of our most impactful projects that demonstrate our commitment
              to design excellence and client satisfaction
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden group"
            >
              <Image
                src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&h=800&fit=crop"
                alt="Featured Project 1"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2 font-montserrat">Award-Winning Design</h3>
                  <p className="text-white/90 font-source">GRIHA Exemplary Performance Award 2024</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-2xl overflow-hidden group"
            >
              <Image
                src="https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200&h=800&fit=crop"
                alt="Featured Project 2"
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end p-8">
                <div className="text-white">
                  <h3 className="text-2xl font-bold mb-2 font-montserrat">Sustainable Innovation</h3>
                  <p className="text-white/90 font-source">IGBC Platinum Certified Project</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-forest text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6 font-montserrat">
              Let's Create Your Next Project
            </h2>
            <p className="text-lg text-white/90 mb-8 font-source">
              Ready to bring your vision to life? Get in touch with our team today.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-white text-primary hover:bg-white/90 transition duration-300 rounded-md font-semibold text-lg shadow-lg font-source"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}
