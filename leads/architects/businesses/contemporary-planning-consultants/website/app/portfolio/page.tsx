"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Building2, Home, School, Hotel } from "lucide-react";

export default function PortfolioPage() {
  const categories = [
    { name: "All Projects", count: 47, icon: Building2 },
    { name: "Residential", count: 18, icon: Home },
    { name: "Commercial", count: 14, icon: Building2 },
    { name: "Institutional", count: 9, icon: School },
    { name: "Hospitality", count: 6, icon: Hotel },
  ];

  const projects = [
    {
      name: "Modern Residential Villa",
      category: "Residential",
      location: "Mayur Vihar, Delhi",
      area: "3500 sq.ft",
      year: "2023",
      image: "/images/project-1.jpg",
      description: "Contemporary design with sustainable features",
    },
    {
      name: "Commercial Complex",
      category: "Commercial",
      location: "Delhi NCR",
      area: "12000 sq.ft",
      year: "2023",
      image: "/images/project-2.jpg",
      description: "Mixed-use development with retail and offices",
    },
    {
      name: "Educational Institution",
      category: "Institutional",
      location: "Delhi",
      area: "18000 sq.ft",
      year: "2022",
      image: "/images/project-3.jpg",
      description: "Modern learning spaces with innovative design",
    },
    {
      name: "Boutique Hotel",
      category: "Hospitality",
      location: "Mayur Vihar",
      area: "8500 sq.ft",
      year: "2022",
      image: "/images/project-4.jpg",
      description: "Luxury hospitality with contemporary aesthetics",
    },
    {
      name: "Private Residence",
      category: "Residential",
      location: "Delhi NCR",
      area: "4200 sq.ft",
      year: "2021",
      image: "/images/project-1.jpg",
      description: "Minimalist design with smart home integration",
    },
    {
      name: "Corporate Office",
      category: "Commercial",
      location: "Mayur Vihar",
      area: "9500 sq.ft",
      year: "2021",
      image: "/images/project-2.jpg",
      description: "Flexible workspace with biophilic design",
    },
    {
      name: "Community Center",
      category: "Institutional",
      location: "Delhi",
      area: "6800 sq.ft",
      year: "2020",
      image: "/images/project-3.jpg",
      description: "Multi-purpose facility for community activities",
    },
    {
      name: "Resort Villa",
      category: "Hospitality",
      location: "Delhi NCR",
      area: "5500 sq.ft",
      year: "2020",
      image: "/images/project-4.jpg",
      description: "Eco-friendly resort with local materials",
    },
  ];

  return (
    <main className="min-h-screen pt-20">
      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-mauve-900 via-mauve-800 to-mauve-900 text-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-mauve-50 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl md:text-2xl text-mauve-200 max-w-3xl mx-auto">
              47+ projects showcasing innovation, functionality, and aesthetic excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-mauve-50 border-b border-mauve-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-lg px-6 py-3 shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-mauve-200 hover:border-mauve-400"
              >
                <div className="flex items-center gap-3">
                  <category.icon className="w-5 h-5 text-mauve-700" />
                  <span className="font-body font-medium text-mauve-900">
                    {category.name}
                  </span>
                  <span className="bg-mauve-100 text-mauve-700 px-2 py-1 rounded text-sm font-semibold">
                    {category.count}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: (index % 3) * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="relative h-80 rounded-lg overflow-hidden mb-4 bg-mauve-200">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-mauve-900/90 via-mauve-900/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <p className="text-mauve-100 text-sm mb-2">
                        {project.description}
                      </p>
                      <div className="flex items-center gap-4 text-mauve-300 text-sm">
                        <span>{project.area}</span>
                        <span>•</span>
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-mauve-100 text-mauve-700 px-3 py-1 rounded text-sm font-semibold">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-heading font-semibold text-mauve-900">
                    {project.name}
                  </h3>
                  <p className="text-mauve-600">{project.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-mauve-900 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-50 mb-4">
              By the Numbers
            </h2>
            <p className="text-xl text-mauve-200">
              Two decades of architectural excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { value: "47+", label: "Total Projects" },
              { value: "191739", label: "Total Area (sq.ft)" },
              { value: "24+", label: "Years Experience" },
              { value: "4", label: "Industry Awards" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-5xl font-heading font-bold text-mauve-300 mb-2">
                  {stat.value}
                </div>
                <div className="text-mauve-200">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-mauve-100">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-mauve-900 mb-6">
              Let's Build Your Vision
            </h2>
            <p className="text-xl text-mauve-700 mb-10 max-w-2xl mx-auto">
              Ready to start your architectural journey? Contact us to discuss your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact/"
                className="inline-flex items-center justify-center px-10 py-4 bg-mauve-800 hover:bg-mauve-900 text-white font-medium rounded-md transition-colors"
              >
                Contact Us
              </a>
              <a
                href="/services/"
                className="inline-flex items-center justify-center px-10 py-4 border-2 border-mauve-800 text-mauve-900 hover:bg-mauve-50 font-medium rounded-md transition-colors"
              >
                Our Services
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
