"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

export default function PortfolioPage() {
  const projects = [
    {
      title: "Modern Family Residence",
      category: "Residential",
      location: "South Extension",
      year: "2024",
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80",
      description: "A contemporary family home blending modern aesthetics with functional living spaces.",
    },
    {
      title: "Corporate Headquarters",
      category: "Commercial",
      location: "Delhi",
      year: "2023",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80",
      description: "State-of-the-art corporate office designed to enhance productivity and collaboration.",
    },
    {
      title: "Boutique Office",
      category: "Commercial",
      location: "Gurgaon",
      year: "2023",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80",
      description: "Sophisticated office space with modern amenities and inspiring work environment.",
    },
    {
      title: "Luxury Apartment",
      category: "Residential",
      location: "Noida",
      year: "2024",
      image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&q=80",
      description: "High-end residential project with premium finishes and breathtaking city views.",
    },
    {
      title: "Luxury Hotel",
      category: "Hospitality",
      location: "Delhi NCR",
      year: "2022",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
      description: "Five-star hotel combining elegance with exceptional guest experience design.",
    },
    {
      title: "University Campus",
      category: "Educational",
      location: "Faridabad",
      year: "2023",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80",
      description: "Modern educational facility designed to inspire learning and collaboration.",
    },
    {
      title: "Rooftop Restaurant",
      category: "Hospitality",
      location: "South Delhi",
      year: "2024",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80",
      description: "Stunning rooftop dining experience with panoramic city views.",
    },
    {
      title: "Tech Startup Office",
      category: "Commercial",
      location: "Cyber City",
      year: "2023",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800&q=80",
      description: "Dynamic workspace designed for innovation and creative collaboration.",
    },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-charcoal-50 via-white to-charcoal-100">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl font-typewriter font-bold text-charcoal-900 mb-6">
              Our Portfolio
            </h1>
            <p className="text-xl text-charcoal-600">
              Explore our collection of 123+ projects spanning residential, commercial, and
              institutional architecture
            </p>
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group cursor-pointer"
              >
                <div className="relative h-80 rounded-2xl overflow-hidden mb-4 shadow-lg">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-charcoal-900/40 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 z-10">
                    <span className="inline-block px-4 py-1.5 bg-white/90 backdrop-blur-sm text-charcoal-800 text-sm font-semibold rounded-full">
                      {project.category}
                    </span>
                  </div>

                  {/* Project Info Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 z-10">
                    <h3 className="text-2xl font-typewriter font-bold text-white mb-2">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-4 text-charcoal-100 text-sm mb-2">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{project.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-2">
                  <p className="text-charcoal-600 leading-relaxed">{project.description}</p>
                </div>
              </motion.article>
            ))}
          </div>

          {/* Load More Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mt-16"
          >
            <p className="text-charcoal-500 text-lg">
              Showing 8 of 123+ projects. Contact us to see our complete portfolio.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-charcoal-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h2 className="text-4xl sm:text-5xl font-typewriter font-bold mb-6">
              Project Impact
            </h2>
            <p className="text-xl text-charcoal-200 mb-12 max-w-2xl mx-auto">
              Our projects have transformed spaces across Delhi NCR
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto">
              {[
                { number: "123+", label: "Completed Projects" },
                { number: "50+", label: "Commercial Spaces" },
                { number: "40+", label: "Residential Projects" },
                { number: "33+", label: "Institutional Works" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="text-4xl sm:text-5xl font-typewriter font-bold text-charcoal-100 mb-2">
                    {stat.number}
                  </div>
                  <div className="text-charcoal-300">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-charcoal-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-typewriter font-bold text-charcoal-900 mb-6">
              Let's Create Something Amazing
            </h2>
            <p className="text-xl text-charcoal-600 mb-10 max-w-2xl mx-auto">
              Ready to transform your space? Get in touch to discuss your project.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-charcoal-800 hover:bg-charcoal-700 rounded-lg transition-colors"
            >
              Start Your Project
            </a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
