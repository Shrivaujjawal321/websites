"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { BackgroundPaths } from "@/components/ui/background-paths";
import { MapPin, Calendar } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Residence",
      category: "Residential",
      location: "Vasant Vihar",
      year: "2024",
      image: "/images/project-1.png",
      description:
        "A contemporary residential design that seamlessly blends modern aesthetics with functional living spaces.",
    },
    {
      title: "Corporate Office",
      category: "Commercial",
      location: "Delhi",
      year: "2023",
      image: "/images/project-2.png",
      description:
        "An innovative corporate workspace designed to enhance productivity and foster collaboration.",
    },
    {
      title: "Luxury Villa",
      category: "Residential",
      location: "Gurgaon",
      year: "2023",
      image: "/images/project-3.png",
      description:
        "A luxurious villa featuring sustainable design principles and premium finishes throughout.",
    },
    {
      title: "Heritage Restoration",
      category: "Conservation",
      location: "Old Delhi",
      year: "2022",
      image: "/images/project-1.png",
      description:
        "Careful restoration of a historical structure preserving its architectural integrity.",
    },
    {
      title: "Eco-Friendly Home",
      category: "Residential",
      location: "Noida",
      year: "2022",
      image: "/images/project-2.png",
      description:
        "A sustainable residential project incorporating green technologies and natural materials.",
    },
    {
      title: "Cultural Center",
      category: "Institutional",
      location: "Delhi NCR",
      year: "2021",
      image: "/images/project-3.png",
      description:
        "A community cultural center designed to promote arts and cultural activities.",
    },
  ];

  return (
    <div className="pt-16 md:pt-20">
      {/* Hero Section */}
      <BackgroundPaths className="py-16 md:py-24 bg-gradient-to-b from-zinc-50 to-zinc-100">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-display font-bold text-charcoal text-center mb-6"
          >
            Our Portfolio
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-lg text-zinc-600 text-center max-w-3xl mx-auto"
          >
            Explore our diverse collection of architectural projects that
            showcase our commitment to excellence and innovation.
          </motion.p>
        </div>
      </BackgroundPaths>

      {/* Projects Grid */}
      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
              >
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="inline-block bg-copper text-zinc-50 px-3 py-1 text-xs font-medium rounded-full">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-bold text-charcoal mb-3">
                    {project.title}
                  </h3>
                  <p className="text-zinc-600 text-sm mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-zinc-500 border-t border-zinc-200 pt-4">
                    <div className="flex items-center">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      <span>{project.year}</span>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-charcoal text-zinc-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold text-center mb-12"
          >
            Project Statistics
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "93+", label: "Completed Projects" },
              { value: "17", label: "Years Experience" },
              { value: "100%", label: "Client Satisfaction" },
              { value: "9", label: "Team Members" },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-display font-bold text-copper mb-2">
                  {stat.value}
                </div>
                <div className="text-zinc-300 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="container mx-auto px-4 md:px-6">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-display font-bold text-charcoal text-center mb-12"
          >
            Project Categories
          </motion.h2>
          <div className="grid md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              "Residential",
              "Commercial",
              "Conservation",
              "Institutional",
            ].map((category, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white p-6 rounded-lg text-center shadow-md hover:shadow-xl transition-shadow"
              >
                <h3 className="text-lg font-display font-bold text-charcoal">
                  {category}
                </h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
