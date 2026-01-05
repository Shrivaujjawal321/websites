"use client";
import { motion } from "framer-motion";
import { MapPin, Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function PortfolioPage() {
  const projects = [
    {
      id: 1,
      name: "Modern Residential Villa",
      category: "Residential",
      location: "Pitampura, Delhi",
      year: "2024",
      area: "3,500 sq.ft",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
      description:
        "A contemporary residential villa featuring sustainable design principles and luxurious interiors.",
    },
    {
      id: 2,
      name: "Corporate Office Complex",
      category: "Commercial",
      location: "Delhi NCR",
      year: "2023",
      area: "15,000 sq.ft",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
      description:
        "Modern office space designed to enhance productivity and employee well-being with natural lighting.",
    },
    {
      id: 3,
      name: "Heritage Restoration Project",
      category: "Heritage Conservation",
      location: "Old Delhi",
      year: "2023",
      area: "8,200 sq.ft",
      image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop",
      description:
        "Careful restoration of a historic building while adapting it for contemporary commercial use.",
    },
    {
      id: 4,
      name: "Eco-Friendly Community Center",
      category: "Institutional",
      location: "Pitampura, Delhi",
      year: "2022",
      area: "10,500 sq.ft",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
      description:
        "Sustainable community center with green roofs, rainwater harvesting, and energy-efficient design.",
    },
    {
      id: 5,
      name: "Luxury Apartment Interiors",
      category: "Interior Architecture",
      location: "Delhi NCR",
      year: "2024",
      area: "2,800 sq.ft",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop",
      description:
        "High-end apartment interiors combining modern aesthetics with functional living spaces.",
    },
    {
      id: 6,
      name: "Educational Institution",
      category: "Institutional",
      location: "Delhi NCR",
      year: "2022",
      area: "25,000 sq.ft",
      image: "https://images.unsplash.com/photo-1562774053-701939374585?w=800&h=600&fit=crop",
      description:
        "Modern educational facility designed to foster learning and creativity through thoughtful architecture.",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="font-heading text-5xl md:text-7xl font-bold text-white mb-6">
              Our <span className="text-crimson">Portfolio</span>
            </h1>
            <p className="font-body text-xl text-gray-400 max-w-3xl mx-auto">
              Explore our recent projects showcasing innovation and excellence
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-dark-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-dark-950 border border-crimson/20 rounded-lg overflow-hidden hover:border-crimson/50 transition-all duration-300 hover:transform hover:-translate-y-2"
              >
                {/* Project Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/50 to-transparent opacity-60" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-crimson text-white text-sm font-body rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>

                {/* Project Details */}
                <div className="p-6">
                  <h3 className="font-heading text-2xl font-semibold text-white mb-3 group-hover:text-crimson transition-colors">
                    {project.name}
                  </h3>
                  <p className="font-body text-gray-400 mb-4 line-clamp-2">{project.description}</p>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="text-crimson" size={16} />
                      <span className="font-body text-gray-400">{project.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="text-crimson" size={16} />
                      <span className="font-body text-gray-400">{project.year}</span>
                    </div>
                    <div className="text-sm">
                      <span className="font-body text-gray-400">Area: {project.area}</span>
                    </div>
                  </div>

                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 font-body text-crimson hover:text-crimson-400 group/link"
                  >
                    Learn More
                    <ArrowRight
                      className="group-hover/link:translate-x-1 transition-transform"
                      size={16}
                    />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-dark-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { label: "Projects Completed", value: "38+" },
              { label: "Total Area", value: "436,342 sq.ft" },
              { label: "Years Experience", value: "9+" },
              { label: "Industry Awards", value: "4" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-heading text-4xl md:text-5xl font-bold text-crimson mb-2">
                  {stat.value}
                </div>
                <div className="font-body text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-crimson via-crimson-700 to-scarlet">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Start Your Project?
            </h2>
            <p className="font-body text-xl text-white/90 mb-8">
              Let's create something exceptional together. Get in touch to discuss your vision.
            </p>
            <Link
              href="/contact"
              className="inline-block font-body px-8 py-4 bg-white text-crimson hover:bg-gray-100 rounded-md transition-all duration-200 font-semibold"
            >
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
