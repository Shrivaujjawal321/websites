"use client";

import { motion } from "framer-motion";
import { Building2, Home, Store, Factory } from "lucide-react";
import { BackgroundPaths } from "@/components/ui/background-paths";

export default function Portfolio() {
  const projects = [
    {
      title: "Commercial Excellence",
      description: "Modern commercial space with sustainable design principles and innovative workspace solutions",
      category: "Commercial",
      year: "2024",
      icon: Store,
    },
    {
      title: "Residential Harmony",
      description: "Luxurious family home blending comfort with elegance in a contemporary setting",
      category: "Residential",
      year: "2024",
      icon: Home,
    },
    {
      title: "Urban Innovation",
      description: "Contemporary urban development with smart integration and mixed-use functionality",
      category: "Mixed Use",
      year: "2023",
      icon: Building2,
    },
    {
      title: "Educational Campus",
      description: "State-of-the-art educational facility designed for optimal learning environments",
      category: "Educational",
      year: "2023",
      icon: Building2,
    },
    {
      title: "Healthcare Center",
      description: "Modern healthcare facility with patient-centered design and efficient workflows",
      category: "Healthcare",
      year: "2023",
      icon: Building2,
    },
    {
      title: "Industrial Complex",
      description: "Efficient industrial space combining functionality with sustainable practices",
      category: "Industrial",
      year: "2022",
      icon: Factory,
    },
  ];

  const categories = ["All", "Commercial", "Residential", "Educational", "Healthcare", "Mixed Use"];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <BackgroundPaths>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="container mx-auto px-4 py-32 text-center"
        >
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-cordovan-600 mb-6">
            Our Portfolio
          </h1>
          <p className="font-body text-xl md:text-2xl text-burgundy-800 max-w-3xl mx-auto">
            Explore our collection of award-winning architectural designs
          </p>
        </motion.div>
      </BackgroundPaths>

      {/* Filter Categories */}
      <section className="py-12 bg-white border-b border-cordovan-100">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 rounded-full font-body font-medium border-2 border-cordovan-600 text-cordovan-600 hover:bg-cordovan-600 hover:text-white transition-all"
              >
                {category}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-gradient-to-br from-burgundy-50 via-white to-cordovan-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-cordovan-100 hover:border-cordovan-300"
              >
                {/* Project Image Placeholder */}
                <div className="relative h-64 bg-gradient-to-br from-cordovan-200 via-burgundy-200 to-wine-200 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <project.icon className="text-white/40" size={80} />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-cordovan-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-cordovan-700 rounded-full text-sm font-body font-semibold">
                      {project.year}
                    </span>
                  </div>
                </div>

                {/* Project Info */}
                <div className="p-6">
                  <div className="mb-3">
                    <span className="px-3 py-1 bg-cordovan-100 text-cordovan-700 rounded-full text-sm font-body font-medium">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="font-heading text-xl font-bold text-cordovan-600 mb-2 group-hover:text-burgundy-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-body text-burgundy-700">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-gradient-to-br from-cordovan-600 via-burgundy-800 to-wine-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
              Our Impact
            </h2>
            <p className="font-body text-lg text-burgundy-100 max-w-2xl mx-auto">
              Numbers that showcase our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "74+", label: "Projects Completed" },
              { value: "18", label: "Years Experience" },
              { value: "95%", label: "Client Satisfaction" },
              { value: "40+", label: "Awards Won" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-4xl md:text-5xl font-bold mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-burgundy-100">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="text-6xl text-cordovan-300 mb-6">"</div>
            <blockquote className="font-body text-2xl md:text-3xl text-burgundy-800 mb-8 italic">
              Exceptional attention to detail and innovative design solutions. They transformed our vision into reality beyond our expectations.
            </blockquote>
            <p className="font-body text-lg text-cordovan-600 font-semibold">
              - Satisfied Client
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
