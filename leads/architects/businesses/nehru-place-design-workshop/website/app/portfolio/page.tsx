"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { ArrowRight, MapPin, Calendar, Square } from "lucide-react";

export const metadata = {
  title: "Portfolio | Nehru Place Design Workshop - Architecture Projects",
  description: "Explore our portfolio of 50+ completed architectural projects. Residential, commercial, and institutional spaces designed with excellence.",
};

export default function Portfolio() {
  const projects = [
    {
      id: 1,
      title: "Modern Residential Villa",
      category: "Residential",
      location: "Noida Sector 18",
      year: "2023",
      area: "4,500 sq.ft",
      description: "A contemporary villa blending sustainable design with luxury living.",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    },
    {
      id: 2,
      title: "Corporate Office Complex",
      category: "Commercial",
      location: "Delhi NCR",
      year: "2022",
      area: "25,000 sq.ft",
      description: "Modern office space designed for collaboration and productivity.",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop",
    },
    {
      id: 3,
      title: "Educational Institution",
      category: "Institutional",
      location: "Noida",
      year: "2023",
      area: "50,000 sq.ft",
      description: "Innovative learning spaces fostering creativity and growth.",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
    },
    {
      id: 4,
      title: "Luxury Apartment Interiors",
      category: "Residential",
      location: "Greater Noida",
      year: "2022",
      area: "3,200 sq.ft",
      description: "Elegant interior design with attention to every detail.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
    },
    {
      id: 5,
      title: "Retail Showroom",
      category: "Commercial",
      location: "Noida Sector 18",
      year: "2023",
      area: "8,000 sq.ft",
      description: "Contemporary retail space enhancing customer experience.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&h=600&fit=crop",
    },
    {
      id: 6,
      title: "Community Center",
      category: "Institutional",
      location: "Delhi NCR",
      year: "2021",
      area: "15,000 sq.ft",
      description: "Inclusive space designed for community engagement.",
      image: "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=800&h=600&fit=crop",
    },
  ];

  const categories = ["All", "Residential", "Commercial", "Institutional"];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section with Animated Grid */}
      <section className="relative py-20 md:py-28 bg-rose-dark text-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={30}
          maxOpacity={0.3}
          duration={3}
          className="absolute inset-0"
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="font-cinzel text-4xl md:text-6xl font-bold mb-6">
              Our Portfolio
            </h1>
            <p className="font-lato text-xl md:text-2xl text-rose-dusty">
              Explore our collection of exceptional architectural projects
            </p>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Stats */}
      <section className="py-16 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
            {[
              { label: "Total Projects", value: "50+" },
              { label: "Residential", value: "20" },
              { label: "Commercial", value: "15" },
              { label: "Institutional", value: "10" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-cinzel text-4xl font-bold text-rose-primary mb-2">
                  {stat.value}
                </div>
                <div className="font-lato text-sm text-gray-600">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Grid */}
      <section className="py-20 md:py-28 bg-rose-dark/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              Featured Projects
            </h2>
            <p className="font-lato text-lg text-gray-600 max-w-2xl mx-auto">
              Showcasing innovation and excellence across diverse project types
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <span className="bg-rose-primary text-white px-4 py-2 rounded-full font-lato text-sm font-semibold">
                      {project.category}
                    </span>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-cinzel text-xl font-bold text-rose-dark mb-3 group-hover:text-rose-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-lato text-gray-600 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin size={16} className="text-rose-primary" />
                      <span className="font-lato text-gray-600">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar size={16} className="text-rose-primary" />
                      <span className="font-lato text-gray-600">{project.year}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Square size={16} className="text-rose-primary" />
                      <span className="font-lato text-gray-600">{project.area}</span>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="font-lato text-rose-primary font-semibold inline-flex items-center gap-2 hover:gap-3 transition-all group"
                  >
                    View Details
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Categories Overview */}
      <section className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold text-rose-dark mb-4">
              Our Expertise
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                category: "Residential",
                count: "20 Projects",
                description: "Creating homes that blend comfort, style, and functionality for modern living.",
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&h=400&fit=crop",
              },
              {
                category: "Commercial",
                count: "15 Projects",
                description: "Designing productive workspaces that inspire innovation and collaboration.",
                image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=600&h=400&fit=crop",
              },
              {
                category: "Institutional",
                count: "10 Projects",
                description: "Building educational and community spaces that foster growth and connection.",
                image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=400&fit=crop",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-rose-dark/5 rounded-2xl overflow-hidden hover:bg-white hover:shadow-xl transition-all duration-300"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.category}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-rose-dark/40"></div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white">
                      <h3 className="font-cinzel text-3xl font-bold mb-2">{item.category}</h3>
                      <p className="font-lato text-sm">{item.count}</p>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <p className="font-lato text-gray-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-rose-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="font-cinzel text-3xl md:text-5xl font-bold mb-6">
              Let's Build Your Vision
            </h2>
            <p className="font-lato text-lg md:text-xl mb-10 text-white/90">
              Ready to start your next architectural project? Get in touch with us today.
            </p>
            <Link
              href="/contact"
              className="bg-white text-rose-primary px-10 py-5 rounded-full font-lato text-lg font-semibold hover:bg-rose-dark hover:text-white transition-all duration-300 hover:shadow-2xl inline-flex items-center gap-2"
            >
              Start Your Project
              <ArrowRight size={24} />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
