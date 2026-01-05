"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filters = ["All", "Commercial", "Residential", "Hospitality", "Landscape"];

  const projects = [
    {
      title: "Commercial Excellence",
      category: "Commercial",
      year: "2024",
      location: "Noida",
      description: "Modern commercial space with sustainable design principles",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80",
    },
    {
      title: "Residential Harmony",
      category: "Residential",
      year: "2024",
      location: "Delhi",
      description: "Luxurious family home blending comfort with elegance",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
    },
    {
      title: "Urban Innovation",
      category: "Commercial",
      year: "2023",
      location: "Gurgaon",
      description: "Contemporary urban development with smart integration",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    },
    {
      title: "Boutique Hotel",
      category: "Hospitality",
      year: "2023",
      location: "Noida",
      description: "Elegant boutique hotel with personalized guest experiences",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    },
    {
      title: "Luxury Villa",
      category: "Residential",
      year: "2024",
      location: "Noida",
      description: "High-end villa featuring contemporary minimalist design",
      image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80",
    },
    {
      title: "Urban Park",
      category: "Landscape",
      year: "2023",
      location: "Delhi NCR",
      description: "Community green space promoting wellness and connectivity",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      year: "2024",
      location: "Noida",
      description: "State-of-the-art office complex with flexible workspaces",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
    },
    {
      title: "Resort & Spa",
      category: "Hospitality",
      year: "2023",
      location: "Himachal Pradesh",
      description: "Tranquil retreat harmonizing with natural surroundings",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",
    },
    {
      title: "Residential Complex",
      category: "Residential",
      year: "2024",
      location: "Gurgaon",
      description: "Modern apartment complex with community amenities",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
    },
  ];

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-bronze-900 text-white overflow-hidden">
        <AnimatedGridPattern
          numSquares={40}
          maxOpacity={0.15}
          duration={3}
          repeatDelay={1}
          className={cn(
            "[mask-image:radial-gradient(600px_circle_at_center,white,transparent)]",
            "inset-x-0 inset-y-[-30%] h-[200%]"
          )}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bodoni font-bold mb-6">Our Portfolio</h1>
            <p className="text-xl md:text-2xl text-bronze-200 max-w-3xl mx-auto">
              Explore our collection of award-winning architectural designs
            </p>
            <div className="mt-8 inline-block bg-bronze-800/50 backdrop-blur-sm rounded-lg p-1">
              <p className="text-bronze-100 px-6 py-2">
                <span className="font-bodoni font-bold text-3xl text-bronze-400">116+</span>{" "}
                Projects Completed
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="sticky top-20 z-40 bg-white/95 backdrop-blur-md border-b border-bronze-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeFilter === filter
                    ? "bg-bronze-500 text-white shadow-md"
                    : "bg-bronze-100 text-bronze-700 hover:bg-bronze-200"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 bg-bronze-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="relative h-72 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bronze-900 via-bronze-900/50 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <span className="inline-block px-3 py-1 bg-bronze-500 text-white rounded-full text-sm mb-2">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-bodoni font-bold text-white mb-1">
                      {project.title}
                    </h3>
                    <p className="text-bronze-200 text-sm">
                      {project.location} • {project.year}
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-bronze-600">{project.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-20">
              <p className="text-2xl text-bronze-600 font-bodoni">
                No projects found in this category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-4">
              Our Impact
            </h2>
            <p className="text-xl text-bronze-600 max-w-3xl mx-auto">
              Numbers that reflect our commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "116+", label: "Projects Delivered" },
              { value: "50+", label: "Commercial Spaces" },
              { value: "40+", label: "Residential Projects" },
              { value: "26+", label: "Hospitality Venues" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center bg-bronze-50 p-8 rounded-lg"
              >
                <div className="text-5xl font-bodoni font-bold text-bronze-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-bronze-700">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-bronze-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="mb-8">
              <svg
                className="w-16 h-16 mx-auto text-bronze-400"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
              </svg>
            </div>
            <blockquote className="text-2xl md:text-3xl font-bodoni italic mb-8">
              "Exceptional attention to detail and innovative design solutions. They transformed our
              vision into reality beyond our expectations."
            </blockquote>
            <p className="text-bronze-200 text-lg">— Satisfied Client</p>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bodoni font-bold text-bronze-700 mb-6">
              Let's Create Your Masterpiece
            </h2>
            <p className="text-xl mb-8 text-bronze-600">
              Ready to bring your architectural vision to life? Get in touch with us today.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-4 bg-bronze-500 text-white rounded-lg hover:bg-bronze-600 transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
